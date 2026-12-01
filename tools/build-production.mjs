// Solo modifica la copia temporal que GitHub Actions publica. El repositorio
// conserva los originales editables y los mismos nombres de archivo.
import assert from 'node:assert/strict';
import { readFile, writeFile, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { gzipSync } from 'node:zlib';
import vm from 'node:vm';

const modulo = process.argv[2];
assert.ok(modulo, 'Indicar la ruta del módulo Terser instalado');
const terser = await import(pathToFileURL(modulo).href);
const minify = terser.minify || terser.default?.minify;
assert.equal(typeof minify, 'function');
const html = await readFile('index.html', 'utf8');
const sw = await readFile('sw.js', 'utf8');
for (const archivo of ['script.js', 'estudio.js']) {
    const original = await readFile(archivo, 'utf8');
    // Sin compresión de AST ni renombrado de símbolos: conserva las funciones
    // globales que usa el HTML y evita transformaciones agresivas.
    const resultado = await minify({ [archivo]: original }, {
        compress: false,
        mangle: false,
        format: { comments: 'some' },
        sourceMap: { filename: archivo, url: archivo + '.map', includeSources: true }
    });
    assert.ok(resultado.code && resultado.map);
    new vm.Script(resultado.code, { filename: archivo });
    const url = html.match(new RegExp('src="(' + archivo.replace('.', '\\.') + '\\?v=\\d+)"'))?.[1];
    assert.ok(url && sw.includes("'./" + url + "'"), 'Desajuste entre HTML y caché: ' + archivo);
    const antes = gzipSync(original).length;
    const despues = gzipSync(resultado.code).length;
    assert.ok(despues < antes, 'La versión publicada no reduce la transferencia: ' + archivo);
    await writeFile(archivo, resultado.code, 'utf8');
    await writeFile(archivo + '.map', resultado.map, 'utf8');
    console.log(archivo + ': ' + antes + ' -> ' + despues + ' bytes gzip (ahorro ' + Math.round((1-despues/antes)*100) + '%)');
}
// Artefactos históricos desactualizados, no utilizados por el HTML publicado.
await rm('script.min.js', { force: true });
await rm('script.min.js.map', { force: true });
