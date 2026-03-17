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
    return json.data.url;
}

async function testSingle() {
    console.log('--- TESTE POSTAGEM DE IMAGEM ÚNICA (1080x1080) ---');
    try {
        const file = path.resolve('squads/infofiscalizando-news/output/slide1.jpg');
        console.log('Subindo ImgBB...');
        const url = await uploadToImgBB(file);
        console.log('URL:', url);

        console.log('Criando Container IG...');
        const res = await fetch(`https://graph.facebook.com/v21.0/${INSTAGRAM_USER_ID}/media`, {
            method: 'POST',
            body: new URLSearchParams({
                image_url: url,
                caption: 'Teste de imagem única 1080x1080 após ajuste.',
                access_token: INSTAGRAM_ACCESS_TOKEN
            })
        });
        const data = await res.json();
        if (data.error) throw new Error(`Erro API: ${data.error.message}`);
        console.log('Container ID:', data.id);

        console.log('Pausa de 5s para o IG processar...');
        await new Promise(r => setTimeout(r, 5000));

        console.log('Publicando...');
        const resP = await fetch(`https://graph.facebook.com/v21.0/${INSTAGRAM_USER_ID}/media_publish`, {
            method: 'POST',
            body: new URLSearchParams({
                creation_id: data.id,
                access_token: INSTAGRAM_ACCESS_TOKEN
            })
        });
        const dataP = await resP.json();
        if (dataP.error) throw new Error(`Erro Publicação: ${dataP.error.message}`);
        console.log('🚀 SUCESSO! Post ÚNICO ID:', dataP.id);
    } catch (e) {
        console.log('❌ FALHA:', e.message);
    }
}

testSingle();
