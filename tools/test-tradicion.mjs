import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const script = fs.readFileSync('script.js','utf8');
const sw = fs.readFileSync('sw.js','utf8');
const core = script.slice(script.indexOf('let comentariosDB ='),script.indexOf('function formatearReferenciaRangoTradicion'));
const data = JSON.parse(fs.readFileSync('tradicion/hechos.json','utf8'));
const book = data.libro;
assert.equal(data.comentarios.length,18);
assert.equal(new Set(data.comentarios.map(c=>c.id)).size,18);
assert.ok(sw.includes("'./tradicion/hechos.json'"));
assert.ok(sw.includes("2026-12-01.1"));
const ctx = vm.createContext({
    console,
    EVANGELIOS_CELEBRACION:['Evangelio según San Mateo','Evangelio según San Marcos','Evangelio según San Lucas','Evangelio según San Juan'],
    canonBiblico:{NT:[{nombre:book,caps:28}]},
    fetch: async () => ({ok:true,json:async()=>data})
});
vm.runInContext(core,ctx);
const run = code => vm.runInContext(code,ctx);
assert.equal(run("fuenteTradicionParaLibro('Hechos de los Apóstoles')"),'hechos');
assert.equal(run("fuenteTradicionParaLibro('Salmos')"),'agustin');
assert.equal(run("fuenteTradicionParaLibro('Génesis')"),null);
assert.equal(await run("cargarComentariosLibroTradicionJSON(FUENTES_TRADICION_ADICIONALES.hechos)"),true);
assert.equal(run("obtenerComentarios('Hechos de los Apóstoles',1,1).length"),2);
assert.equal(run("obtenerComentarios('Hechos de los Apóstoles',1,2).length"),2);
assert.equal(run("obtenerComentarios('Hechos de los Apóstoles',2,4).length"),2);
assert.equal(run("obtenerComentarios('Hechos de los Apóstoles',28,1).length"),0);
assert.equal(run("obtenerComentarios('Hechos de los Apóstoles',1,1)[0].autor"),'San Juan Crisóstomo');
assert.ok(run("obtenerComentarios('Hechos de los Apóstoles',1,1)[0].id"));
run("agregarComentarioTradicion('Salmos_1_1','San Agustín','Prueba'); agregarComentarioTradicion('Evangelio según San Mateo_1_1','Glosa','Prueba');");
assert.equal(run("esComentariosNormalizadosValidos({comentariosDB})"),true);
run("limpiarFuenteTradicion('hechos')");
assert.equal(run("obtenerComentarios('Hechos de los Apóstoles',1,1).length"),0);
assert.equal(run("obtenerComentarios('Salmos',1,1).length"),1);
assert.equal(run("esComentariosNormalizadosValidos({comentariosDB})"),false);
const original=data.comentarios[0].desde;
data.comentarios[0].desde=0;
assert.equal(await run("cargarComentariosLibroTradicionJSON(FUENTES_TRADICION_ADICIONALES.hechos)"),false);
assert.equal(run("obtenerComentarios('Hechos de los Apóstoles',1,1).length"),0);
data.comentarios[0].desde=original;
console.log('Pruebas de Tradición correctas.');
