// Las fuentes de producción se obtienen de un commit fijado de Fontsource.
// Se verifican tamaño y hash Git de cada archivo (incluidas las licencias).
import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const manifest = JSON.parse(await readFile('tools/fonts-manifest.json', 'utf8'));
const base = 'assets/vendor/fonts/v1/';
const origin = 'https://raw.githubusercontent.com/fontsource/font-files/' + manifest.ref + '/';
await mkdir(base + 'files', { recursive: true });
async function obtener(archivo) {
    let ultimo;
    for (let intento = 0; intento < 3; intento++) {
        try {
            const respuesta = await fetch(origin + archivo.source, { signal: AbortSignal.timeout(30000) });
            assert.ok(respuesta.ok, archivo.source + ': HTTP ' + respuesta.status);
            const bytes = Buffer.from(await respuesta.arrayBuffer());
            assert.equal(bytes.length, archivo.size, 'Tamaño inesperado: ' + archivo.source);
            const sha = createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex');
            assert.equal(sha, archivo.sha, 'Hash incorrecto: ' + archivo.source);
            if (archivo.type === 'font') assert.equal(bytes.subarray(0,4).toString(), 'wOF2');
            return bytes;
        } catch (error) { ultimo = error; }
    }
    throw ultimo;
}
const partes = [];
for (let i = 0; i < manifest.files.length; i += 4) {
    const lote = manifest.files.slice(i, i + 4);
    const bytes = await Promise.all(lote.map(obtener));
    for (let j = 0; j < lote.length; j++) {
        const archivo = lote[j];
        if (archivo.type === 'css') {
            partes.push(bytes[j].toString('utf8')
                .replaceAll('Inter Variable', 'Inter')
                .replaceAll('Cormorant Garamond Variable', 'Cormorant Garamond')
                .replaceAll('url(./files/', 'url(' + base + 'files/'));
        } else {
            await writeFile(base + archivo.target, bytes[j]);
        }
    }
}
const css = partes.join('\n');
const fuentes = manifest.files.filter(a => a.type === 'font');
const referencias = [...css.matchAll(/url\(([^)]+)\)/g)].map(m => m[1]);
assert.equal(referencias.length, fuentes.length);
assert.deepEqual([...new Set(referencias)].sort(), fuentes.map(a => base+a.target).sort());
for (const archivo of ['index.html', 'devocionario.html']) {
    let html = await readFile(archivo, 'utf8');
    const hoja = /<link\b(?=[^>]*\bhref="https:\/\/fonts\.googleapis\.com\/css2\?)[^>]*>/g;
    const cantidad = [...html.matchAll(hoja)].length;
    assert.equal(cantidad, archivo === 'index.html' ? 2 : 1, 'No se encuentra la hoja original: ' + archivo);
    html = html.replace(hoja, () => '<style>\n' + css + '\n</style>');
    html = html.replace(/^[ \t]*<link\b[^>]*\brel="preconnect"[^>]*\bhref="https:\/\/fonts\.(?:googleapis|gstatic)\.com"[^>]*>\s*\n/gm, '');
    assert.ok(!/https:\/\/fonts\.(?:googleapis|gstatic)\.com/.test(html), 'Quedó una referencia remota: ' + archivo);
    await writeFile(archivo, html);
}
const sw = await readFile('sw.js','utf8');
const placeholder = 'const archivosFuentes = [];';
assert.ok(sw.includes(placeholder));
await writeFile('sw.js', sw.replace(placeholder, 'const archivosFuentes = ' + JSON.stringify(fuentes.map(a => './'+base+a.target)) + ';'));
console.log('Tipografías locales verificadas:', fuentes.length, 'archivos,', fuentes.reduce((n,a)=>n+a.size,0), 'bytes.');
