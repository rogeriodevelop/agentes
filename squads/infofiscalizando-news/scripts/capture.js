const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

async function captureSlides(htmlPath, outputDir) {
    const browser = await chromium.launch();
    const page = await browser.newPage({
        viewport: { width: 1080, height: 1080 }
    });
    
    // Caminho do HTML absoluto
    const absoluteHtmlPath = 'file://' + path.resolve(htmlPath);
    console.log(`Lendo HTML de: ${absoluteHtmlPath}`);
    
    await page.goto(absoluteHtmlPath, { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);

    // Detect number of slides
    const slideCount = await page.evaluate(() => {
        return document.querySelectorAll('.slide').length;
    });
    
    console.log(`Detectados ${slideCount} slides.`);
    
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    for (let i = 1; i <= slideCount; i++) {
        const slideSelector = `#slide-${i}`;
        const outputImage = path.join(outputDir, `slide${i}.jpg`);
        
        const slide = await page.$(slideSelector);
        if (slide) {
            await slide.screenshot({ 
                path: outputImage,
                type: 'jpeg',
                quality: 95
            });
            console.log(`Slide ${i} capturado em: ${outputImage}`);
        }
    }

    console.log('CONCLUÍDO: Todos os slides foram gerados.');
    await browser.close();
}

// Argument handling
const args = process.argv.slice(2);
const htmlFile = args[0] || 'squads/infofiscalizando-news/output/carousel.html';
const outDir = args[1] || 'squads/infofiscalizando-news/output/images/';

captureSlides(htmlFile, outDir).catch(console.error);
