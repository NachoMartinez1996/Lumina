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
    // Contacto integrado al menú de Lumina, adaptable y con el tema activo.
    assert.equal(await page.locator('footer [data-pwa-contact-open]').count(),0);
    const abrirContacto = page.locator('.panel-lumina-nav [data-pwa-contact-open]');
    assert.equal(await abrirContacto.count(),1);
    const contacto = page.locator('#pwa-contact-dialog');
    await page.evaluate(() => abrirPanelLumina());
    await abrirContacto.click();
    assert.equal(await contacto.isVisible(),true);
    const aspectoContacto = await contacto.evaluate(d => {
        const oscuro = document.body.classList.contains('dark');
        const medir = () => {
            const estilo = getComputedStyle(d);
            const r = d.getBoundingClientRect();
            const cierre = d.querySelector('#pwa-contact-close').getBoundingClientRect();
            return { fondo: estilo.backgroundColor, ajustado: r.width <= innerWidth && r.height <= innerHeight &&
                d.scrollWidth <= d.clientWidth + 1 && cierre.top >= r.top && cierre.bottom <= r.bottom };
        };
        document.body.classList.remove('dark');
        const claro = medir();
        document.body.classList.add('dark');
        const noche = medir();
        document.body.classList.toggle('dark', oscuro);
        return { claro, noche };
    });
    assert.equal(aspectoContacto.claro.fondo,'rgb(252, 250, 247)');
    assert.equal(aspectoContacto.noche.fondo,'rgb(26, 29, 35)');
    assert.ok(aspectoContacto.claro.ajustado && aspectoContacto.noche.ajustado);
    await contacto.locator('#pwa-contact-kind').selectOption('Consulta');
    await contacto.locator('#pwa-contact-message').fill('Mensaje ficticio de prueba');
    const correoContacto = new URL(await contacto.locator('#pwa-contact-mail').getAttribute('href'));
    assert.ok(correoContacto.searchParams.get('body').includes('Motivo: Consulta\n\nMensaje ficticio de prueba'));
    await contacto.locator('#pwa-contact-close').click();
    assert.equal(await contacto.isVisible(),false);
    await page.waitForFunction(() => document.activeElement === document.querySelector('.panel-lumina-nav [data-pwa-contact-open]'));
    await page.evaluate(() => cerrarPanelLumina());
    console.log('Contacto: menú, temas, tamaño, enlace de mensaje y retorno de foco correctos.');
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

    const inicial = await page.evaluate(async () => ({
        traducciones: await obtenerEstadoTraduccionesOfflineLumina(),
        app: await obtenerEstadoShellOfflineLumina(),
        fuentes: (await (await caches.open('lumina-fonts-v1')).keys()).length,
        elegida: localStorage.getItem('lumina_descarga_traducciones_offline_v1')
    }));
    assert.equal(inicial.traducciones.evangeliosListos,0,'La descarga completa debe ser voluntaria');
    assert.equal(inicial.elegida,null);
    assert.equal(inicial.fuentes,17);
    assert.equal(inicial.app.disponible,true, 'Archivos esenciales ausentes en la caché activa: ' + JSON.stringify(inicial.app.faltantes));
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
    // El buscador común distingue citas de conceptos incluso después de reabrir offline.
    const lectorCita = page.locator('dialog.estudio-dialog[open]');
    await page.locator('#btn-buscar-movil').click();
    await page.locator('#busqueda-input-movil').fill('Lc 5,1-13.17');
    await page.locator('#btn-ejecutar-busqueda-movil').click();
    await page.waitForFunction(() => document.querySelectorAll('dialog.estudio-dialog[open] article sup').length === 14);
    assert.deepEqual(await lectorCita.locator('article sup').allTextContents(), [1,2,3,4,5,6,7,8,9,10,11,12,13,17].map(v=>v+' '));
    await lectorCita.evaluate(d => d.close());
    await page.locator('#busqueda-input-movil').fill('Lucas 99,1');
    await page.locator('#busqueda-input-movil').press('Enter');
    await lectorCita.getByText('Ese capítulo no existe', {exact:false}).waitFor();
    await lectorCita.evaluate(d => d.close());
    await page.setViewportSize({width:1366,height:768});
    await page.locator('#busqueda-input').fill('Lucas 5: 1-13');
    await page.locator('#busqueda-input').press('Enter');
    await page.waitForFunction(() => document.querySelectorAll('dialog.estudio-dialog[open] article sup').length===13);
    await lectorCita.evaluate(d=>d.close());
    await page.locator('#busqueda-input').fill('misericordia');
    await page.locator('#btn-ejecutar-busqueda-desktop').click();
    await page.waitForFunction(() => document.getElementById('contador-busqueda').textContent.includes('misericordia') &&
        !document.getElementById('panel-busqueda').classList.contains('translate-x-full'));
    assert.equal(await lectorCita.count(),0);
    await page.locator('#busqueda-panel-input').fill('Jn 3,16');
    await page.locator('#btn-ejecutar-busqueda-panel').click();
    await page.waitForFunction(() => document.querySelectorAll('dialog.estudio-dialog[open] article sup').length===1);
    assert.equal((await lectorCita.locator('article sup').textContent()).trim(),'16');
    await lectorCita.evaluate(d=>d.close());
    assert.equal(await page.locator('#busqueda-panel-input').inputValue(),'misericordia');
    await page.evaluate(()=>{limpiarBusqueda(true);mostrarBuscadorMovil(false);});
    await page.setViewportSize({width:393,height:851});
    console.log('Búsqueda común offline: citas, rangos discontinuos, errores, conceptos y panel de resultados correctos.');

    // Ayuda actualizada y accesos directos a las herramientas desde la guía.
    assert.ok((await page.locator('#modal-bienvenida').textContent()).includes('Lucas 5,1-13.17'));
    assert.ok((await page.locator('#lumina-seccion-sobre').textContent()).includes('Búsqueda de conceptos y citas'));
    assert.ok((await page.locator('#lumina-seccion-sobre').textContent()).includes('calendario romano general'));
    assert.ok((await page.locator('#lumina-seccion-ajustes').textContent()).includes('Buscar actualizaciones'));
    await page.evaluate(() => abrirTutorialLumina());
    const guia = page.locator('#vista-tutorial');
    const estudioAyuda = page.locator('dialog.estudio-dialog[open]');
    for (const [boton, titulo] of [
        ['Abrir biblioteca de autores','Conocé a los Padres de la Iglesia'],
        ['Explorar los paralelos','Evangelios en paralelo'],
        ['Explorar el itinerario','Historia de la salvación'],
        ['Abrir introducciones','Introducciones bíblicas'],
        ['Abrir comparación bíblica','Comparación bíblica'],
        ['Abrir lector de citas','Ir a una cita bíblica']
    ]) {
        await guia.getByRole('button',{name:boton,exact:true}).click();
        await estudioAyuda.getByRole('heading',{name:titulo,exact:true}).waitFor();
        await estudioAyuda.evaluate(d=>d.close());
    }
    await guia.getByRole('button',{name:'Abrir contacto',exact:true}).click();
    assert.equal(await page.locator('#pwa-contact-dialog').isVisible(),true);
    await page.locator('#pwa-contact-close').click();
    await page.evaluate(()=>volverDesdeTutorial());
    console.log('Ayuda: bienvenida, Sobre Lumina, actualizaciones y accesos de la guía comprobados sin conexión.');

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
    // Integración transversal del Santo Rosario, los recursos de la versión
    // activa y una oración real desde la guía, en este contexto ficticio.
    await page.waitForFunction(async()=>{const s=await obtenerDisponibilidadOfflineLumina();return s.rosario.oraciones&&s.rosario.lecturas});
    const manifest=await page.evaluate(async()=>await (await fetch('./manifest.json')).json());
    assert.ok(manifest.description.includes('Santo Rosario'));
    assert.ok(manifest.shortcuts.some(s=>s.url==='./rosario.html'));
    assert.ok((await page.locator('#modal-bienvenida').textContent()).includes('Santo Rosario'));
    assert.ok((await page.locator('#lumina-seccion-sobre').textContent()).includes('Contemplar a Cristo con María'));
    assert.ok((await page.locator('#lumina-seccion-ajustes').textContent()).includes('historial opcional del Santo Rosario'));
    await context.setOffline(true);
    const cacheCheck=await page.evaluate(async()=>{
        const info=await obtenerCachesOfflineActivasLumina();
        const cache=await caches.open(info.shell);
        const url=new URL('./rosario.js?v=6',location.href).href;
        const response=await cache.match(url);
        if(!response)return false;
        await cache.delete(url);
        try{const estado=await obtenerDisponibilidadOfflineLumina();return !estado.appLista && !estado.rosario.oraciones && estado.app.faltantes.includes('./rosario.js?v=6')}
        finally{await cache.put(url,response)}
    });
    assert.equal(cacheCheck,true,'Rosario debe formar parte de la caché esencial comprobada');
    await page.evaluate(()=>abrirTutorialLumina());
    await page.locator('#vista-tutorial').getByRole('button',{name:'Abrir Santo Rosario'}).click();
    await page.waitForURL('**/rosario.html');
    await page.locator('#begin').waitFor();
    assert.equal(await page.evaluate(()=>navigator.onLine),false);
    await page.locator('#group').selectOption('light');
    await page.locator('#fatima').uncheck();
    await page.locator('#prayer-mode').selectOption('together');
    await page.locator('#intention').fill('Intención ficticia del perfil local');
    await page.locator('#save-history').check();
    await page.locator('#begin').click();
    // Cruz, Credo, primer misterio y sus 12 oraciones, luego Caná.
    for(let i=0;i<15;i++) await page.locator('#advance').click();
    await page.locator('.mystery-name').filter({hasText:'Las bodas de Caná'}).waitFor();
    await page.locator('.full-scripture').waitFor();
    const lectura=await page.locator('.full-scripture p').textContent();
    const biblia=JSON.parse(await (await import('node:fs/promises')).readFile('Biblia_Catolica_Completa.json','utf8'));
    const cana=biblia.filter(v=>v.Libro==='EVANGELIO SEGUN SAN JUAN' && +v.Capitulo===2 && +v.Versiculo>=1 && +v.Versiculo<=11).map(v=>v.Versiculo+' '+v.Texto).join(' ');
    assert.equal(lectura,cana,'La lectura no debe mezclar San Juan con sus cartas');
    const paso=await page.locator('#counter').textContent();
    await page.reload();await page.locator('#resume').click();
    assert.equal(await page.locator('#counter').textContent(),paso);
    await page.locator('.personal-intention').filter({hasText:'Intención ficticia del perfil local'}).waitFor();
    const setProfile=async name=>{await page.evaluate(v=>{localStorage.setItem('lumina_perfil_activo_v1',v);window.dispatchEvent(new StorageEvent('storage',{key:'lumina_perfil_activo_v1'}))},name);await page.locator('#setup').waitFor()};
    await setProfile('cuenta:rosario-prueba-a');
    assert.equal(await page.locator('#resume').isVisible(),false);
    assert.equal(await page.locator('#intention').inputValue(),'');
    assert.equal(await page.locator('.personal-intention').count(),0);
    await page.locator('#legacy-copy').click();
    await page.locator('#legacy-cancel').click();
    assert.equal(await page.locator('#resume').isVisible(),false);
    await page.locator('#legacy-copy').click();
    await page.locator('#legacy-confirm').click();
    await page.locator('#resume').click();
    assert.equal(await page.locator('#counter').textContent(),paso);
    await setProfile('cuenta:rosario-prueba-b');
    assert.equal(await page.locator('#resume').isVisible(),false);
    await page.locator('#intention').fill('Intención ficticia de B');
    await page.locator('#begin').click();
    await setProfile('cuenta:rosario-prueba-a');
    await page.locator('#resume').click();
    assert.equal(await page.locator('#counter').textContent(),paso);
    await page.locator('.personal-intention').filter({hasText:'Intención ficticia del perfil local'}).waitFor();
    // Completar A y verificar que B y el modo local no pierdan su oración.
    await page.evaluate(()=>{state.position=buildSteps().length-1;render()});
    await page.locator('#advance').click();
    assert.equal(await page.locator('#complete-count').textContent(),'1');
    // Cancelar desde la pantalla final preserva el contador.
    await page.locator('#clear-history-complete').click();
    await page.locator('#history-cancel').click();
    assert.equal(await page.locator('#complete-count').textContent(),'1');
    await page.locator('#again').click();
    // Existe una oración pendiente y también cinco sesiones registradas en A.
    await page.locator('#intention').fill('Oración pendiente que debe conservarse');
    await page.locator('#begin').click();
    await page.locator('#advance').click();
    await page.locator('#stop').click();
    const pendiente=await page.evaluate(()=>{
        const history=historyFor();
        localStorage.setItem(prayerKey(HISTORY),JSON.stringify(Array.from({length:5},()=>history[0])));
        localStorage.setItem(prayerKey(HISTORY,"cuenta:rosario-prueba-b"),JSON.stringify([history[0],history[0]]));
        showLocalState();
        return localStorage.getItem(prayerKey(STORAGE));
    });
    assert.equal(await page.locator('#historyCount').textContent(),'5');
    await page.locator('#clear-history').click();
    assert.equal(await page.locator('#history-dialog').isVisible(),true);
    await page.locator('#history-cancel').click();
    assert.equal(await page.locator('#historyCount').textContent(),'5');
    await page.locator('#clear-history').click();
    await page.locator('#history-confirm').click();
    assert.equal(await page.locator('#historyCount').textContent(),'0');
    assert.equal(await page.evaluate(()=>localStorage.getItem(prayerKey(STORAGE))),pendiente);
    assert.equal(await page.locator('#resume').isVisible(),true);
    assert.equal(await page.locator('#clear-history').isDisabled(),true);
    await page.reload();
    assert.equal(await page.locator('#historyCount').textContent(),'0');
    assert.equal(await page.locator('#resume').isVisible(),true);
    await setProfile('cuenta:rosario-prueba-b');
    assert.equal(await page.locator('#historyCount').textContent(),'2');
    assert.equal(await page.locator('#resume').isVisible(),true);
    await setProfile('legado');
    assert.equal(await page.locator('#resume').isVisible(),true);
    assert.equal(await page.locator('#historyCount').textContent(),'0');
    console.log('Santo Rosario: guía, manifest, recursos esenciales, Caná exacta, reanudación y separación de perfiles offline aprobados.');
    assert.deepEqual(errors,[],'Errores JavaScript durante la prueba');
    console.log('Navegador: instalación voluntaria, 17 fuentes, Biblia, Tradición, descarga de ocho JSON y reapertura offline con cuatro ediciones: OK.');
} finally {
    await browser?.close();
    await new Promise(ok => server.close(ok));
}
