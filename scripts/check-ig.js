try { require('dotenv').config(); } catch(e) {}
const { INSTAGRAM_ACCESS_TOKEN, INSTAGRAM_USER_ID } = process.env;

async function checkIG() {
    console.log('--- TESTE INSTAGRAM API ---');
    console.log('Token (final):', INSTAGRAM_ACCESS_TOKEN ? INSTAGRAM_ACCESS_TOKEN.slice(-10) : 'AUSENTE');
    console.log('User ID:', INSTAGRAM_USER_ID);

    try {
        const res = await fetch(`https://graph.facebook.com/v21.0/${INSTAGRAM_USER_ID}?fields=name,username&access_token=${INSTAGRAM_ACCESS_TOKEN}`);
        const data = await res.json();
        
        if (data.error) {
            console.error('❌ ERRO INSTAGRAM:', data.error.message);
            console.error('Detalhes:', JSON.stringify(data.error));
        } else {
            console.log('✅ SUCESSO! Conta encontrada:', data.username, `(${data.name})`);
        }
    } catch (e) {
        console.error('❌ ERRO DE CONEXÃO:', e.message);
    }
}

checkIG();
