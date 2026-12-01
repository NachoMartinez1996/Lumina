import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js";
import {
  browserLocalPersistence,
  browserSessionPersistence,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  setPersistence,
  signInWithPopup,
  signOut
} from "https://www.gstatic.com/firebasejs/12.12.1/firebase-auth.js";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  serverTimestamp,
  runTransaction,
  writeBatch
} from "https://www.gstatic.com/firebasejs/12.12.1/firebase-firestore-lite.js";

const firebaseConfig = {
  apiKey: "AIzaSyAzXdQEcOETByOPlZP_CVJdjqebzWohwAM",
  authDomain: "lumina-bae19.firebaseapp.com",
  projectId: "lumina-bae19",
  storageBucket: "lumina-bae19.firebasestorage.app",
  messagingSenderId: "168520867563",
  appId: "1:168520867563:web:ecba451785e2cef36ca8ae",
  measurementId: "G-SJLWHH7P9Z"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
auth.useDeviceLanguage();

const authReady = setPersistence(auth, browserLocalPersistence)
  .catch(error => {
    console.warn("No se pudo usar persistencia local para Auth; probamos con persistencia de sesión:", error);
    return setPersistence(auth, browserSessionPersistence);
  })
  .catch(error => {
    console.warn("No se pudo configurar persistencia explícita de Auth; seguimos con la configuración del navegador:", error);
    return null;
  });

const estadoFirebaseLumina = {
  firestoreSdk: "lite",
  offlinePersistence: "lumina-local",
  offlinePersistenceError: null
};

const db = getFirestore(app);
const persistenceReady = Promise.resolve(estadoFirebaseLumina);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });
const BYTES_MAXIMOS_VALOR_DIRECTO_LUMINA = 450 * 1024;
const MAX_ESCRITURAS_LOTE_LUMINA = 16;
const MAX_BYTES_TRANSACCION_LUMINA = 7 * 1024 * 1024;
const MAX_ESCRITURAS_TRANSACCION_LUMINA = 450;
const SUFIJO_FRAGMENTO_LUMINA = "__chunk__";
const COLECCION_COMPARTIDOS_LUMINA = "lumina_compartidos";
const SUBCOLECCION_FRAGMENTOS_COMPARTIDOS_LUMINA = "fragmentos";
const DIAS_VIGENCIA_COMPARTIDO_LUMINA = 30;
const codificadorTextoLumina = typeof TextEncoder !== "undefined" ? new TextEncoder() : null;

async function signInWithGoogle() {
  await authReady;
  return signInWithPopup(auth, googleProvider);
}

function observeAuth(callback) {
  return onAuthStateChanged(auth, callback);
}

function signOutGoogle() {
  return signOut(auth);
}

function exigirCuentaActivaLumina(uid) {
  if (!uid || auth.currentUser?.uid !== uid) {
    throw Object.assign(new Error("La cuenta activa no corresponde al perfil solicitado."), {code:"unauthenticated"});
  }
}

function obtenerColeccionEstado(uid) {
  return collection(db, "users", uid, "lumina_estado");
}

function obtenerDocumentoEstado(uid, key) {
  return doc(db, "users", uid, "lumina_estado", key);
}

function obtenerRutaColeccionEstado(uid) {
  return `users/${uid}/lumina_estado`;
}

function obtenerDocumentoCompartidoLumina(id) {
  return doc(db, COLECCION_COMPARTIDOS_LUMINA, id);
}

function obtenerColeccionFragmentosCompartidoLumina(id) {
  return collection(db, COLECCION_COMPARTIDOS_LUMINA, id, SUBCOLECCION_FRAGMENTOS_COMPARTIDOS_LUMINA);
}

function obtenerDocumentoFragmentoCompartidoLumina(id, indice) {
  return doc(db, COLECCION_COMPARTIDOS_LUMINA, id, SUBCOLECCION_FRAGMENTOS_COMPARTIDOS_LUMINA, String(indice).padStart(4, "0"));
}

function contarBytesTextoLumina(texto) {
  if (codificadorTextoLumina) {
    return codificadorTextoLumina.encode(texto).length;
  }

  if (typeof Blob !== "undefined") {
    return new Blob([texto]).size;
  }

  return unescape(encodeURIComponent(texto)).length;
}

function dividirTextoEnFragmentosLumina(texto) {
  const fragmentos = [];
  let fragmentoActual = "";
  let bytesActuales = 0;

  for (const caracter of texto) {
    const bytesCaracter = contarBytesTextoLumina(caracter);

    if (bytesActuales > 0 && bytesActuales + bytesCaracter > BYTES_MAXIMOS_VALOR_DIRECTO_LUMINA) {
      fragmentos.push(fragmentoActual);
      fragmentoActual = caracter;
      bytesActuales = bytesCaracter;
    } else {
      fragmentoActual += caracter;
      bytesActuales += bytesCaracter;
    }
  }

  if (fragmentoActual || texto === "") {
    fragmentos.push(fragmentoActual);
  }

  return fragmentos;
}

function obtenerIdFragmentoLumina(key, indice) {
  return `${key}${SUFIJO_FRAGMENTO_LUMINA}${String(indice).padStart(4, "0")}`;
}

function generarIdCompartidoLumina() {
  const alfabeto = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const longitud = 12;

  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    const bytes = new Uint8Array(longitud);
    crypto.getRandomValues(bytes);
    return Array.from(bytes, byte => alfabeto[byte % alfabeto.length]).join("");
  }

  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`.slice(0, longitud);
}

function normalizarIdCompartidoLumina(id) {
  const limpio = String(id || "").trim();
  return /^[a-zA-Z0-9_-]{8,80}$/.test(limpio) ? limpio : "";
}

function esDocumentoFragmentoLumina(item) {
  return typeof item?.chunkParent === "string"
    && Number.isInteger(item.chunkIndex)
    && typeof item.chunkValue === "string";
}

function agruparFragmentoLumina(mapa, item) {
  if (!mapa.has(item.chunkParent)) {
    mapa.set(item.chunkParent, []);
  }

  mapa.get(item.chunkParent).push(item);
}

function rearmarEntradaFragmentadaLumina(entrada, fragmentosPorClave) {
  if (!entrada?.chunked || entrada.deleted) {
    return entrada;
  }

  const cantidadFragmentos = Number(entrada.chunkCount) || 0;
  const fragmentos = fragmentosPorClave.get(entrada.key) || [];
  // Versiones previas usaban merge:true y podían conservar una revisión
  // antigua. Solo exigir el nuevo sello si pertenece a esta escritura.
  const revisionActual = typeof entrada.revisionEscritura === "string" &&
    entrada.revisionEscritura.startsWith(String(entrada.updatedAtLocal) + "#");
  const compatibles = fragmentos.filter(f =>
    (!entrada.updatedAtLocal || f.updatedAtLocal === entrada.updatedAtLocal) &&
    (!entrada.deviceId || f.deviceId === entrada.deviceId) &&
    (!revisionActual || f.revisionEscritura === entrada.revisionEscritura));
  const porIndice = new Map(compatibles.map(fragmento => [fragmento.chunkIndex, fragmento.chunkValue]));
  const partes = [];

  for (let indice = 0; indice < cantidadFragmentos; indice++) {
    if (!porIndice.has(indice)) {
      const error = new Error(`Faltan fragmentos para ${entrada.key} en Cloud Firestore.`);
      error.code = "lumina/cloud-chunk-missing";
      error.luminaKey = entrada.key;
      throw error;
    }

    partes.push(porIndice.get(indice));
  }

  return {
    ...entrada,
    value: partes.join("")
  };
}

// Identifica la versión que leyó Lumina, también para documentos legados.
// No depender del reloj local de cada dispositivo para detectar concurrencia.
function revisionDocumentoNubeLumina(data) {
  if (!data) return null;
  const timestamp = data.updatedAtServer;
  return JSON.stringify([
    timestamp?.seconds ?? null, timestamp?.nanoseconds ?? null,
    data.revisionEscritura ?? null, data.updatedAtLocal ?? null, data.deviceId ?? null,
    data.key ?? null, data.deleted ?? null, data.chunked ?? null, data.chunkCount ?? null,
    data.chunkParent ?? null, data.chunkIndex ?? null,
    // Los datos antiguos sin timestamp también tienen una revisión verificable.
    timestamp ? null : data.value ?? data.chunkValue ?? null
  ]);
}

function conflictoNubeLumina() {
  return Object.assign(new Error("Otro dispositivo modificó los datos. Hay que volver a leer y fusionar."), {
    code: "lumina/cloud-conflict"
  });
}

async function confirmarTransaccionEstadoLumina(uid, operaciones, revisionesEsperadas, clavesVigiladas) {
  if (!(revisionesEsperadas instanceof Map)) {
    throw Object.assign(new Error("Falta la versión de la nube utilizada para fusionar."), {code:"lumina/cloud-conflict"});
  }
  // La operación debe ser atómica; no dividir en lotes sin protección si
  // excede los límites de Firestore. Los originales siguen en IndexedDB.
  const bytes = operaciones.reduce((n,o)=>n+contarBytesTextoLumina(JSON.stringify(o.data)),0);
  if (bytes > MAX_BYTES_TRANSACCION_LUMINA || operaciones.length > MAX_ESCRITURAS_TRANSACCION_LUMINA) {
    throw Object.assign(new Error("La actualización supera el tamaño seguro de una transacción."), {code:"lumina/cloud-transaction-too-large"});
  }
  const ids = new Set([...clavesVigiladas, ...operaciones.map(o=>o.ref.id)]);
  await runTransaction(db, async transaction => {
    exigirCuentaActivaLumina(uid);
    // Todas las lecturas deben preceder las escrituras. Si el SDK reintenta
    // la transacción, esta comparación se repite con la misma instantánea.
    const documentos = await Promise.all([...ids].map(id=>transaction.get(obtenerDocumentoEstado(uid,id))));
    for (const documento of documentos) {
      const actual = revisionDocumentoNubeLumina(documento.exists() ? documento.data() : null);
      if (actual !== (revisionesEsperadas.get(documento.id) ?? null)) throw conflictoNubeLumina();
    }
    exigirCuentaActivaLumina(uid);
    for (const operacion of operaciones) {
      if (operacion.options) transaction.set(operacion.ref,operacion.data,operacion.options);
      else transaction.set(operacion.ref,operacion.data);
    }
  }, {maxAttempts:3});
}

function crearDatosBaseEntradaLumina(entrada) {
  return {
    key: entrada.key,
    deleted: Boolean(entrada.deleted),
    updatedAtLocal: entrada.updatedAtLocal || new Date().toISOString(),
    updatedAtServer: serverTimestamp(),
    deviceId: entrada.deviceId || null,
    revisionEscritura: entrada.revisionEscritura || null
  };
}

function crearOperacionesEntradaLumina(uid, entrada) {
  if (!entrada?.key) return [];

  const refPrincipal = obtenerDocumentoEstado(uid, entrada.key);
  const base = crearDatosBaseEntradaLumina(entrada);

  if (entrada.deleted) {
    return [{
      ref: refPrincipal,
      data: {
        ...base,
        value: null,
        chunked: false,
        chunkCount: 0
      },
      options: { merge: true }
    }];
  }

  const value = String(entrada.value ?? "");
  const bytesValue = contarBytesTextoLumina(value);

  if (bytesValue <= BYTES_MAXIMOS_VALOR_DIRECTO_LUMINA) {
    return [{
      ref: refPrincipal,
      data: {
        ...base,
        value,
        chunked: false,
        chunkCount: 0
      },
      options: { merge: true }
    }];
  }

  const fragmentos = dividirTextoEnFragmentosLumina(value);
  const operacionesFragmentos = fragmentos.map((fragmento, indice) => ({
    ref: obtenerDocumentoEstado(uid, obtenerIdFragmentoLumina(entrada.key, indice)),
    data: {
      chunkParent: entrada.key,
      chunkIndex: indice,
      chunkValue: fragmento,
      updatedAtLocal: base.updatedAtLocal,
      updatedAtServer: serverTimestamp(),
      deviceId: base.deviceId,
      revisionEscritura: base.revisionEscritura
    },
    options: { merge: true }
  }));

  return [
    ...operacionesFragmentos,
    {
      ref: refPrincipal,
      data: {
        ...base,
        value: null,
        chunked: true,
        chunkCount: fragmentos.length,
        chunkBytes: BYTES_MAXIMOS_VALOR_DIRECTO_LUMINA
      },
      options: { merge: true }
    }
  ];
}

async function confirmarOperacionesLumina(operaciones, uid) {
  let batch = writeBatch(db);
  let escriturasEnLote = 0;
  const lotes = [];

  for (const operacion of operaciones) {
    if (escriturasEnLote >= MAX_ESCRITURAS_LOTE_LUMINA) {
      lotes.push(batch);
      batch = writeBatch(db);
      escriturasEnLote = 0;
    }

    if (operacion.options) {
      batch.set(operacion.ref, operacion.data, operacion.options);
    } else {
      batch.set(operacion.ref, operacion.data);
    }
    escriturasEnLote++;
  }

  if (escriturasEnLote > 0) {
    lotes.push(batch);
  }

  for (const lote of lotes) {
    exigirCuentaActivaLumina(uid);
    await lote.commit();
  }
}

function crearOperacionesCompartidoLumina(uid, id, paquete) {
  const ahora = new Date();
  const expira = new Date(ahora.getTime() + (DIAS_VIGENCIA_COMPARTIDO_LUMINA * 24 * 60 * 60 * 1000));
  const tipo = String(paquete?.tipo || "").trim();
  const titulo = String(paquete?.titulo || "Lumina").trim().slice(0, 160);
  const payloadTexto = JSON.stringify(paquete?.payload || {});
  const base = {
    tipo,
    titulo,
    version: 1,
    ownerUid: uid,
    createdAt: ahora.toISOString(),
    createdAtServer: serverTimestamp(),
    expiresAt: expira,
    app: "Lumina"
  };

  if (contarBytesTextoLumina(payloadTexto) <= BYTES_MAXIMOS_VALOR_DIRECTO_LUMINA) {
    return [{
      ref: obtenerDocumentoCompartidoLumina(id),
      data: {
        ...base,
        payload: payloadTexto,
        chunked: false,
        chunkCount: 0
      }
    }];
  }

  const fragmentos = dividirTextoEnFragmentosLumina(payloadTexto);
  const operacionesFragmentos = fragmentos.map((fragmento, indice) => ({
    ref: obtenerDocumentoFragmentoCompartidoLumina(id, indice),
    data: {
      ownerUid: uid,
      chunkIndex: indice,
      chunkValue: fragmento,
      createdAt: base.createdAt,
      createdAtServer: serverTimestamp(),
      expiresAt: expira
    }
  }));

  return [
    ...operacionesFragmentos,
    {
      ref: obtenerDocumentoCompartidoLumina(id),
      data: {
        ...base,
        payload: null,
        chunked: true,
        chunkCount: fragmentos.length,
        chunkBytes: BYTES_MAXIMOS_VALOR_DIRECTO_LUMINA
      }
    }
  ];
}

async function crearCompartidoLumina(uid, paquete) {
  exigirCuentaActivaLumina(uid);
  if (!uid) {
    const error = new Error("Hace falta una sesión de Google para crear enlaces compartidos.");
    error.code = "unauthenticated";
    throw error;
  }

  const tipo = String(paquete?.tipo || "").trim();
  if (!["coleccion", "lectio"].includes(tipo)) {
    const error = new Error("Tipo de enlace compartido no reconocido.");
    error.code = "lumina/share-invalid";
    throw error;
  }

  const id = generarIdCompartidoLumina();
  const operaciones = crearOperacionesCompartidoLumina(uid, id, paquete);
  await confirmarOperacionesLumina(operaciones, uid);
  return { id, diasVigencia: DIAS_VIGENCIA_COMPARTIDO_LUMINA };
}

async function cargarPayloadCompartidoLumina(id, data) {
  if (!data?.chunked) {
    return String(data?.payload || "");
  }

  const cantidadFragmentos = Number(data.chunkCount) || 0;
  const snapshot = await getDocs(obtenerColeccionFragmentosCompartidoLumina(id));
  const porIndice = new Map(
    snapshot.docs
      .map(documento => documento.data())
      .filter(item => Number.isInteger(item.chunkIndex) && typeof item.chunkValue === "string")
      .map(item => [item.chunkIndex, item.chunkValue])
  );
  const partes = [];

  for (let indice = 0; indice < cantidadFragmentos; indice++) {
    if (!porIndice.has(indice)) {
      const error = new Error("El enlace compartido todavía no terminó de guardarse.");
      error.code = "lumina/share-chunk-missing";
      throw error;
    }

    partes.push(porIndice.get(indice));
  }

  return partes.join("");
}

async function cargarCompartidoLumina(idRaw) {
  const id = normalizarIdCompartidoLumina(idRaw);
  if (!id) {
    const error = new Error("El enlace compartido no es válido.");
    error.code = "lumina/share-invalid";
    throw error;
  }

  const snapshot = await getDoc(obtenerDocumentoCompartidoLumina(id));
  if (!snapshot.exists()) {
    const error = new Error("No encontramos ese enlace compartido.");
    error.code = "not-found";
    throw error;
  }

  const data = snapshot.data();
  const expira = data.expiresAt?.toDate?.() || (data.expiresAt instanceof Date ? data.expiresAt : null);
  if (expira && expira.getTime() < Date.now()) {
    const error = new Error("El enlace compartido ya venció.");
    error.code = "lumina/share-expired";
    throw error;
  }

  const payloadTexto = await cargarPayloadCompartidoLumina(id, data);
  let payload;

  try {
    payload = JSON.parse(payloadTexto);
  } catch (error) {
    error.code = "lumina/share-invalid";
    throw error;
  }

  return {
    id,
    tipo: String(data.tipo || ""),
    titulo: String(data.titulo || ""),
    createdAt: data.createdAt || "",
    expiresAt: expira ? expira.toISOString() : "",
    payload
  };
}

async function cargarEntradasLumina(uid) {
  exigirCuentaActivaLumina(uid);
  const ruta = obtenerRutaColeccionEstado(uid);

  try {
    console.info("[Lumina Firebase] Leyendo Cloud Firestore", { proyecto: firebaseConfig.projectId, ruta });
    const snapshot = await getDocs(obtenerColeccionEstado(uid));
    exigirCuentaActivaLumina(uid);
    const documentos = snapshot.docs.map(documento => ({ ...documento.data(), id: documento.id }));
    const fragmentosPorClave = new Map();
    const entradas = [];

    documentos.forEach(item => {
      if (esDocumentoFragmentoLumina(item)) {
        agruparFragmentoLumina(fragmentosPorClave, item);
        return;
      }

      if (typeof item.key === "string" && item.key.trim()) {
        entradas.push(item);
      }
    });

    const entradasRearmadas = entradas
      .map(entrada => rearmarEntradaFragmentadaLumina(entrada, fragmentosPorClave))
      .filter(item => typeof item.key === "string" && item.key.trim());

    console.info("[Lumina Firebase] Lectura de Cloud Firestore completada", {
      proyecto: firebaseConfig.projectId,
      ruta,
      documentos: snapshot.size,
      entradas: entradasRearmadas.length,
      fragmentos: documentos.length - entradas.length,
      desdeCache: Boolean(snapshot.metadata?.fromCache)
    });

    Object.defineProperty(entradasRearmadas, "revisionesLumina", {
      value: new Map(documentos.map(item=>[item.id,revisionDocumentoNubeLumina(item)]))
    });
    Object.defineProperty(entradasRearmadas, "idsFragmentosActivosLumina", {
      value: entradas.filter(e=>e.chunked && !e.deleted).flatMap(e=>
        Array.from({length:Math.max(0,Number(e.chunkCount)||0)},(_,i)=>obtenerIdFragmentoLumina(e.key,i)))
    });
    return entradasRearmadas;
  } catch (error) {
    console.error("[Lumina Firebase] Fallo leyendo Cloud Firestore", {
      proyecto: firebaseConfig.projectId,
      ruta,
      codigo: error?.code || "sin-codigo",
      mensaje: error?.message || String(error)
    });
    throw error;
  }
}

async function guardarEntradasLumina(uid, entradas, revisionesEsperadas, clavesVigiladas = []) {
  exigirCuentaActivaLumina(uid);
  if (!uid || !Array.isArray(entradas) || entradas.length === 0) return;

  const ruta = obtenerRutaColeccionEstado(uid);
  const revisionEscritura = typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
    ? crypto.randomUUID() : generarIdCompartidoLumina();
  const operaciones = entradas.flatMap(entrada => {
    const updatedAtLocal = entrada.updatedAtLocal || new Date().toISOString();
    return crearOperacionesEntradaLumina(uid, {...entrada,updatedAtLocal,
      revisionEscritura: updatedAtLocal + "#" + revisionEscritura});
  });
  if (operaciones.length === 0) return;

  try {
    console.info("[Lumina Firebase] Escribiendo Cloud Firestore", {
      proyecto: firebaseConfig.projectId,
      ruta,
      documentos: entradas.filter(entrada => entrada?.key).length,
      escrituras: operaciones.length
    });
    await confirmarTransaccionEstadoLumina(uid, operaciones, revisionesEsperadas, clavesVigiladas);
    console.info("[Lumina Firebase] Escritura de Cloud Firestore completada", { proyecto: firebaseConfig.projectId, ruta });
  } catch (error) {
    console.error("[Lumina Firebase] Fallo escribiendo Cloud Firestore", {
      proyecto: firebaseConfig.projectId,
      ruta,
      codigo: error?.code || "sin-codigo",
      mensaje: error?.message || String(error)
    });
    throw error;
  }
}

const luminaFirebase = {
  app,
  auth,
  db,
  authReady,
  config: {
    projectId: firebaseConfig.projectId,
    authDomain: firebaseConfig.authDomain
  },
  cargarCompartidoLumina,
  cargarEntradasLumina,
  crearCompartidoLumina,
  guardarEntradasLumina,
  persistenceReady,
  observeAuth,
  signInWithGoogle,
  signOutGoogle,
  getEstado: () => ({ ...estadoFirebaseLumina })
};

window.LuminaFirebase = luminaFirebase;
window.dispatchEvent(new CustomEvent("lumina:firebase-ready", { detail: luminaFirebase }));

export { app, auth, db, persistenceReady };
