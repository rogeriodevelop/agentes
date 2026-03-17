const { IMGBB_API_KEY, INSTAGRAM_ACCESS_TOKEN, INSTAGRAM_USER_ID } = process.env;
const fs = require('fs');
const path = require('path');

async function uploadToImgBB(filePath) {
    const base64 = fs.readFileSync(filePath).toString('base64');
    const res = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, {
        method: 'POST',
        body: new URLSearchParams({ image: base64 })
    });
    const json = await res.json();
    if (!json.success) throw new Error(`ImgBB Erro: ${JSON.stringify(json)}`);
    return json.data.url;
}

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function publish() {
    console.log('--- PUBLICAÇÃO RESILIENTE (CARROSSEL) ---');
    const files = [
        'slide1.jpg', 'slide2.jpg', 'slide3.jpg', 'slide4.jpg',
        'slide5.jpg', 'slide6.jpg', 'slide7.jpg', 'slide8.jpg'
    ].map(f => path.resolve('squads/infofiscalizando-news/output', f));

    const childIds = [];
    
    try {
        for (let i = 0; i < files.length; i++) {
            console.log(`\n[${i+1}/${files.length}] Processando slide...`);
            let slideId = null;
            let attempts = 0;

            while (!slideId && attempts < 3) {
                attempts++;
                try {
                    const url = await uploadToImgBB(files[i]);
                    console.log(`🌐 Imagem hospedada: ${url}`);

                    const res = await fetch(`https://graph.facebook.com/v21.0/${INSTAGRAM_USER_ID}/media`, {
                        method: 'POST',
                        body: new URLSearchParams({
                            image_url: url,
                            is_carousel_item: 'true',
                            access_token: INSTAGRAM_ACCESS_TOKEN
                        })
                    });
                    const data = await res.json();
                    
                    if (data.error) {
                        console.log(`⚠️ Tentativa ${attempts} falhou no IG: ${data.error.message}`);
                        if (attempts < 3) await sleep(5000);
                    } else {
                        slideId = data.id;
                        console.log(`✅ Container ID: ${slideId}`);
                    }
                } catch (e) {
                    console.log(`⚠️ Tentativa ${attempts} erro rede: ${e.message}`);
                    if (attempts < 3) await sleep(5000);
                }
            }

            if (!slideId) throw new Error(`Não foi possível processar o slide ${i+1} após 3 tentativas.`);
            childIds.push(slideId);
            await sleep(2000);
        }

        console.log('\n--- CRIANDO ÁLBUM CARROSSEL ---');
        const resC = await fetch(`https://graph.facebook.com/v21.0/${INSTAGRAM_USER_ID}/media`, {
            method: 'POST',
            body: new URLSearchParams({
                media_type: 'CAROUSEL_ALBUM',
                children: childIds.join(','),
                caption: "Sanção da LC 214/2025: O marco do IVA Dual chegou. ⚖️🔥\n\nA transição tributária saiu da teoria. O ambiente de testes agora exige dados reais e parametrização imediata.\n\n#LC214 #ReformaTributaria #IVA #IBS #CBS #Contabilidade #Infofiscalizando",
                access_token: INSTAGRAM_ACCESS_TOKEN
            })
        });
        const dataC = await resC.json();
        
        if (dataC.error) throw new Error(`Erro Álbum: ${dataC.error.message}`);
        console.log(`✅ Álbum ID: ${dataC.id}`);
        
        console.log('\n--- AGUARDANDO PROCESSAMENTO FINAL (10s) ---');
        await sleep(10000);

        console.log('--- PUBLICANDO... ---');
        const resP = await fetch(`https://graph.facebook.com/v21.0/${INSTAGRAM_USER_ID}/media_publish`, {
            method: 'POST',
            body: new URLSearchParams({
                creation_id: dataC.id,
                access_token: INSTAGRAM_ACCESS_TOKEN
            })
        });
        const dataP = await resP.json();
        
        if (dataP.id) {
            console.log(`\n🚀 SUCESSO! Post publicado: ${dataP.id}`);
        } else {
            console.log('❌ Erro publicação final:', JSON.stringify(dataP));
        }

    } catch (e) {
        console.error(`\n❌ ERRO CRÍTICO: ${e.message}`);
    }
}

publish();
