import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const src=fs.readFileSync('script.js','utf8');
const region=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i+1);assert.ok(i>=0&&j>i,a);return src.slice(i,j);};
const ctx=vm.createContext({console,cache:new Map()});
vm.runInContext(`
const CLAVE_FAVORITOS='lumina_favoritos',CLAVE_COLECCIONES_VERSICULOS='lumina_colecciones_versiculos_v1',
CLAVE_EVENTOS_ELEMENTOS_NUBE='lumina_eventos_elementos_nube_v1';
const persistenciaLuminaCache=cache;
function leerPersistencia(k,f){return cache.get(k)??f;}
function actualizarMetaPersistencia(k,d){return d;}
function encolarCambioNubeLumina(){}
function parsearJSONPersistencia(v,f){try{return JSON.parse(v)??f}catch{return f}}
function compararFechasPersistencia(a,b){return (Date.parse(a)||0)-(Date.parse(b)||0)}
`+region('function idsElementosSincronizablesLumina(','function escribirPersistencia('),ctx);
const run=code=>vm.runInContext(code,ctx);
const t1='2026-12-01T12:00:00.000Z',t2='2026-12-01T13:00:00.000Z';
const e=(key,value)=>({key,value:JSON.stringify(value),deleted:false,updatedAtLocal:t1});
ctx.old=e('lumina_favoritos',['a','b']);
ctx.t1=t1;ctx.t2=t2;
ctx.newFav=JSON.stringify(['b']);run('registrarCambiosElementosLumina(CLAVE_FAVORITOS,old.value,newFav,t1)');
const check=()=>JSON.parse(run("filtrarElementosEliminadosLumina(old,fusionarEventosElementosLumina(leerPersistencia(CLAVE_EVENTOS_ELEMENTOS_NUBE))).value"));
assert.deepEqual(check(),['b']);
const saved=ctx.cache.get('lumina_eventos_elementos_nube_v1');
run('registrarCambiosElementosLumina(CLAVE_FAVORITOS,newFav,old.value,t2)');
assert.deepEqual(check(),['a','b']);
ctx.before=saved;ctx.after=ctx.cache.get('lumina_eventos_elementos_nube_v1');
assert.equal(run("JSON.stringify(fusionarEventosElementosLumina(before,after))"),run("JSON.stringify(fusionarEventosElementosLumina(after,before))"));
const v1={libro:'Salmos',capitulo:1,versiculo:1},v2={libro:'Salmos',capitulo:1,versiculo:2};
const c1={id:'c1',nombre:'Uno',versiculos:[v1,v2]},c2={id:'c2',nombre:'Dos',versiculos:[v1]};
ctx.old=e('lumina_colecciones_versiculos_v1',[c1,c2]);
ctx.nuevo=JSON.stringify([{...c2,versiculos:[]}]);
run("registrarCambiosElementosLumina(CLAVE_COLECCIONES_VERSICULOS,old.value,nuevo,t2)");
assert.deepEqual(check(),[{...c2,versiculos:[]}]);
console.log('Pruebas de eliminación y reincorporación de favoritos, colecciones y versículos correctas.');
