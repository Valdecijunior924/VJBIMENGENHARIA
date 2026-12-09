const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const rootDir = path.resolve(__dirname, '..');

function collectFiles(dir, ext, list = []) {
    if (!fs.existsSync(dir)) return list;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            collectFiles(fullPath, ext, list);
        } else if (entry.isFile() && entry.name.toLowerCase().endsWith(ext)) {
            list.push(fullPath);
        }
    }
    return list;
}

const ifcFiles = collectFiles(path.join(rootDir, 'ifc'), '.ifc');
for (const filePath of ifcFiles) {
    const relPosix = path.relative(rootDir, filePath).split(path.sep).join('/');
    const raw = fs.readFileSync(filePath);
    const gz = zlib.gzipSync(raw, { level: 9 });
    const b64 = gz.toString('base64');

    const outPath = `${filePath}.js`;
    const jsContent =
        `window.__VJBIM_IFC_BUNDLES = window.__VJBIM_IFC_BUNDLES || {};\n` +
        `window.__VJBIM_IFC_BUNDLES[${JSON.stringify(relPosix)}] = ${JSON.stringify(b64)};\n`;

    fs.writeFileSync(outPath, jsContent, 'utf8');
    console.log(
        `Generated ${relPosix}.js (raw ${(raw.length / 1048576).toFixed(2)} MB -> bundle ${(jsContent.length / 1048576).toFixed(2)} MB)`
    );
}

const pdfFiles = collectFiles(path.join(rootDir, 'pdf'), '.pdf');
for (const filePath of pdfFiles) {
    const relPosix = path.relative(rootDir, filePath).split(path.sep).join('/');
    const raw = fs.readFileSync(filePath);
    const b64 = raw.toString('base64');

    const outPath = `${filePath}.js`;
    const jsContent =
        `window.__VJBIM_PDF_BUNDLES = window.__VJBIM_PDF_BUNDLES || {};\n` +
        `window.__VJBIM_PDF_BUNDLES[${JSON.stringify(relPosix)}] = ${JSON.stringify(b64)};\n`;

    fs.writeFileSync(outPath, jsContent, 'utf8');
    console.log(
        `Generated ${relPosix}.js (raw ${(raw.length / 1048576).toFixed(2)} MB -> bundle ${(jsContent.length / 1048576).toFixed(2)} MB)`
    );
}
