// Prueba de la copia exacta que se publica, con un navegador real.
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { resolve, sep, extname } from 'node:path';
import { pathToFileURL } from 'node:url';
const { chromium } = await import(pathToFileURL(process.argv[2]).href);
const chrome = process.argv[3];
assert.ok(chrome, 'Chromium/Chrome no encontrado');
const root = process.cwd();
const mime = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css',
    '.json':'application/json', '.woff2':'font/woff2', '.png':'image/png',
    '.gif':'image/gif', '.ico':'image/x-icon', '.wav':'audio/wav' };
const server = createServer(async (req,res) => {
    try {
        const url = new URL(req.url, 'http://localhost');
        if (!url.pathname.startsWith('/Lumina/')) { res.writeHead(404).end(); return; }
        const path = resolve(root, decodeURIComponent(url.pathname.slice('/Lumina/'.length)) || 'index.html');
        if (!path.startsWith(root + sep) || !(await stat(path)).isFile()) {
            res.writeHead(404).end(); return;
        }
        res.writeHead(200, {'Content-Type':mime[extname(path)] || 'application/octet-stream'});
        createReadStream(path).pipe(res);
    } catch (_) { res.writeHead(404).end(); }
});
await new Promise(ok => server.listen(0,'127.0.0.1',ok));
const base = 'http://127.0.0.1:' + server.address().port + '/Lumina/';
let browser;
try {
    browser = await chromium.launch({executablePath:chrome,headless:true,args:['--no-sandbox']});
    const context = await browser.newContext({viewport:{width:393,height:851},isMobile:true,hasTouch:true,deviceScaleFactor:2,reducedMotion:'reduce'});
    // Desactivar la restauración real de Auth en cada navegación de este
    // contexto. El service worker puede manejar solicitudes sin que
    // Playwright las intercepte; las cuentas de esta prueba son ficticias.
    await context.addInitScript(() => {
        try { localStorage.setItem('lumina_nube_sesion_v1','false'); } catch (_) {}
    });
    // Simula una instalación que no depende de Google Fonts ni de Firebase.
    await context.route('**/*', route => route.request().url().startsWith(base) ? route.continue() : route.abort());
    let page = await context.newPage();
    page.setDefaultTimeout(90000);
    const errors = [];
    const watch = p => p.on('pageerror', err => errors.push(err.message));
    watch(page);
    await page.goto(base);
    await page.waitForFunction(() => !!navigator.serviceWorker.controller && typeof obtenerDisponibilidadOfflineLumina === 'function', { }, {timeout:90000});
    await page.evaluate(() => window.luminaInicioPromise);
    assert.ok(await page.locator('#contenedor-libros button').count() > 60);
    // Copia de seguridad selectiva en un perfil de navegador ficticio, sin Auth real.
    const respaldo = await page.evaluate(async()=>{
        const originales = obtenerMapaPersistenciaLuminaActual();
        const clave = CLAVE_NOTAS;
        await escribirPersistencia(clave,JSON.stringify({'test_1_1':[{id:'respaldo-a',texto:'Nota ficticia de respaldo'}]}));
        const copia=obtenerDatosBackupLumina(['notas']);
        const datos=extraerDatosRespaldoLumina(JSON.parse(JSON.stringify(copia)));
        const soloNotas=Object.keys(copia.data).every(k=>k===clave)&&datos.categoriasDisponibles.includes('notas');
        let rechaza=false;try{extraerDatosRespaldoLumina({format:'lumina-backup',data:{claveAjena:'no'}})}catch{rechaza=true}
        await escribirPersistencia(clave,JSON.stringify({'test_1_1':[{id:'respaldo-b',texto:'Nota ficticia local'}]}));
        await fusionarPersistenciaPorCategorias(datos.mapa,['notas']);
        const fusion=leerPersistencia(clave,'{}');
        await reemplazarPersistenciaPorCategorias(datos.mapa,['notas']);
        const reemplazo=leerPersistencia(clave,'{}');
        const ajenas=Object.entries(copia.data).some(([k])=>k!==clave);
        return {soloNotas,rechaza,fusion,reemplazo,ajenas};
    });
    assert.ok(respaldo.soloNotas&&respaldo.rechaza&&!respaldo.ajenas);
    assert.ok(respaldo.fusion.includes('Nota ficticia de respaldo')&&respaldo.fusion.includes('Nota ficticia local'),JSON.stringify(respaldo));
    assert.ok(respaldo.reemplazo.includes('Nota ficticia de respaldo')&&!respaldo.reemplazo.includes('Nota ficticia local'));
    await page.reload();await page.evaluate(()=>window.luminaInicioPromise);
    assert.ok(await page.evaluate(()=>leerPersistencia(CLAVE_NOTAS,'{}').includes('Nota ficticia de respaldo')));
    await page.evaluate(async()=>{await escribirPersistencia(CLAVE_NOTAS,'{}')});
    console.log('Respaldo selectivo: notas, fusión, reemplazo, rechazo y persistencia correctos.');

    const categorias = await page.evaluate(async () => {
        const ref = {id:'ficticio',libro:'Evangelio según San Juan',capitulo:1,desde:1,hasta:2};
        const datos = {
            progreso:[CLAVE_LEIDOS,['test_1_1']],
            favoritos:[CLAVE_FAVORITOS,['test_1_2']],
            pasajes:[CLAVE_PASAJES_GUARDADOS,[ref]],
            colecciones:[CLAVE_COLECCIONES_VERSICULOS,[{id:'c',nombre:'Prueba',versiculos:[]}]],
            lectio:[CLAVE_LECTIO_DIVINA,[{...ref,leer:'ejemplo'}]],
            busquedas:[CLAVE_BUSQUEDAS_RECIENTES,[{termino:'ensayo'}]],
            preferencias:[CLAVE_DARKMODE,'system']
        };
        const originales = obtenerMapaPersistenciaLuminaActual();
        const ids = Object.keys(datos);
        const pruebas = [];
        for (const [id,[key,dato]] of Object.entries(datos)) {
            const value = typeof dato === 'string' ? dato : JSON.stringify(dato);
            await escribirPersistencia(key,value);
            const copia = obtenerDatosBackupLumina([id]);
            if (Object.keys(copia.data).some(k => !obtenerClavesCategoriasRespaldo([id]).includes(k))) throw Error(id);
            const {mapa} = extraerDatosRespaldoLumina(JSON.parse(JSON.stringify(copia)));
            await reemplazarPersistenciaPorCategorias(new Map(),[id]);
            await fusionarPersistenciaPorCategorias(mapa,[id]);
            if (!leerPersistencia(key,'') || leerPersistencia(key,'') === '[]') throw Error('Fusión '+id);
            await reemplazarPersistenciaPorCategorias(mapa,[id]);
            if (leerPersistencia(key,'') !== value) throw Error('Reemplazo '+id);
            pruebas.push(id);
        }
        const copia = obtenerDatosBackupLumina(ids);
        for (const invalido of [{...copia,version:99},{...copia,data:{}},
            {...copia,data:{...copia.data,lumina_token:'privado'}},
            {...copia,data:{...copia.data,[CLAVE_LECTIO_DIVINA]:'[{}]'}}]) {
            let rechazo = false;
            try { extraerDatosRespaldoLumina(invalido); } catch { rechazo = true; }
            if (!rechazo) throw Error('Copia inválida aceptada');
        }
        const originalDB = guardarEntradasPersistenciaLuminaDB;
        const antes = JSON.stringify([...persistenciaLuminaCache]);
        const cola = JSON.stringify([...cambiosPendientesNubeLumina]);
        let fallo = false;
        try {
            guardarEntradasPersistenciaLuminaDB = async () => { throw Error('Sin espacio'); };
            await reemplazarPersistenciaPorCategorias(new Map(),ids);
        } catch { fallo = true; } finally { guardarEntradasPersistenciaLuminaDB = originalDB; }
        if (!fallo || antes !== JSON.stringify([...persistenciaLuminaCache]) ||
            cola !== JSON.stringify([...cambiosPendientesNubeLumina])) throw Error('Importación parcial');
        await reemplazarPersistenciaPorCategorias(originales,ids);
        return pruebas;
    });
    assert.equal(categorias.length,7);
    console.log('Respaldo selectivo y fallo atómico:',categorias);
    await page.evaluate(async () => {
        await abrirLectioDivina();
        const el = document.getElementById('lectio-leer');
        el.value = 'Lectio pendiente';
        el.dispatchEvent(new Event('input'));
        if (!borradorLocalLumina(claveBorradorLectio())) throw Error('No se guardó el borrador');
    });
    await page.reload();
    await page.evaluate(async () => {await window.luminaInicioPromise; await abrirLectioDivina();});
    assert.equal(await page.locator('#lectio-leer').inputValue(),'Lectio pendiente');
    await page.evaluate(() => borradorLocalLumina(claveBorradorLectio(),null));
    await page.reload();
    await page.evaluate(()=>window.luminaInicioPromise);

    const inicial = await page.evaluate(async () => ({
        traducciones: await obtenerEstadoTraduccionesOfflineLumina(),
        app: await obtenerEstadoShellOfflineLumina(),
        fuentes: (await (await caches.open('lumina-fonts-v1')).keys()).length,
        elegida: localStorage.getItem('lumina_descarga_traducciones_offline_v1')
    }));
    assert.equal(inicial.traducciones.evangeliosListos,0,'La descarga completa debe ser voluntaria');
    assert.equal(inicial.elegida,null);
    assert.equal(inicial.fuentes,17);
    assert.equal(inicial.app.disponible,true);
    // El botón de compartir debe conservar contraste en ambos temas.
    const compartir = await page.evaluate(() => {
        const boton = document.getElementById('btn-compartir-enlace-lumina');
        const oscuro = document.body.classList.contains('dark');
        const colores = () => {
            const estilo = getComputedStyle(boton);
            return [estilo.color, estilo.backgroundColor];
        };
        document.body.classList.remove('dark');
        const claro = colores();
        document.body.classList.add('dark');
        const noche = colores();
        document.body.classList.toggle('dark', oscuro);
        return {claro, noche};
    });
    assert.deepEqual(compartir.claro, ['rgb(122, 83, 0)', 'rgb(255, 241, 205)']);
    assert.deepEqual(compartir.noche, ['rgb(245, 214, 138)', 'rgb(73, 55, 20)']);
    const fonts = await page.evaluate(async () => {
        const i = await document.fonts.load('400 16px Inter','Lumina');
        const c = await document.fonts.load('400 20px "Cormorant Garamond"','Evangelio');
        return i.length > 0 && c.length > 0;
    });
    assert.equal(fonts,true,'No se cargaron las tipografías locales');
    assert.equal(await page.evaluate(() => asegurarBibliaCargada({mostrar:false})),true);
    assert.equal(await page.evaluate(() => asegurarComentariosCargados({silencioso:true})),true);
    await page.evaluate(() => abrirComparacionLumina('Evangelio según San Juan',1,1));
    const panel = page.locator('#panel-traducciones-offline');
    await panel.locator('[data-traducciones-instalar]').click();
    await page.waitForFunction(async () => (await obtenerEstadoTraduccionesOfflineLumina()).disponible, {}, {timeout:90000});
    await page.waitForFunction(async () => (await obtenerDisponibilidadOfflineLumina()).listoParaOffline, {}, {timeout:90000});
    await page.waitForFunction(() => document.querySelector('#estado-offline')?.dataset.traduccionesOffline === 'true');
    assert.equal(await page.evaluate(() => localStorage.getItem('lumina_descarga_traducciones_offline_v1')),'true');
    await context.setOffline(true);
    await page.close();
    page = await context.newPage();
    watch(page);
    await page.goto(base);
    await page.waitForFunction(() => typeof abrirComparacionLumina === 'function' && typeof obtenerDisponibilidadOfflineLumina === 'function');
    await page.evaluate(() => window.luminaInicioPromise);
    assert.equal(await page.evaluate(() => navigator.onLine),false);
    assert.ok(await page.locator('#contenedor-libros button').count() > 60);
    assert.equal(await page.evaluate(async () => (await obtenerDisponibilidadOfflineLumina()).listoParaOffline),true);
    assert.equal(await page.evaluate(async () => (await obtenerEstadoTraduccionesOfflineLumina()).disponible),true);
    // Abrir un Evangelio distinto del que se consultó al solicitar la descarga.
    await page.evaluate(() => abrirComparacionLumina('Evangelio según San Lucas',1,1));
    await page.waitForFunction(() => document.querySelectorAll('dialog[open] article p.estudio-prosa').length >= 4, {}, {timeout:90000});
    assert.equal(await page.locator('dialog[open] article p.estudio-prosa').count(),4);
    assert.equal(await page.evaluate(async () => (await document.fonts.load('400 16px Inter','Lumina')).length > 0),true);
    // Borrado masivo: cancelar, confirmar, comprobar persistencia y fusión antigua.
    await page.locator('dialog[open]').evaluate(dialog => dialog.close());
    const libroNotas = 'Evangelio según San Juan';
    await page.evaluate(libro => {
        const clave = obtenerClaveNotaPersonal(libro,1,1);
        const otra = obtenerClaveNotaPersonal(libro,1,2);
        notasPersonales[clave] = Array.from({length:20}, (_,i)=>({id:'prueba-'+i,texto:'Nota '+i,fecha:''}));
        notasPersonales[otra] = [{id:'prueba-otra',texto:'Conservar',fecha:''}];
        window.__copiaNotasPrueba = JSON.stringify(notasPersonales);
        mostrarNotasPersonales(libro,1,1);
    }, libroNotas);
    // Invoke the actual button handler, regardless of the active reading panel.
    await page.locator('#btn-eliminar-todas-notas').evaluate(b => b.click());
    await page.locator('.dialogo-lumina-cancelar').click();
    assert.equal(await page.evaluate(libro => obtenerNotasPersonales(libro,1,1).length,libroNotas),20);
    await page.locator('#btn-eliminar-todas-notas').evaluate(b => b.click());
    await page.locator('.dialogo-lumina-confirmar').click();
    await page.waitForFunction(libro => obtenerNotasPersonales(libro,1,1).length===0,libroNotas);
    const notasVerificadas = await page.evaluate(libro => {
        const fusion = fusionarNotasPersistencia(JSON.stringify(notasPersonales),window.__copiaNotasPrueba);
        return [obtenerNotasPersonales(libro,1,2).length, fusion[obtenerClaveNotaPersonal(libro,1,1)]?.length||0];
    },libroNotas);
    assert.deepEqual(notasVerificadas,[1,0]);
    // La base de datos de una cuenta no se debe usar para otra. Usar Auth
    // simulado y el IndexedDB real del navegador, sin datos de producción.
    page.on('console', message => { if (message.type()==='error'||message.type()==='warning') console.log('Chromium perfiles:', message.text()); });
    await context.setOffline(false);
    const esperarDialogoPerfil = async titulo => {
        try {
            await page.locator('.dialogo-lumina-titulo').filter({hasText:titulo}).waitFor({timeout:15000});
        } catch (error) {
            console.error('Estado del cambio de perfil:', await page.evaluate(()=>({
                titulo:document.querySelector('.dialogo-lumina-titulo')?.textContent,
                modal:document.querySelector('.dialogo-lumina-titulo')?.closest('[role="dialog"]')?.parentElement?.className,
                perfil:perfilLocalLumina, propietario:propietarioPerfilLumina,
                uid:firebaseLumina?.auth?.currentUser?.uid, usuario:usuarioFirebaseLumina?.uid,
                enCurso:uidPerfilNubeEnCurso, cambiando:cambiandoPerfilLumina,
                estado:ultimoEstadoNubeLumina, revision:revisionSesionNubeLumina,
                llamadas:window.__llamadasNubePrueba?.map(x=>x.slice(0,2))
            })));
            throw error;
        }
    };
    await page.evaluate(async () => {
        await escribirPersistencia(CLAVE_NOTAS,JSON.stringify({'test_1_1':[{id:'privada-a',texto:'Solo A'}]}));
        window.__llamadasNubePrueba=[];
        firebaseLumina={auth:{currentUser:{uid:'cuenta-a',email:'a@example.invalid'}},
            cargarEntradasLumina:async uid=>{window.__llamadasNubePrueba.push(['read',uid]);return [];},
            guardarEntradasLumina:async (uid,es)=>{window.__llamadasNubePrueba.push(['write',uid,es]);},
            signOutGoogle:async()=>{firebaseLumina.auth.currentUser=null;await gestionarSesionPerfilLumina(null);}
        };
        window.__sesionA=gestionarSesionPerfilLumina(firebaseLumina.auth.currentUser);
    });
    await esperarDialogoPerfil('Vincular datos locales a Google');
    assert.equal(await page.evaluate(()=>sincronizarLuminaConNube()),false);
    assert.equal(await page.evaluate(()=>window.__llamadasNubePrueba.length),0);
    await page.locator('.dialogo-lumina-confirmar').click();
    const resultadoA=await page.evaluate(()=>window.__sesionA);
    assert.equal(resultadoA?.uid,'cuenta-a', JSON.stringify(await page.evaluate(()=>({
        propietario:propietarioPerfilLumina,perfil:perfilLocalLumina,uid:firebaseLumina?.auth?.currentUser?.uid,
        usuario:usuarioFirebaseLumina?.uid,estado:ultimoEstadoNubeLumina,revision:revisionSesionNubeLumina
    }))));
    await page.waitForFunction(()=>!sincronizacionNubeLuminaEnCurso && puedeSincronizarPerfilLumina('cuenta-a'));
    assert.ok(await page.evaluate(()=>window.__llamadasNubePrueba.some(x=>x[0]==='write'&&x[1]==='cuenta-a')));
    await page.evaluate(()=>{
        firebaseLumina.auth.currentUser={uid:'cuenta-b',email:'b@example.invalid'};
        window.__sesionB=gestionarSesionPerfilLumina(firebaseLumina.auth.currentUser);
    });
    await esperarDialogoPerfil('Abrir un perfil independiente');
    assert.equal(await page.evaluate(()=>sincronizarLuminaConNube()),false);
    assert.equal(await page.evaluate(()=>window.__llamadasNubePrueba.some(x=>x[1]==='cuenta-b')),false);
    await page.locator('.dialogo-lumina-cancelar').click();
    await page.evaluate(()=>window.__sesionB);
    assert.equal(await page.evaluate(()=>leerPersistencia(CLAVE_NOTAS).includes('Solo A')),true);
    // Aceptar el cambio: la navegación fija una base de datos distinta.
    await page.evaluate(()=>{
        firebaseLumina.auth.currentUser={uid:'cuenta-b',email:'b@example.invalid'};
        void gestionarSesionPerfilLumina(firebaseLumina.auth.currentUser);
    });
    await esperarDialogoPerfil('Abrir un perfil independiente');
    await Promise.all([page.waitForEvent('load'),page.locator('.dialogo-lumina-confirmar').click()]);
    await page.evaluate(()=>window.luminaInicioPromise);
    assert.equal(await page.evaluate(()=>perfilLocalLumina),'cuenta:cuenta-b');
    assert.equal(await page.evaluate(()=>leerPersistencia(CLAVE_NOTAS,'{}').includes('Solo A')),false);
    assert.equal(await page.evaluate(async()=>{const db=await abrirBasePersistenciaLumina();return db.name;}),'lumina_persistencia_cuenta_cuenta-b');
    await page.evaluate(async()=>{await escribirPersistencia(CLAVE_NOTAS,JSON.stringify({'test_1_1':[{id:'privada-b',texto:'Solo B'}]}));});
    // Entrar a B y luego volver a A mediante la misma lógica de autenticación.
    await page.evaluate(()=>{
        window.__llamadasNubePrueba=[];
        firebaseLumina={auth:{currentUser:{uid:'cuenta-b',email:'b@example.invalid'}},
            cargarEntradasLumina:async uid=>{window.__llamadasNubePrueba.push(['read',uid]);return [];},
            guardarEntradasLumina:async (uid,es)=>{window.__llamadasNubePrueba.push(['write',uid,es]);},
            signOutGoogle:async()=>{firebaseLumina.auth.currentUser=null;await gestionarSesionPerfilLumina(null);}
        };
        window.__sesionB=gestionarSesionPerfilLumina(firebaseLumina.auth.currentUser);
    });
    await page.evaluate(()=>window.__sesionB);
    await page.waitForFunction(()=>!sincronizacionNubeLuminaEnCurso && puedeSincronizarPerfilLumina('cuenta-b'));
    const cargasB=await page.evaluate(()=>window.__llamadasNubePrueba.filter(x=>x[0]==='write'));
    assert.ok(cargasB.length>0);
    assert.ok(JSON.stringify(cargasB).includes('Solo B'));
    assert.ok(!JSON.stringify(cargasB).includes('Solo A'));
    await page.evaluate(()=>{
        firebaseLumina.auth.currentUser={uid:'cuenta-a',email:'a@example.invalid'};
        void gestionarSesionPerfilLumina(firebaseLumina.auth.currentUser);
    });
    await esperarDialogoPerfil('Abrir un perfil independiente');
    await Promise.all([page.waitForEvent('load'),page.locator('.dialogo-lumina-confirmar').click()]);
    await page.evaluate(()=>window.luminaInicioPromise);
    assert.equal(await page.evaluate(()=>perfilLocalLumina),'legado');
    assert.equal(await page.evaluate(()=>leerPersistencia(CLAVE_NOTAS,'{}').includes('Solo A')),true);
    assert.equal(await page.evaluate(()=>leerPersistencia(CLAVE_NOTAS,'{}').includes('Solo B')),false);
    console.log('Perfiles locales: vinculación exclusiva, bloqueo de B, cambio de base y conservación de A correctos.');
    assert.deepEqual(errors,[],'Errores JavaScript durante la prueba');
    console.log('Navegador: instalación voluntaria, 17 fuentes, Biblia, Tradición, descarga de ocho JSON y reapertura offline con cuatro ediciones: OK.');
} finally {
    await browser?.close();
    await new Promise(ok => server.close(ok));
}
