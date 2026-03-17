const { IMGBB_API_KEY, INSTAGRAM_ACCESS_TOKEN, INSTAGRAM_USER_ID } = process.env;
const fs = require('fs');
const path = require('path');

// --- Argument parsing ---
const args = process.argv.slice(2);
let imagesArg = "";
let captionArg = "";

for (let i = 0; i < args.length; i++) {
    if (args[i] === '--images') imagesArg = args[++i];
    if (args[i] === '--caption') captionArg = args[++i];
}

async function uploadToImgBB(filePath) {
    console.log(`   Tentando upload de: ${path.basename(filePath)}...`);
    const base64 = fs.readFileSync(filePath).toString('base64');
    try {
        const res = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, {
            method: 'POST',
            body: new URLSearchParams({ image: base64 })
        });
        const json = await res.json();
        if (json.error) throw new Error(`ImgBB Error: ${json.error.message}`);
        console.log(`   ✅ Link público: ${json.data.url}`);
        return json.data.url;
    } catch (err) {
        console.error(`   ❌ Falha no upload: ${err.message}`);
        throw err;
    }
}

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function publish() {
    console.log('--- 🚀 INICIANDO FLUXO DE PUBLICAÇÃO ---');
    console.log('Verificando credenciais...');
    if (!IMGBB_API_KEY) throw new Error('ERRO: IMGBB_API_KEY não encontrada no ambiente.');
    if (!INSTAGRAM_ACCESS_TOKEN) throw new Error('ERRO: INSTAGRAM_ACCESS_TOKEN não encontrado no ambiente.');
    
    const files = imagesArg ? imagesArg.split(',').map(f => path.resolve(f)) : [];
    if (files.length === 0) throw new Error('ERRO: Nenhuma imagem fornecida via --images.');

    const caption = captionArg || "Default Caption";

    console.log(`Total de slides: ${files.length}`);
    const childIds = [];
    
    try {
        for (let i = 0; i < files.length; i++) {
            console.log(`[Slide ${i+1}/${files.length}] Preparando...`);
            const url = await uploadToImgBB(files[i]);
            
            console.log(`   Criando container no Instagram...`);
            const res = await fetch(`https://graph.facebook.com/v21.0/${INSTAGRAM_USER_ID}/media`, {
                method: 'POST',
                body: new URLSearchParams({
                    image_url: url,
                    is_carousel_item: 'true',
                    access_token: INSTAGRAM_ACCESS_TOKEN
                })
            });
            const data = await res.json();
            if (data.error) throw new Error(`Erro IG Slide ${i+1}: ${data.error.message}`);
            
            childIds.push(data.id);
            console.log(`   ✅ Container ID: ${data.id}`);
            
            // Pausa pedagógica para o IG processar
            console.log(`   Aguardando processamento...`);
            let status = '';
            for (let t=0; t<10; t++){
                await sleep(5000);
                const statRes = await fetch(`https://graph.facebook.com/v21.0/${data.id}?fields=status_code&access_token=${INSTAGRAM_ACCESS_TOKEN}`);
                const statData = await statRes.json();
                status = statData.status_code;
                process.stdout.write(`.` );
                if(status === 'FINISHED') break;
            }
            console.log(`\n   Status final: ${status}`);
        }

        console.log('\n--- 📦 CRIANDO ÁLBUM CARROSSEL ---');
        const resC = await fetch(`https://graph.facebook.com/v21.0/${INSTAGRAM_USER_ID}/media`, {
            method: 'POST',
            body: new URLSearchParams({
                media_type: 'CAROUSEL',
                children: childIds.join(','),
                caption: caption,
                access_token: INSTAGRAM_ACCESS_TOKEN
            })
        });
        const dataC = await resC.json();
        
        if (dataC.error) {
            console.log('❌ ERRO AO CRIAR ÁLBUM:', JSON.stringify(dataC.error));
            return;
        }

        const albumId = dataC.id;
        console.log(`✅ Álbum ID: ${albumId}`);
        
        console.log('\n--- 📢 PUBLICANDO NO FEED ---');
        await sleep(5000);

        const resP = await fetch(`https://graph.facebook.com/v21.0/${INSTAGRAM_USER_ID}/media_publish`, {
            method: 'POST',
            body: new URLSearchParams({
                creation_id: albumId,
                access_token: INSTAGRAM_ACCESS_TOKEN
            })
        });
        const dataP = await resP.json();
        
        if (dataP.id) {
            console.log(`\n🎉 SUCESSO! Post publicado: https://www.instagram.com/p/${dataP.id}`);
        } else {
            console.log('❌ Erro final:', JSON.stringify(dataP));
        }

    } catch (e) {
        console.error(`\n🚨 INTERRUPÇÃO: ${e.message}`);
    }
}

publish();
