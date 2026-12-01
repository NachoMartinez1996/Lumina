import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const script = fs.readFileSync('script.js','utf8');
const sw = fs.readFileSync('sw.js','utf8');
// Los mismos casos se ejecutan sobre el original y sobre el artefacto minificado.
const inicioCore = script.search(/\blet\s+comentariosDB\s*=/);
const finCore = script.search(/\bfunction\s+formatearReferenciaRangoTradicion\s*\(/);
assert.ok(inicioCore >= 0 && finCore > inicioCore, 'No se encuentra el motor de Tradición');
const core = script.slice(inicioCore,finCore);
const data = JSON.parse(fs.readFileSync('tradicion/hechos.json','utf8'));
const book = data.libro;
assert.ok(data.comentarios.length >= 349);
assert.equal(new Set(data.comentarios.map(c=>c.obra)).size,55);
assert.equal(new Set(data.comentarios.map(c=>c.id)).size,data.comentarios.length);
assert.ok(sw.includes("'./tradicion/hechos.json'"));
const version = script.match(/VERSION_CONTENIDO_NORMALIZADO_LUMINA\s*=\s*['"]([^'"]+)['"]/)[1];
assert.ok(sw.includes("VERSION_CACHE_DATA = '" + version + "'"));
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
assert.deepEqual(Array.from(run("obtenerComentarios('Hechos de los Apóstoles',1,1).slice(0,2).map(c=>c.id)")),['crisostomo-hch-1-1','crisostomo-hch-1-2']);
assert.deepEqual(Array.from(run("obtenerComentarios('Hechos de los Apóstoles',1,2).slice(0,2).map(c=>c.id)")),['crisostomo-hch-1-2','crisostomo-hch-1-3']);
assert.equal(run("obtenerComentariosPrefacio('Hechos de los Apóstoles').length"),3);
assert.ok(run("obtenerComentarios('Hechos de los Apóstoles',1,5).some(c=>c.tipo.startsWith('Exhortación pastoral'))"));
assert.ok(run("obtenerComentarios('Hechos de los Apóstoles',1,5).some(c=>c.texto.endsWith('Amén.'))"));
const ed = JSON.parse(fs.readFileSync('tradicion/edicion/hechos-homilia-I.json','utf8'));
assert.equal(ed.parrafos.length,22);
assert.deepEqual(data.homiliasIntegras['1'].orden,ed.ordenLumina);
const secciones = ed.ordenLumina.map(id=>data.comentarios.find(c=>c.id===id));
assert.equal(secciones.length,23);
assert.ok(secciones.every(c=>c && c.homilia===1 && c.texto.length>0));
assert.deepEqual([...new Set(secciones.flatMap(c=>c.parrafosFuente.map(p=>parseInt(p,10))))],Array.from({length:22},(_,i)=>i+3));
assert.deepEqual(Array.from(run("obtenerComentarios('Hechos de los Apóstoles',2,4).slice(0,2).map(c=>c.id)")),['crisostomo-hch-4-2','crisostomo-hch-4-3']);
for (const [cap,max] of [[1,26],[2,13]]) {
    for(let v=1;v<=max;v++) assert.ok(run(`obtenerComentarios(${JSON.stringify(book)},${cap},${v}).length>0`), `Hch ${cap},${v}`);
}
for(const roman of ['II','III','IV']) {
    const revision=JSON.parse(fs.readFileSync('tradicion/edicion/hechos-homilia-'+roman+'.json','utf8'));
    for(const c of revision.comentarios) {
        assert.ok(data.comentarios.some(x=>x.id===c.id));
        for(const p of c.parrafos) assert.ok(revision.parrafos.some(x=>x.numero===Number(p)));
    }
}
assert.ok(run("obtenerComentarios('Hechos de los Apóstoles',28,1).some(c => c.id === 'crisostomo-hch-54-1')"));
assert.equal(run("obtenerComentarios('Hechos de los Apóstoles',28,999).length"),0);
assert.ok(run("obtenerComentarios('Hechos de los Apóstoles',4,32).some(c => c.id === 'crisostomo-hch-11-5')"));
assert.ok(run("obtenerComentarios('Hechos de los Apóstoles',2,42).some(c => c.id === 'crisostomo-hch-7-4')"));
assert.ok(run("obtenerComentarios('Hechos de los Apóstoles',7,60).some(c => c.id === 'crisostomo-hch-18-3')"));
assert.ok(run("obtenerComentarios('Hechos de los Apóstoles',8,30).some(c => c.id === 'crisostomo-hch-19-4')"));
assert.ok(run("obtenerComentarios('Hechos de los Apóstoles',9,17).some(c => c.id === 'crisostomo-hch-20-4')"));
assert.ok(run("obtenerComentarios('Hechos de los Apóstoles',10,35).some(c => c.id === 'crisostomo-hch-23-5')"));
assert.ok(run("obtenerComentarios('Hechos de los Apóstoles',11,26).some(c => c.id === 'crisostomo-hch-25-3')"));
assert.ok(run("obtenerComentarios('Hechos de los Apóstoles',13,11).some(c => c.id === 'crisostomo-hch-28-6')"));
assert.ok(run("obtenerComentarios('Hechos de los Apóstoles',15,28).some(c => c.id === 'crisostomo-hch-33-6')"));
assert.ok(run("obtenerComentarios('Hechos de los Apóstoles',15,39).some(c => c.id === 'crisostomo-hch-34-4')"));
assert.ok(run("obtenerComentarios('Hechos de los Apóstoles',16,34).some(c => c.id === 'crisostomo-hch-36-4')"));
assert.ok(run("obtenerComentarios('Hechos de los Apóstoles',17,11).some(c => c.id === 'crisostomo-hch-37-6')"));
assert.ok(run("obtenerComentarios('Hechos de los Apóstoles',17,28).some(c => c.id === 'crisostomo-hch-38-6')"));
assert.ok(run("obtenerComentarios('Hechos de los Apóstoles',20,28).some(c => c.id === 'crisostomo-hch-44-5')"));
assert.ok(run("obtenerComentarios('Hechos de los Apóstoles',23,11).some(c => c.id === 'crisostomo-hch-49-3')"));
assert.ok(run("obtenerComentarios('Hechos de los Apóstoles',28,15).some(c => c.id === 'crisostomo-hch-54-5')"));
assert.ok(run("obtenerComentarios('Hechos de los Apóstoles',28,31).some(c => c.id === 'crisostomo-hch-55-5')"));
for (const c of data.comentarios) {
    if (c.capitulo===0) {
        assert.ok(run(`obtenerComentariosPrefacio(${JSON.stringify(book)}).some(c => c.id === ${JSON.stringify(c.id)})`), c.id);
        continue;
    }
    for (let v = c.desde; v <= c.hasta; v++) {
        assert.ok(run(`obtenerComentarios(${JSON.stringify(book)},${c.capitulo},${v}).some(c => c.id === ${JSON.stringify(c.id)})`), c.id);
    }
}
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
