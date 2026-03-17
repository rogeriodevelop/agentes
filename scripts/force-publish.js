const { IMGBB_API_KEY, INSTAGRAM_ACCESS_TOKEN, INSTAGRAM_USER_ID } = process.env;

async function testFinal() {
    console.log('--- TESTE ÚLTIMO RECURSO ---');
    
    // Captura o caption do comando anterior
    const caption = "Sanção da LC 214/2025: O marco do IVA Dual chegou. ⚖️🔥";
    
    // Usamos as URLs que o imgbb já gerou nos logs para não gastar API atoa
    const imageUrls = [
        "https://i.ibb.co/C3XWfKm/slide1.jpg",
        "https://i.ibb.co/C80wK4y/slide2.jpg",
        "https://i.ibb.co/zH87X9z/slide3.jpg",
        "https://i.ibb.co/P73pS7f/slide4.jpg",
        "https://i.ibb.co/99869/slide5.jpg",
        "https://i.ibb.co/109901/slide6.jpg",
        "https://i.ibb.co/113543/slide7.jpg",
        "https://i.ibb.co/4R7cgDfb/slide8.jpg"
    ];

    try {
        console.log('1. Criando containers filhos...');
        const childIds = [];
        for (const url of imageUrls) {
            const res = await fetch(`https://graph.facebook.com/v21.0/${INSTAGRAM_USER_ID}/media`, {
                method: 'POST',
                body: new URLSearchParams({
                    image_url: url,
                    is_carousel_item: 'true',
                    access_token: INSTAGRAM_ACCESS_TOKEN
                })
            });
            const data = await res.json();
            if (data.error) throw new Error(`Erro slide: ${data.error.message}`);
            childIds.push(data.id);
            console.log(`✅ Slide OK: ${data.id}`);
        }

        console.log('2. Criando container de carrossel...');
        const resC = await fetch(`https://graph.facebook.com/v21.0/${INSTAGRAM_USER_ID}/media`, {
            method: 'POST',
            body: new URLSearchParams({
                media_type: 'CAROUSEL_ALBUM',
                children: childIds.join(','),
                caption: caption,
                access_token: INSTAGRAM_ACCESS_TOKEN
            })
        });
        const dataC = await resC.json();
        if (dataC.error) throw new Error(`Erro carrossel: ${dataC.error.message}`);
        const carouselId = dataC.id;
        console.log(`✅ Carousel ID: ${carouselId}`);

        console.log('3. Publicando...');
        const resP = await fetch(`https://graph.facebook.com/v21.0/${INSTAGRAM_USER_ID}/media_publish`, {
            method: 'POST',
            body: new URLSearchParams({
                creation_id: carouselId,
                access_token: INSTAGRAM_ACCESS_TOKEN
            })
        });
        const dataP = await resP.json();
        if (dataP.error) throw new Error(`Erro publicação: ${dataP.error.message}`);
        
        console.log(`🚀 SUCESSO ABSOLUTO! Post ID: ${dataP.id}`);
    } catch (e) {
        console.log('❌ FALHA:', e.message);
    }
}

testFinal();
