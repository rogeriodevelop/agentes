const { INSTAGRAM_ACCESS_TOKEN, INSTAGRAM_USER_ID } = process.env;

async function test() {
    console.log('--- TESTE DE ID LISO ---');
    try {
        const res = await fetch(`https://graph.facebook.com/v21.0/${INSTAGRAM_USER_ID}?access_token=${INSTAGRAM_ACCESS_TOKEN}`);
        const data = await res.json();
        console.log('Resultado:', JSON.stringify(data, null, 2));
    } catch (e) {
        console.log('Erro:', e.message);
    }
}

test();
