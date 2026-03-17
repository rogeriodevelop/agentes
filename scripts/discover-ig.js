const { INSTAGRAM_ACCESS_TOKEN } = process.env;

async function discover() {
    console.log('--- DESCOBERTA DE CONTAS ---');
    if (!INSTAGRAM_ACCESS_TOKEN) {
        console.log('❌ Token não encontrado no .env');
        return;
    }

    try {
        // 1. Pegar as páginas do Facebook
        console.log('Buscando páginas conectadas...');
        const pageRes = await fetch(`https://graph.facebook.com/v21.0/me/accounts?access_token=${INSTAGRAM_ACCESS_TOKEN}`);
        const pageData = await pageRes.json();

        if (pageData.error) {
            console.log('❌ Erro:', pageData.error.message);
            return;
        }

        if (!pageData.data || pageData.data.length === 0) {
            console.log('⚠️ Nenhuma página do Facebook encontrada para este token.');
            return;
        }

        for (const page of pageData.data) {
            console.log(`\n📄 Página: ${page.name} (ID: ${page.id})`);
            
            // 2. Para cada página, buscar a conta do Instagram Business vinculada
            const igRes = await fetch(`https://graph.facebook.com/v21.0/${page.id}?fields=instagram_business_account,username&access_token=${INSTAGRAM_ACCESS_TOKEN}`);
            const igData = await igRes.json();
            
            if (igData.instagram_business_account) {
                const igId = igData.instagram_business_account.id;
                console.log(`✅ CONTA INSTAGRAM DETECTADA!`);
                console.log(`👉 ID: ${igId}`);
                
                // 3. Pegar o username do Instagram para confirmar
                const userRes = await fetch(`https://graph.facebook.com/v21.0/${igId}?fields=username,name&access_token=${INSTAGRAM_ACCESS_TOKEN}`);
                const userData = await userRes.json();
                console.log(`📸 Username: @${userData.username}`);
            } else {
                console.log('❌ Esta página não tem uma conta Instagram Business vinculada.');
            }
        }
    } catch (e) {
        console.log('❌ Erro de execução:', e.message);
    }
}

discover();
