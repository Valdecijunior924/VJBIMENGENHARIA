const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const rootDir = path.resolve(__dirname, '..');
const ifcDir = path.join(rootDir, 'ifc');

function collectIfcFiles(dir, list = []) {
    if (!fs.existsSync(dir)) return list;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            collectIfcFiles(fullPath, list);
        } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.ifc')) {
            list.push(fullPath);
        }
    }
    return list;
}

const files = collectIfcFiles(ifcDir);
if (!files.length) {
    console.log('No .ifc files found under', ifcDir);
    process.exit(0);
}

for (const filePath of files) {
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
