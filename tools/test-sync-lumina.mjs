import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const src = fs.readFileSync('script.js','utf8');
const region = (a,b) => {
    const i=src.indexOf(a),j=src.indexOf(b,i+1);
    assert.ok(i>=0 && j>i,a);
    return src.slice(i,j);
};
const timers = [];
const store = new Map();
const ctx = vm.createContext({
    console:{error(){},warn(){},log(){}}, navigator:{onLine:true}, window:{},
    localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)},
    setTimeout:(fn,ms)=>{timers.push({fn,ms});return timers.length;},clearTimeout:()=>{},
    cargarFirebaseLumina:()=>Promise.resolve('loaded'),
    puedeSincronizarPerfilLumina:()=>true,
    actualizarEstadoNubeLumina(){},actualizarUINubeLumina(){},lanzarToast(){},
    obtenerMensajeErrorNubeLumina:e=>e.message,
    esperarOperacionNubeLumina:x=>x,
    recargarEstadoDesdePersistenciaLumina(){},
    obtenerMarcaResetLecturaFusion:()=>null,aplicarResetLecturaSiCorresponde:x=>x,
    normalizarEntradaNubeLumina:x=>x,
    filtrarElementosEliminadosLumina:x=>x,fusionarEventosElementosLumina:()=>[],leerPersistencia:()=>null,
    CLAVE_EVENTOS_ELEMENTOS_NUBE:'lumina_eventos_elementos_nube_v1', CATEGORIAS_RESPALDO_LUMINA:[],
    fusionarEntradasPersistenciaLumina:(a,b)=>!b||Date.parse(a.updatedAtLocal)>Date.parse(b.updatedAtLocal)?a:b,
    guardarEntradaPersistenciaDesdeNube:e=>{ctx.local.set(e.key,e);return Promise.resolve();},
    eliminarEntradaPersistenciaDesdeNube:e=>{ctx.local.set(e.key,e);return Promise.resolve();},
    local:new Map(),getRemote:()=>Promise.resolve([]),putRemote:()=>Promise.resolve(),
    obtenerEntradasPersistenciaParaNube:()=>[...ctx.local.values()],
    obtenerEntradaLocalNubeLumina:k=>ctx.local.get(k)||{key:k,deleted:true,value:null,updatedAtLocal:'1970-01-01T00:00:00.000Z'},
});
vm.runInContext(`
const PREFIJO_CLAVE_LUMINA='lumina_';
const CLAVE_VOZ_SELECCIONADA='lumina_voz_seleccionada_v1';
const CLAVE_ROTACION_VERSICULO_INICIO='lumina_rotacion_versiculo_inicio_v1';
const dispositivoNubeLuminaId='test'; const TIMEOUT_LECTURA_NUBE_LUMINA=100;
const ESTADO_NUBE_LUMINA={pendiente:'pendiente',sincronizado:'ok',sincronizando:'sync',sinSesion:'sinSesion'};
let usuarioFirebaseLumina={uid:'A'},firebaseLumina={cargarEntradasLumina:uid=>getRemote(uid),guardarEntradasLumina:(uid,es)=>putRemote(uid,es)};
let sincronizacionNubeLuminaEnCurso=false,aplicandoDatosNubeLumina=false,temporizadorSincronizacionNubeLumina=null;
`+region('const cambiosPendientesNubeLumina = new Map();','const dispositivoNubeLuminaId =')+
region('function esClaveLuminaPersistible(','function normalizarValorPersistencia(')+
region('function leerPreferenciaRestaurarNubeLumina(','function puedeSincronizarPerfilLumina(')+
region('function entradasNubeEquivalentes(','function crearEntradaFusionada(')+
region('function encolarCambioNubeLumina(','async function sincronizarLuminaConNubeManual('),ctx);
const run=code=>vm.runInContext(code,ctx);
assert.equal(run("esClaveLuminaPersistible('lumina_descarga_traducciones_offline_v1')"),false);
assert.equal(run("esClaveLuminaSincronizable(CLAVE_VOZ_SELECCIONADA)"),false);
assert.equal(run("esClaveLuminaSincronizable('lumina_notas')"),true);
ctx.navigator.onLine=false;
assert.equal(await run('inicializarFirebaseLumina({diferido:true})'),null);
ctx.navigator.onLine=true;
store.set('lumina_nube_sesion_v1','false');
assert.equal(await run('inicializarFirebaseLumina({diferido:true})'),null);
store.set('lumina_nube_sesion_v1','true');
assert.equal(await run('inicializarFirebaseLumina({diferido:true})'),'loaded');
const old={key:'lumina_notas',value:'old',deleted:false,updatedAtLocal:'2026-12-01T10:00:00.000Z'};
const recent={...old,value:'new',updatedAtLocal:'2026-12-01T10:01:00.000Z'};
const tick=()=>new Promise(r=>setImmediate(r));
ctx.local.set(old.key,old);ctx.change=old;run('encolarCambioNubeLumina(change)');
let rejectWrite;
let calls=0;
ctx.putRemote=()=>{calls++;return new Promise((_,rej)=>{rejectWrite=rej;});};
const p=run('sincronizarLuminaConNube()');
await tick();
assert.equal(calls,1);
ctx.local.set(recent.key,recent);ctx.change=recent;run('encolarCambioNubeLumina(change)');
const joined=run('sincronizarLuminaConNube()');
assert.equal(joined,p);
rejectWrite(Object.assign(new Error('offline'),{code:'unavailable'}));
assert.equal(await p,false);
assert.equal(run("cambiosPendientesNubeLumina.get('lumina_notas').value"),'new');
ctx.putRemote=async (uid,entries)=>{calls++;assert.equal(uid,'A');assert.equal(entries[0].value,'new');};
assert.equal(await run('sincronizarLuminaConNube()'),true);
assert.equal(run('cambiosPendientesNubeLumina.size'),0);
assert.equal(calls,2);
ctx.navigator.onLine=false;
assert.equal(await run('sincronizarLuminaConNube()'),false);
assert.equal(calls,2);
console.log('Pruebas de sesión, preferencias, cola serial y reintento correctas.');
