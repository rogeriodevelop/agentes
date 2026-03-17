const { IMGBB_API_KEY, INSTAGRAM_ACCESS_TOKEN, INSTAGRAM_USER_ID } = process.env;
const fs = require('fs');
const path = require('path');

async function uploadLocal(filePath) {
    const base64 = fs.readFileSync(filePath).toString('base64');
    const res = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, {
        method: 'POST',
        body: new URLSearchParams({ image: base64 })
    });
    const json = await res.json();
    return json.data.url;
}

// Pequena pausa para a API do Instagram processar a imagem
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function publish() {
    console.log('--- PUBLICAÇÃO SEQUENCIAL (ANTI-LOCK) ---');
    const files = [
        'squads/infofiscalizando-news/output/slide1.jpg',
        'squads/infofiscalizando-news/output/slide2.jpg',
        'squads/infofiscalizando-news/output/slide3.jpg',
        'squads/infofiscalizando-news/output/slide4.jpg',
        'squads/infofiscalizando-news/output/slide5.jpg',
        'squads/infofiscalizando-news/output/slide6.jpg',
        'squads/infofiscalizando-news/output/slide7.jpg',
        'squads/infofiscalizando-news/output/slide8.jpg'
    ];

    try {
        const childIds = [];
        for (let i = 0; i < files.length; i++) {
            console.log(`\n[${i+1}/8] Subindo e registrando no IG...`);
            const url = await uploadLocal(path.resolve(files[i]));
            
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
            console.log(`✅ Container ID: ${data.id}`);
            await sleep(2000); // Pausa de segurança
        }

        console.log('\n--- CRIANDO O ÁLBUM ---');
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
        
        if (dataC.error) {
            console.log('❌ Erro no Carrossel:', dataC.error.message);
            console.log('Dados enviados:', childIds.join(','));
            return;
        }
        
        console.log(`✅ Álbum Criado: ${dataC.id}`);
        await sleep(5000); // Espera o IG montar o álbum

        console.log('\n--- PUBLICANDO ---');
        const resP = await fetch(`https://graph.facebook.com/v21.0/${INSTAGRAM_USER_ID}/media_publish`, {
            method: 'POST',
            body: new URLSearchParams({
                creation_id: dataC.id,
                access_token: INSTAGRAM_ACCESS_TOKEN
            })
        });
        const dataP = await resP.json();
        
        if (dataP.id) {
            console.log('\n🚀 SUCESSO TOTAL! Publicado com ID:', dataP.id);
        } else {
            console.log('❌ Falha na publicação final:', dataP);
        }

    } catch (e) {
        console.error('\n❌ ERRO FATAL:', e.message);
    }
}

publish();
