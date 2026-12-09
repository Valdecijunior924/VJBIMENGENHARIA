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

const DOC_IDS = {
    'pdf/casa-financiada-53m2/arq-pranchas.pdf': 'cf53-arq'
};

function resolveDocId(relPosix) {
    if (DOC_IDS[relPosix]) return DOC_IDS[relPosix];
    return relPosix
        .replace(/^pdf\//, '')
        .replace(/\.pdf$/i, '')
        .replace(/[^a-z0-9]+/gi, '-')
        .replace(/^-|-$/g, '')
        .toLowerCase();
}

function xorScrambleBuffer(buf, docId) {
    const keyBytes = Buffer.from(`vjbim-doc-guard-2026:${docId}`, 'utf8');
    const out = Buffer.allocUnsafe(buf.length);
    for (let i = 0; i < buf.length; i++) {
        out[i] = buf[i] ^ keyBytes[i % keyBytes.length] ^ ((i * 31) & 0xff);
    }
    return out;
}

const pdfFiles = collectFiles(path.join(rootDir, 'pdf'), '.pdf');
for (const filePath of pdfFiles) {
    const relPosix = path.relative(rootDir, filePath).split(path.sep).join('/');
    const docId = resolveDocId(relPosix);
    const raw = fs.readFileSync(filePath);
    const gz = zlib.gzipSync(raw, { level: 9 });
    const scrambled = xorScrambleBuffer(gz, docId);
    const b64 = scrambled.toString('base64');

    const outPath = filePath.replace(/\.pdf$/i, '.vjbim.js');
    const jsContent =
        `window.__vjbimDocRecv && window.__vjbimDocRecv(${JSON.stringify(docId)}, ${JSON.stringify(b64)});\n`;

    fs.writeFileSync(outPath, jsContent, 'utf8');

    const stalePlainBundle = `${filePath}.js`;
    if (fs.existsSync(stalePlainBundle)) {
        fs.unlinkSync(stalePlainBundle);
    }

    const outRel = path.relative(rootDir, outPath).split(path.sep).join('/');
    console.log(
        `Generated ${outRel} [id=${docId}] (raw ${(raw.length / 1048576).toFixed(2)} MB -> protected ${(jsContent.length / 1048576).toFixed(2)} MB)`
    );
}
