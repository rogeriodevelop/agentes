const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function generatePDF(mdFilePath, outputPdfPath) {
    const templatePath = path.join(__dirname, '..', 'templates', 'report-pdf.html');
    const templateContent = fs.readFileSync(templatePath, 'utf8');
    const mdContent = fs.readFileSync(mdFilePath, 'utf8');

    const browser = await chromium.launch();
    const page = await browser.newPage();

    // Set content and inject markdown
    await page.setContent(templateContent);
    await page.evaluate((md) => {
        if (window.renderMarkdown) {
            window.renderMarkdown(md);
        } else {
            document.getElementById('content').innerText = md;
        }
    }, mdContent);

    // Give some time for Google Fonts to load
    await page.waitForTimeout(1000);

    // Generate PDF
    await page.pdf({
        path: outputPdfPath,
        format: 'A4',
        margin: { top: '20mm', right: '20mm', bottom: '20mm', left: '20mm' },
        printBackground: true
    });

    await browser.close();
    console.log(`PDF gerado com sucesso em: ${outputPdfPath}`);
}

// Argument handling
const args = process.argv.slice(2);
if (args.length < 2) {
    console.error('Uso: node generate-pdf.js <input.md> <output.pdf>');
    process.exit(1);
}

const inputMd = path.resolve(args[0]);
const outputPdf = path.resolve(args[1]);

generatePDF(inputMd, outputPdf).catch(console.error);
