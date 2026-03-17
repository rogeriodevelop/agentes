const { IMGBB_API_KEY, INSTAGRAM_ACCESS_TOKEN, INSTAGRAM_USER_ID } = process.env;

async function test() {
    console.log('--- DIAGNÓSTICO DE CONEXÃO ---');
    console.log('IG USER ID:', INSTAGRAM_USER_ID);

    try {
        const url = `https://graph.facebook.com/v21.0/${INSTAGRAM_USER_ID}?fields=username&access_token=${INSTAGRAM_ACCESS_TOKEN}`;
        const res = await fetch(url);
        const data = await res.json();
        
        if (data.error) {
            console.log('❌ Erro na API do Instagram:', data.error.message);
            console.log('Detalhes:', JSON.stringify(data.error, null, 2));
        } else {
            console.log('✅ Sucesso! Conectado à conta:', data.username);
        }
    } catch (e) {
        console.log('❌ Erro de rede/execução:', e.message);
    }
}

test();
