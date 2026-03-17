const fs = require('fs');
const path = require('path');

async function test() {
    process.stdout.write('--- DIAGNÓSTICO DE CONEXÃO ---\n');
    const key = process.env.IMGBB_API_KEY;
    process.stdout.write('Chave ImgBB: ' + (key ? 'Presente (final ' + key.slice(-4) + ')\n' : 'AUSENTE\n'));
    
    const testFile = path.resolve('squads/infofiscalizando-news/output/2026-03-17/v1/images/slide1.jpg');
    process.stdout.write('Arquivo de teste: ' + testFile + '\n');
    
    if (!fs.existsSync(testFile)) {
        process.stdout.write('❌ ERRO: Arquivo não encontrado!\n');
        return;
    }

    try {
        process.stdout.write('Iniciando upload de teste para ImgBB...\n');
        const base64 = fs.readFileSync(testFile).toString('base64');
        
        const response = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, {
            method: 'POST',
            body: new URLSearchParams({ image: base64 })
        });

        process.stdout.write('Resposta recebida. Status: ' + response.status + '\n');
        const json = await response.json();
        
        if (json.error) {
            process.stdout.write('❌ ERRO IMGBB: ' + json.error.message + '\n');
        } else {
            process.stdout.write('✅ SUCESSO UPLOAD: ' + json.data.url + '\n');
        }
    } catch (e) {
        process.stdout.write('❌ ERRO CRÍTICO NO SCRIPT: ' + e.message + '\n');
        process.stdout.write('Stack: ' + e.stack + '\n');
    }
}

test().then(() => process.stdout.write('--- FIM DO DIAGNÓSTICO ---\n'));
