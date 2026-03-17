const { IMGBB_API_KEY, INSTAGRAM_ACCESS_TOKEN, INSTAGRAM_USER_ID } = process.env;

async function debugUpload() {
    console.log('--- DEBUG PUBLICO API ---');
    console.log('IG USER ID:', INSTAGRAM_USER_ID);
    
    // Tenta postar APENAS o primeiro slide para isolar o problema
    const imageUrl = "https://i.ibb.co/C3XWfKm/slide1.jpg"; // URL de teste fixa se possível ou pegamos do log anterior
    
    try {
        console.log('Tentando criar container para 1 imagem...');
        const params = new URLSearchParams({
            image_url: imageUrl,
            caption: 'Teste de API automática #infofiscalizando',
            access_token: INSTAGRAM_ACCESS_TOKEN,
        });
        
        const res = await fetch(`https://graph.facebook.com/v21.0/${INSTAGRAM_USER_ID}/media?${params}`, { method: 'POST' });
        const data = await res.json();
        
        if (data.error) {
            console.log('❌ Erro da API:', data.error.message);
            console.log('Tipo:', data.error.type);
            console.log('Código:', data.error.code);
            console.log('Sub-código:', data.error.error_subcode);
        } else {
            console.log('✅ Container criado com ID:', data.id);
        }
    } catch (e) {
        console.log('❌ Erro fatal:', e.message);
    }
}

debugUpload();
