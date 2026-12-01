import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { TextEncoder } from 'node:util';
const deps=process.env.LUMINA_FIREBASE_TEST_DEPS;
assert.ok(deps);
const require=createRequire(join(deps,'package.json'));
const {initializeApp,deleteApp}=require('firebase/app');
const lite=require('firebase/firestore/lite');
const host=process.env.FIRESTORE_EMULATOR_HOST;
assert.ok(host && /^(127\.0\.0\.1|localhost):\d+$/.test(host));
const [hostname,port]=host.split(':');
const src=fs.readFileSync('firebase-config.js','utf8');
const region=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i+1);assert.ok(i>=0&&j>i,a);return src.slice(i,j);};
const apps=[];
function adapter(name,uid) {
  const app=initializeApp({projectId:'demo-lumina',apiKey:'demo-only'},name);apps.push(app);
  const db=lite.getFirestore(app);
  lite.connectFirestoreEmulator(db,hostname,Number(port),{mockUserToken:{sub:uid,user_id:uid}});
  // Ejecutar el adaptador REAL con el SDK Lite de npm, no una reimplementación.
  // No se importa Firebase de producción ni se usa su configuración.
  // El SDK verifica que los objetos sean planos y pertenezcan al mismo
  // realm. new Function permite ejecutar el código real con dependencias
  // inyectadas, sin cargar el módulo remoto ni usar un realm de vm distinto.
  const auth={currentUser:{uid}};
  const bindings={...lite,db,auth,TextEncoder,console:{info(){},error(){}},firebaseConfig:{projectId:'demo-lumina'},crypto:globalThis.crypto};
  const source=region('const BYTES_MAXIMOS_VALOR_DIRECTO_LUMINA','async function signInWithGoogle')+
    region('function exigirCuentaActivaLumina(','function obtenerDocumentoCompartidoLumina(')+
    region('function contarBytesTextoLumina(','async function confirmarOperacionesLumina(')+
    region('async function cargarEntradasLumina(','const luminaFirebase =');
  return new Function(...Object.keys(bindings),source+`
    return {
      auth,
      read: cargarEntradasLumina,
      write: (uid,entries,snapshot,keys)=>guardarEntradasLumina(uid,entries,snapshot.revisionesLumina,keys)
    };
  `)(...Object.values(bindings));
}
const A=adapter('device-a','txn-alice'),B=adapter('device-b','txn-alice');
const uid='txn-alice',key='lumina_favoritos',events='lumina_eventos_elementos_nube_v1',notes='lumina_notas';
const entry=(key,value,deviceId='a')=>({key,value,deleted:false,updatedAtLocal:new Date().toISOString(),deviceId});
const watched=[key,events,notes];
try {
  let a=await A.read(uid),b=await B.read(uid);
  assert.equal(a.length,0);assert.equal(b.length,0);
  await assert.rejects(A.read('txn-bob'),e=>e.code==='unauthenticated');
  await assert.rejects(A.write('txn-bob',[entry(key,'["secret"]')],a,watched),e=>e.code==='unauthenticated');
  A.auth.currentUser={uid:'txn-bob'};
  await assert.rejects(A.write(uid,[entry(key,'["secret"]')],a,watched),e=>e.code==='unauthenticated');
  A.auth.currentUser={uid};
  await A.write(uid,[entry(key,'["a"]')],a,watched);
  await assert.rejects(B.write(uid,[entry(key,'["b"]','b'),entry(events,'[]','b')],b,watched),e=>e.code==='lumina/cloud-conflict');
  let current=await B.read(uid);
  assert.equal(current.find(x=>x.key===key).value,'["a"]');
  assert.equal(current.some(x=>x.key===events),false,'El conflicto no publica cambios parciales');
  await B.write(uid,[entry(key,'["a","b"]','b')],current,watched);
  assert.equal((await A.read(uid)).find(x=>x.key===key).value,'["a","b"]');
  a=await A.read(uid);b=await B.read(uid);
  const results=await Promise.allSettled([
    A.write(uid,[entry(key,'["a","b","c"]')],a,watched),
    B.write(uid,[entry(key,'["a","b","d"]','b')],b,watched)]);
  assert.equal(results.filter(x=>x.status==='fulfilled').length,1);
  assert.equal(results.filter(x=>x.status==='rejected'&&x.reason.code==='lumina/cloud-conflict').length,1);
  current=await A.read(uid);
  const union=[...new Set([...JSON.parse(current.find(x=>x.key===key).value),'c','d'])].sort();
  await A.write(uid,[entry(key,JSON.stringify(union))],current,watched);
  assert.deepEqual(JSON.parse((await B.read(uid)).find(x=>x.key===key).value),['a','b','c','d']);
  // Large Unicode value: fragments and parent committed together.
  const text='aé😀'.repeat(100000);
  a=await A.read(uid);
  await A.write(uid,[entry(notes,text)],a,watched);
  b=await B.read(uid);
  assert.equal(b.find(x=>x.key===notes).value,text);
  assert.ok(b.idsFragmentosActivosLumina.length>=2);
  const old=b;
  await B.write(uid,[entry(notes,'texto nuevo','b')],b,[...watched,...b.idsFragmentosActivosLumina]);
  await assert.rejects(A.write(uid,[entry(notes,text)],old,[...watched,...old.idsFragmentosActivosLumina]),e=>e.code==='lumina/cloud-conflict');
  assert.equal((await A.read(uid)).find(x=>x.key===notes).value,'texto nuevo');
  console.log('Transacciones Lite: conflicto simultáneo, relectura, unión, atomicidad y fragmentación Unicode correctos.');
} finally { await Promise.all(apps.map(deleteApp)); }
