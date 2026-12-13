// 1. CANON BÍBLICO COMPLETO (Estructura Católica Tradicional)
// =============================================================
const canonBiblico = {
    "Antiguo Testamento": [
        // PENTATEUCO
        { nombre: "Génesis", caps: 50 },
        { nombre: "Éxodo", caps: 40 },
        { nombre: "Levítico", caps: 27 },
        { nombre: "Números", caps: 36 },
        { nombre: "Deuteronomio", caps: 34 },
        
        // HISTÓRICOS
        { nombre: "Josué", caps: 24 },
        { nombre: "Jueces", caps: 21 },
        { nombre: "Rut", caps: 4 },
        { nombre: "Primer Libro de Samuel", caps: 31 },
        { nombre: "Segundo Libro de Samuel", caps: 24 },
        { nombre: "Primer Libro de los Reyes", caps: 22 },
        { nombre: "Segundo Libro de los Reyes", caps: 25 },
        { nombre: "Primer Libro de las Crónicas", caps: 29 },
        { nombre: "Segundo Libro de las Crónicas", caps: 36 },
        { nombre: "Esdras", caps: 10 },
        { nombre: "Nehemías", caps: 13 },
        { nombre: "Tobías", caps: 14 },
        { nombre: "Judit", caps: 16 },
        { nombre: "Ester", caps: 10 },
        { nombre: "Ester (Suplementos Griegos)", caps: [1, 3, 4, 5, 8, 10] },
        { nombre: "Primer Libro de los Macabeos", caps: 16 },
        { nombre: "Segundo Libro de los Macabeos", caps: 15 },
        
        // SAPIENCIALES Y POÉTICOS
        { nombre: "Job", caps: 42 },
        { nombre: "Salmos", caps: 150 },
        { nombre: "Proverbios", caps: 31 },
        { nombre: "Eclesiastés", caps: 12 },
        { nombre: "Cantar de los Cantares", caps: 8 },
        { nombre: "Sabiduría", caps: 19 },
        { nombre: "Eclesiástico", caps: 51 },
        
        // PROFÉTICOS (Mayores y Menores)
        { nombre: "Isaías", caps: 66 },
        { nombre: "Jeremías", caps: 52 },
        { nombre: "Lamentaciones", caps: 5 },
        { nombre: "Baruc", caps: 5 },
        { nombre: "Carta de Jeremías", caps: 1 },
        { nombre: "Ezequiel", caps: 48 },
        { nombre: "Daniel", caps: 12 },
        { nombre: "Daniel (Suplementos Griegos)", caps: [3, 13, 14] },
        { nombre: "Oseas", caps: 14 },
        { nombre: "Joel", caps: 4 },
        { nombre: "Amos", caps: 9 },
        { nombre: "Abdías", caps: 1 },
        { nombre: "Jonás", caps: 4 },
        { nombre: "Miqueas", caps: 7 },
        { nombre: "Nahúm", caps: 3 },
        { nombre: "Habacuc", caps: 3 },
        { nombre: "Sofonías", caps: 3 },
        { nombre: "Ageo", caps: 2 },
        { nombre: "Zacarías", caps: 14 },
        { nombre: "Malaquías", caps: 3 }
    ],
    "Nuevo Testamento": [
        { nombre: "Evangelio según San Mateo", caps: 28 },
        { nombre: "Evangelio según San Marcos", caps: 16 },
        { nombre: "Evangelio según San Lucas", caps: 24 },
        { nombre: "Evangelio según San Juan", caps: 21 },
        { nombre: "Hechos de los Apóstoles", caps: 28 },
        { nombre: "Carta a los Romanos", caps: 16 },
        { nombre: "Primera Carta a los Corintios", caps: 16 },
        { nombre: "Segunda Carta a los Corintios", caps: 13 },
        { nombre: "Carta a los Gálatas", caps: 6 },
        { nombre: "Carta a los Efesios", caps: 6 },
        { nombre: "Carta a los Filipenses", caps: 4 },
        { nombre: "Carta a los Colosenses", caps: 4 },
        { nombre: "Primera Carta a los Tesalonicenses", caps: 5 },
        { nombre: "Segunda Carta a los Tesalonicenses", caps: 3 },
        { nombre: "Primera Carta a Timoteo", caps: 6 },
        { nombre: "Segunda Carta a Timoteo", caps: 4 },
        { nombre: "Carta a Tito", caps: 3 },
        { nombre: "Carta a Filemón", caps: 1 },
        { nombre: "Carta a los Hebreos", caps: 13 },
        { nombre: "Carta de Santiago", caps: 5 },
        { nombre: "Primera Carta de San Pedro", caps: 5 },
        { nombre: "Segunda Carta de San Pedro", caps: 3 },
        { nombre: "Primera Carta de San Juan", caps: 5 },
        { nombre: "Segunda Carta de San Juan", caps: 1 },
        { nombre: "Tercera Carta de San Juan", caps: 1 },
        { nombre: "Carta de San Judas", caps: 1 },
        { nombre: "Apocalipsis", caps: 22 }
    ]
};

const ORDEN_LIBROS_BIBLICOS = (() => {
    const orden = new Map();
    let indice = 0;

    for (const testamento of Object.values(canonBiblico)) {
        for (const libro of testamento) {
            orden.set(libro.nombre, indice++);
        }
    }

    return orden;
})();

function inicializarIndiceV2() {
    const contenedor = document.getElementById('contenedor-libros');
    if (!contenedor) return;

    contenedor.innerHTML = '';
    for (const [testamento, libros] of Object.entries(canonBiblico)) {
        const divTestamento = document.createElement('div');
        divTestamento.className = 'flex flex-col items-center w-full';
        const progresoTestamento = obtenerProgresoTestamento(testamento);
        divTestamento.innerHTML = `
            <h2 class="text-xl font-bold mb-3 text-oro font-sans uppercase tracking-wider border-b border-gray-200 dark:border-gray-700 pb-2 w-full text-center mx-auto">${testamento}</h2>
            <div class="progreso-testamento-vista mb-4 rounded-2xl p-4 w-full" data-progreso-testamento="${sanearIdDom(testamento)}">
            <div class="flex items-center justify-between gap-3 mb-2">
                <span class="text-[11px] uppercase tracking-wider font-sans font-bold text-gray-500 dark:text-gray-400">Progreso del testamento</span>
                <span class="texto-progreso-testamento text-xs font-sans font-bold text-gray-700 dark:text-gray-200 flex items-center gap-2">
                    <span data-progreso-texto-testamento>${progresoTestamento.leidos}/${progresoTestamento.total}</span>
                </span>
            </div>
                <div class="relative w-full pt-6">
                    <div class="w-full h-2 rounded-full overflow-hidden bg-black/10 dark:bg-white/10">
                        <div data-progreso-barra-testamento class="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-300" style="width: ${progresoTestamento.porcentaje}%"></div>
                    </div>
                    <div data-progreso-burbuja-testamento class="progreso-burbuja" style="left: ${limitarPorcentajeBurbuja(progresoTestamento.porcentaje)}%">${progresoTestamento.porcentaje}%</div>
                </div>
            </div>`;

        const gridLibros = document.createElement('div');
        gridLibros.className = 'grid grid-cols-2 gap-2 w-full';

        libros.forEach(libro => {
            const fila = document.createElement('div');
            const libroLeido = estaLibroLeido(libro.nombre);
            fila.className = 'flex items-stretch gap-2';
            fila.innerHTML = `
                <button type="button"
                    class="btn-libro-principal flex-1 flex items-center gap-3 text-left py-2 px-3 rounded text-lg transition-all hover:bg-yellow-50 dark:hover:bg-gray-800 hover:text-oro hover:border-l-4 hover:border-oro bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm ${libroLeido ? 'libro-leido' : ''}"
                    data-libro-principal="${libro.nombre}"
                    title="${libroLeido ? `${libro.nombre} (leído)` : libro.nombre}"
                    aria-label="${libroLeido ? `${libro.nombre}, libro leído` : `${libro.nombre}, libro no leído`}">
                    <span>${libro.nombre}</span>
                </button>
            `;
            fila.querySelector('.btn-libro-principal').onclick = () => abrirCapitulos(libro.nombre, libro.caps);
            gridLibros.appendChild(fila);
        });

        divTestamento.appendChild(gridLibros);
        contenedor.appendChild(divTestamento);
    }

    actualizarBotonesReproduccionListas();
    actualizarBotonesLeidoLibros();
    actualizarProgresoTestamentosVista();
    actualizarProgresoBibliaVista();
}

function abrirCapitulosV2(nombreLibro, cantidadCapitulos) {
    libroActual = nombreLibro;
    const titulo = document.getElementById('titulo-libro-capitulos');
    if (titulo) titulo.innerText = nombreLibro;

    const contenedor = document.getElementById('contenedor-capitulos');
    if (!contenedor) return;

    contenedor.innerHTML = '';
    const introduccionBtn=document.createElement('button');
    introduccionBtn.type='button';
    introduccionBtn.textContent='📖 Introducción al libro';
    introduccionBtn.className='prefacio-btn col-span-full py-3 rounded-xl shadow-sm transition-all font-sans font-bold text-base flex items-center justify-center gap-2';
    introduccionBtn.onclick=()=>{if(typeof window.abrirIntroduccionLumina==='function')window.abrirIntroduccionLumina(nombreLibro);};
    contenedor.appendChild(introduccionBtn);
    const evangelios = ['Evangelio según San Mateo', 'Evangelio según San Marcos', 'Evangelio según San Lucas', 'Evangelio según San Juan'];

    if (evangelios.includes(nombreLibro)) {
        const prefacioBtn = document.createElement('button');
        prefacioBtn.textContent = '📜 Prefacio';
        prefacioBtn.className = 'prefacio-btn col-span-full py-3 rounded-xl shadow-sm transition-all font-sans font-bold text-base flex items-center justify-center gap-2';
        prefacioBtn.onclick = () => abrirPrefacio(nombreLibro);
        contenedor.appendChild(prefacioBtn);
    }

    const libroLeido = estaLibroLeido(nombreLibro);
    const barraLibro = document.createElement('div');
    barraLibro.className = 'col-span-full flex justify-center mb-2';
    barraLibro.innerHTML = `
        <button type="button"
                id="btn-leido-libro-vista"
                class="btn-leido-capitulo-vista inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-700 bg-gray-900 text-gray-200 font-sans font-bold text-sm transition hover:scale-[1.02]"
                onclick="event.stopPropagation(); toggleLeidoLibro('${nombreLibro}'); return false;"
                title="${libroLeido ? 'Marcar como no leído' : 'Marcar como leído'}"
                aria-label="${libroLeido ? 'Marcar como no leído' : 'Marcar como leído'}"
                aria-pressed="${libroLeido ? 'true' : 'false'}">
            <i class="fas ${libroLeido ? 'fa-check-circle' : 'fa-circle'} icono-leido"></i>
            <span class="texto-leido-libro">${libroLeido ? 'LIBRO LEÍDO' : 'LIBRO NO LEÍDO'}</span>
        </button>
    `;
    contenedor.appendChild(barraLibro);

    const progresoLibro = obtenerProgresoLibro(nombreLibro);
    const bloqueProgresoLibro = document.createElement('div');
    bloqueProgresoLibro.id = 'progreso-libro-vista';
    bloqueProgresoLibro.className = 'progreso-libro-capitulos col-span-full mb-5';
    bloqueProgresoLibro.innerHTML = `
        <div class="progreso-libro-shell">
            <div class="progreso-libro-head">
                <div class="progreso-libro-title-wrap">
                    <span class="progreso-libro-icono" aria-hidden="true">
                        <i class="fas fa-book-open"></i>
                    </span>
                    <div class="progreso-libro-copy">
                        <span class="progreso-libro-kicker">Camino del libro</span>
                        <strong class="progreso-libro-title">Progreso de lectura</strong>
                    </div>
                </div>
                <div class="progreso-libro-resumen">
                    <span class="progreso-libro-resumen-label">Capítulos completados</span>
                    <span class="texto-progreso-capitulo progreso-libro-resumen-valor">
                        <span data-progreso-texto-libro>${progresoLibro.leidos}/${progresoLibro.total}</span>
                    </span>
                </div>
            </div>
            <div class="progreso-libro-track-wrap">
                <div class="progreso-libro-track"
                     data-progreso-track-libro
                     role="progressbar"
                     aria-label="Progreso del libro"
                     aria-valuemin="0"
                     aria-valuemax="100"
                     aria-valuenow="${progresoLibro.porcentaje}">
                    <div data-progreso-barra-libro class="progreso-libro-fill ${claseBarraProgresoBiblioteca()}" style="width: ${progresoLibro.porcentaje}%"></div>
                </div>
                <div data-progreso-burbuja-libro class="progreso-burbuja progreso-burbuja-libro" style="left: ${limitarPorcentajeBurbuja(progresoLibro.porcentaje)}%">${progresoLibro.porcentaje}%</div>
            </div>
            <div class="progreso-libro-leyenda" aria-hidden="true">
                <span>Inicio</span>
                <span>Libro completo</span>
            </div>
        </div>
    `;
    contenedor.appendChild(bloqueProgresoLibro);

    const listaCaps = obtenerListaCapitulos(nombreLibro);
    for (const cap of listaCaps) {
        const capituloLeido = estaCapituloLeido(nombreLibro, cap);
        const fila = document.createElement('div');
        fila.className = 'col-span-full flex items-stretch gap-2';
        fila.innerHTML = `
            <button type="button" data-capitulo-principal="${cap}" class="btn-capitulo-principal flex-1 py-3 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md hover:border-oro hover:text-oro transition-all font-sans font-bold text-base flex items-center justify-between px-3 group">
                <span>${cap}</span>
                <span class="text-xs uppercase tracking-widest text-gray-400 dark:text-gray-500 group-hover:text-oro transition-colors">Abrir</span>
            </button>
            <button type="button"
                    class="btn-reproducir-capitulo w-12 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700 text-gray-400 hover:text-oro hover:border-oro transition-all flex items-center justify-center"
                    data-tipo-reproduccion="capitulo"
                    data-libro="${nombreLibro.replace(/"/g, '&quot;')}"
                    data-capitulo="${cap}"
                    title="Escuchar todo el capítulo"
                    aria-label="Escuchar todo el capítulo ${cap}">
                <i class="fas fa-volume-up text-sm"></i>
            </button>
            <button type="button"
                    id="leido_capitulo_${sanearIdDom(nombreLibro)}_${cap}"
                    class="btn-leido-capitulo w-12 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700 text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all flex items-center justify-center ${capituloLeido ? 'activo text-emerald-600 dark:text-emerald-400' : ''}"
                    data-tipo-leido="capitulo"
                    data-libro="${nombreLibro.replace(/"/g, '&quot;')}"
                    data-capitulo="${cap}"
                    onclick="event.stopPropagation(); toggleLeidoCapitulo('${nombreLibro}', ${cap}); return false;"
                    title="${capituloLeido ? 'Marcar como no leído' : 'Marcar como leído'}"
                    aria-label="${capituloLeido ? 'Marcar como no leído' : 'Marcar como leído'} ${cap}"
                    aria-pressed="${capituloLeido ? 'true' : 'false'}">
                <i class="fas ${capituloLeido ? 'fa-check-circle' : 'fa-circle'} icono-leido text-sm"></i>
            </button>
        `;
        fila.querySelector('.btn-capitulo-principal').onclick = () => abrirLectura(cap);
        fila.querySelector('.btn-reproducir-capitulo').onclick = e => {
            e.stopPropagation();
            leerCapituloEspecifico(cap);
        };
        contenedor.appendChild(fila);
    }

    actualizarBotonesReproduccionListas();
    actualizarBotonesLeidoLibros();
    actualizarProgresoLibroVista();
    mostrarVista('vista-capitulos');
}

// --------------------------------------------------------------
// 2. MAPA DE NOMBRES (Diccionario Exacto del Vaticano a Lumina)
// --------------------------------------------------------------
const mapaNombres = {
    "GENESIS": "Génesis",
    "EXODO": "Éxodo",
    "LEVITICO": "Levítico",
    "NUMEROS": "Números",
    "DEUTERONOMIO": "Deuteronomio",
    "JOSUE": "Josué",
    "JUECES": "Jueces",
    "PRIMER LIBRO DE SAMUEL": "Primer Libro de Samuel",
    "SEGUNDO LIBRO DE SAMUEL": "Segundo Libro de Samuel",
    "PRIMER LIBRO DE LOS REYES": "Primer Libro de los Reyes",
    "SEGUNDO LIBRO DE LOS REYES": "Segundo Libro de los Reyes",
    "PRIMER LIBRO DE LAS CRONICAS": "Primer Libro de las Crónicas",
    "SEGUNDO LIBRO DE LAS CRONICAS": "Segundo Libro de las Crónicas",
    "ESDRAS": "Esdras",
    "NEHEMIAS": "Nehemías",
    "TOBIAS": "Tobías",
    "JUDIT": "Judit",
    "ESTER": "Ester",
    "PRIMER LIBRO DE LOS MACABEOS": "Primer Libro de los Macabeos",
    "SEGUNDO LIBRO DE LOS MACABEOS": "Segundo Libro de los Macabeos",
    "JOB": "Job",
    "SALMOS": "Salmos",
    "PROVERBIOS": "Proverbios",
    "RUT": "Rut",
    "ECLESIASTES": "Eclesiastés",
    "CANTAR DE LOS CANTARES": "Cantar de los Cantares",
    "SABIDURIA": "Sabiduría",
    "ECLESIASTICO": "Eclesiástico",
    "ISAIAS": "Isaías",
    "JEREMIAS": "Jeremías",
    "LAMENTACIONES": "Lamentaciones",
    "BARUC": "Baruc",
    "EZEQUIEL": "Ezequiel",
    "DANIEL": "Daniel",
    "OSEAS": "Oseas",
    "JOEL": "Joel",
    "AMOS": "Amos",
    "ABDIAS": "Abdías",
    "JONAS": "Jonás",
    "MIQUEAS": "Miqueas",
    "NAHUM": "Nahúm",
    "HABACUC": "Habacuc",
    "SOFONIAS": "Sofonías",
    "AGEO": "Ageo",
    "ZACARIAS": "Zacarías",
    "MALAQUIAS": "Malaquías",
    "ESTER SUPLEMENTOS GRIEGOS": "Ester (Suplementos Griegos)",
    "DANIEL SUPLEMENTOS GRIEGOS": "Daniel (Suplementos Griegos)",
    "CARTA DE JEREMIAS": "Carta de Jeremías",
    "EVANGELIO SEGUN SAN MATEO": "Evangelio según San Mateo",
    "EVANGELIO SEGUN SAN MARCOS": "Evangelio según San Marcos",
    "EVANGELIO SEGUN SAN LUCAS": "Evangelio según San Lucas",
    "EVANGELIO SEGUN SAN JUAN": "Evangelio según San Juan",
    "HECHOS DE LOS APOSTOLES": "Hechos de los Apóstoles",
    "CARTA A LOS ROMANOS": "Carta a los Romanos",
    "PRIMERA CARTA A LOS CORINTIOS": "Primera Carta a los Corintios",
    "SEGUNDA CARTA A LOS CORINTIOS": "Segunda Carta a los Corintios",
    "CARTA A LOS GALATAS": "Carta a los Gálatas",
    "CARTA A LOS EFESIOS": "Carta a los Efesios",
    "CARTA A LOS FILIPENSES": "Carta a los Filipenses",
    "CARTA A LOS COLOSENSES": "Carta a los Colosenses",
    "PRIMERA CARTA A LOS TESALONICENSES": "Primera Carta a los Tesalonicenses",
    "SEGUNDA CARTA A LOS TESALONICENSES": "Segunda Carta a los Tesalonicenses",
    "PRIMERA CARTA A TIMOTEO": "Primera Carta a Timoteo",
    "SEGUNDA CARTA A TIMOTEO": "Segunda Carta a Timoteo",
    "CARTA A TITO": "Carta a Tito",
    "CARTA A FILEMON": "Carta a Filemón",
    "CARTA A LOS HEBREOS": "Carta a los Hebreos",
    "CARTA DE SANTIAGO": "Carta de Santiago",
    "PRIMERA CARTA DE SAN PEDRO": "Primera Carta de San Pedro",
    "SEGUNDA CARTA DE SAN PEDRO": "Segunda Carta de San Pedro",
    "PRIMERA CARTA DE SAN JUAN": "Primera Carta de San Juan",
    "SEGUNDA CARTA DE SAN JUAN": "Segunda Carta de San Juan",
    "TERCERA CARTA DE SAN JUAN": "Tercera Carta de San Juan",
    "CARTA DE SAN JUDAS": "Carta de San Judas",
    "APOCALIPSIS": "Apocalipsis"
};


const MENSAJES_LIBROS = {
    "Génesis": { mensaje: "¡Vio Dios que era bueno! Has recorrido el origen de toda la creación.", referencia: "Gn 1, 31" },
    "Éxodo": { mensaje: "Has cruzado el desierto. ¡La Libertad te espera en la Tierra Prometida!", referencia: "Ex 14, 30" },
    "Levítico": { mensaje: "Has profundizado en la Ley. 'Sean santos, porque Yo soy Santo'.", referencia: "Lv 19, 2" },
    "Números": { mensaje: "Has atravesado la aridez del desierto confiando en la providencia divina.", referencia: "Nm 14, 14" },
    "Deuteronomio": { mensaje: "Escucha, Israel. Has renovado la Alianza de amor con tu Dios.", referencia: "Dt 6, 4" },
    "Josué": { mensaje: "¡Fuerte y valiente! Has conquistado la tierra de la promesa.", referencia: "Jos 1, 9" },
    "Jueces": { mensaje: "En medio del caos, has visto cómo el Señor siempre suscita libertadores.", referencia: "Jue 2, 16" },
    "Primer Libro de Samuel": { mensaje: "Habla, Señor, que tu siervo escucha. El inicio del reino de Israel.", referencia: "1 S 3, 9" },
    "Segundo Libro de Samuel": { mensaje: "Has contemplado la promesa de un trono eterno para la casa de David.", referencia: "2 S 7, 16" },
    "Primer Libro de los Reyes": { mensaje: "La sabiduría y el Templo. Has visto la gloria y la fragilidad del reino.", referencia: "1 R 8, 20" },
    "Segundo Libro de los Reyes": { mensaje: "Hasta el exilio. Un recordatorio de que solo en Dios hay verdadera seguridad.", referencia: "2 R 17, 39" },
    "Isaías": { mensaje: "El profeta del Emmanuel. Has vislumbrado al Siervo Sufriente que nos salva.", referencia: "Is 7, 14" },
    "Jeremías": { mensaje: "Seducido por el Señor. Has sentido el fuego ardiente de la profecía en tus huesos.", referencia: "Jr 20, 9" },
    "Ezequiel": { mensaje: "¡Infundiré mi espíritu en ustedes! Has visto los huesos secos volver a la vida.", referencia: "Ez 37, 14" },
    "Oseas": { mensaje: "Un amor inquebrantable. Has comprendido la ternura de un Dios esposo.", referencia: "Os 2, 21" },
    "Joel": { mensaje: "¡Derramaré mi Espíritu sobre toda carne! Un llamado vibrante al arrepentimiento.", referencia: "Jl 3, 1" },
    "Amos": { mensaje: "Que fluya el derecho como agua. Un grito por la justicia social y divina.", referencia: "Am 5, 24" },
    "Abdías": { mensaje: "El orgullo derribado y la realeza del Señor restaurada.", referencia: "Ab 1, 21" },
    "Jonás": { mensaje: "La inmensa misericordia de Dios, que abraza incluso a los que consideramos enemigos.", referencia: "Jon 4, 11" },
    "Miqueas": { mensaje: "Has descubierto qué exige el Señor: practicar la justicia y amar la bondad.", referencia: "Mi 6, 8" },
    "Nahúm": { mensaje: "El Señor es un refugio seguro en el día de la angustia.", referencia: "Na 1, 7" },
    "Habacuc": { mensaje: "El justo vivirá por su fidelidad. Has aprendido a esperar en medio de la prueba.", referencia: "Ha 2, 4" },
    "Sofonías": { mensaje: "El Señor se alegrará en ti con cantos de júbilo.", referencia: "So 3, 17" },
    "Ageo": { mensaje: "¡Manos a la obra! Has participado en la reconstrucción de la casa del Señor.", referencia: "Ag 2, 4" },
    "Zacarías": { mensaje: "¡Alégrate, hija de Sión! Tu rey viene a ti, humilde y montado en un asno.", referencia: "Za 9, 9" },
    "Malaquías": { mensaje: "Brillará el sol de justicia. Has preparado el camino para el mensajero.", referencia: "Ml 3, 20" },
    "Salmos": { mensaje: "Tu corazón ha vibrado con todas las cuerdas del arpa de David. ¡Alabado sea el Señor!", referencia: "Sal 150" },
    "Job": { mensaje: "El misterio del sufrimiento iluminado por la majestad incomprensible de Dios.", referencia: "Jb 42, 2" },
    "Proverbios": { mensaje: "El principio de la sabiduría es el temor del Señor. Has acumulado tesoros para el alma.", referencia: "Pr 1, 7" },
    "Rut": { mensaje: "Donde tú vayas, yo iré. Has presenciado la providencia en lo cotidiano y la lealtad perfecta.", referencia: "Rt 1, 16" },
    "Cantar de los Cantares": { mensaje: "Grábame como un sello en tu corazón. El amor humano como reflejo del divino.", referencia: "Cnt 8, 6" },
    "Eclesiastés": { mensaje: "Todo es vanidad, excepto temer a Dios y guardar sus mandamientos.", referencia: "Qo 12, 13" },
    "Lamentaciones": { mensaje: "La misericordia del Señor no termina, se renueva cada mañana.", referencia: "Lm 3, 22-23" },
    "Ester": { mensaje: "Para un momento como este has llegado. Dios actúa providencialmente en la historia.", referencia: "Est 4, 14" },
    "Daniel": { mensaje: "El Dios del cielo levantará un reino que jamás será destruido.", referencia: "Dn 2, 44" },
    "Primer Libro de las Crónicas": { mensaje: "La liturgia y el canto. Has repasado la historia desde la adoración al Señor.", referencia: "1 Cr 16, 23" },
    "Segundo Libro de las Crónicas": { mensaje: "Si mi pueblo se humilla y ora, yo perdonaré su pecado.", referencia: "2 Cr 7, 14" },
    "Esdras": { mensaje: "La reconstrucción de la fe y el regreso a la Palabra después del destierro.", referencia: "Esd 7, 10" },
    "Nehemías": { mensaje: "El gozo del Señor es nuestra fortaleza. Has levantado los muros de la ciudad santa.", referencia: "Ne 8, 10" },
    "Ester (Suplementos Griegos)": { mensaje: "Señor, no tenemos otro socorro fuera de ti. La oración confiadísima de la reina.", referencia: "Est (gr) 14, 3" },
    "Judit": { mensaje: "El Señor ha herido al enemigo por mano de una mujer. Una fe valiente.", referencia: "Jdt 13, 15" },
    "Tobías": { mensaje: "Dios es quien nos guía. Has caminado junto al arcángel Rafael en esta hermosa historia.", referencia: "Tb 12, 18" },
    "Primer Libro de los Macabeos": { mensaje: "Celo por la Ley y el Templo. La resistencia heroica por la fe de los padres.", referencia: "1 Mac 2, 27" },
    "Segundo Libro de los Macabeos": { mensaje: "La esperanza invencible en la resurrección de los muertos y la oración por los difuntos.", referencia: "2 Mac 7, 9" },
    "Sabiduría": { mensaje: "Las almas de los justos están en las manos de Dios. Un puente perfecto entre fe y razón.", referencia: "Sb 3, 1" },
    "Eclesiástico": { mensaje: "Toda sabiduría viene del Señor. Consejos eternos para la vida práctica.", referencia: "Si 1, 1" },
    "Baruc": { mensaje: "Vuelve a la fuente de la Sabiduría. Un llamado luminoso a la conversión y la esperanza.", referencia: "Ba 3, 12" },
    "Carta de Jeremías": { mensaje: "Los ídolos no son nada. Un recordatorio para adorar solo al Dios verdadero.", referencia: "C. Jr 6, 6" },
    "Daniel (Suplementos Griegos)": { mensaje: "¡Obras del Señor, bendigan al Señor! Has cantado en el horno y visto a Dios salvar a la inocente.", referencia: "Dn (gr) 3, 57" },
    "Evangelio según San Mateo": { mensaje: "Has caminado con la Verdad. Ahora, ¡vayan y anuncien la Buena Noticia!", referencia: "Mc 16, 15" },
    "Evangelio según San Marcos": { mensaje: "Has caminado con la Verdad. Ahora, ¡vayan y anuncien la Buena Noticia!", referencia: "Mc 16, 15" },
    "Evangelio según San Lucas": { mensaje: "Has caminado con la Verdad. Ahora, ¡vayan y anuncien la Buena Noticia!", referencia: "Mc 16, 15" },
    "Evangelio según San Juan": { mensaje: "Has caminado con la Verdad. Ahora, ¡vayan y anuncien la Buena Noticia!", referencia: "Mc 16, 15" },
    "Los Cuatro Evangelios": { mensaje: "Has caminado con la Verdad. Ahora, ¡vayan y anuncien la Buena Noticia!", referencia: "Mc 16, 15" },
    "Hechos de los Apóstoles": { mensaje: "Has recibido la fuerza del Espíritu Santo para ser testigo hasta los confines de la tierra.", referencia: "Hch 1, 8" },
    "Carta a los Romanos": { mensaje: "Justificados por la fe y el amor de Dios derramado en nuestros corazones. Una cumbre teológica.", referencia: "Rm 5, 5" },
    "Primera Carta a los Corintios": { mensaje: "El amor nunca pasará. Has comprendido que sin caridad, no somos nada.", referencia: "1 Co 13, 8" },
    "Segunda Carta a los Corintios": { mensaje: "Te basta mi gracia. En la debilidad, se manifiesta la fuerza de Cristo.", referencia: "2 Co 12, 9" },
    "Carta a los Gálatas": { mensaje: "Cristo nos liberó para ser libres. Una defensa apasionada del Evangelio de la gracia.", referencia: "Ga 5, 1" },
    "Carta a los Efesios": { mensaje: "Un solo Señor, una sola fe. Has contemplado el misterio profundo de la Iglesia.", referencia: "Ef 4, 5" },
    "Carta a los Filipenses": { mensaje: "¡Alégrense siempre en el Señor! Has aprendido a tener los mismos sentimientos de Cristo.", referencia: "Flp 4, 4" },
    "Carta a los Colosenses": { mensaje: "Él es la imagen del Dios invisible. En Cristo habitan todos los tesoros de la sabiduría.", referencia: "Col 1, 15" },
    "Primera Carta a los Tesalonicenses": { mensaje: "Vivan siempre alegres y oren sin cesar mientras esperan al Señor.", referencia: "1 Ts 5, 16-17" },
    "Segunda Carta a los Tesalonicenses": { mensaje: "Manténganse firmes y conserven las tradiciones que les hemos enseñado.", referencia: "2 Ts 2, 15" },
    "Primera Carta a Timoteo": { mensaje: "Combate el buen combate de la fe. Instrucciones esenciales para pastorear.", referencia: "1 Tm 6, 12" },
    "Segunda Carta a Timoteo": { mensaje: "He combatido el buen combate, he terminado la carrera, he conservado la fe.", referencia: "2 Tm 4, 7" },
    "Carta a Tito": { mensaje: "La gracia de Dios se ha manifestado para salvarnos. Un llamado a vivir con sobriedad y justicia.", referencia: "Tit 2, 11" },
    "Carta a Filemón": { mensaje: "Ya no como esclavo, sino como un hermano muy querido. El poder transformador del perdón.", referencia: "Flm 1, 16" },
    "Carta a los Hebreos": { mensaje: "Cristo, Sumo Sacerdote eterno. Mantengamos firme la confesión de nuestra esperanza.", referencia: "Hb 4, 14" },
    "Carta de Santiago": { mensaje: "La fe sin obras está muerta. Un impulso para llevar la Palabra a la acción concreta.", referencia: "St 2, 26" },
    "Primera Carta de San Pedro": { mensaje: "Son una raza elegida, un sacerdocio real. Firmes en la fe frente a las pruebas.", referencia: "1 P 2, 9" },
    "Segunda Carta de San Pedro": { mensaje: "Esperamos cielos nuevos y una tierra nueva donde habite la justicia.", referencia: "2 P 3, 13" },
    "Primera Carta de San Juan": { mensaje: "Dios es amor. Quien permanece en el amor, permanece en Dios.", referencia: "1 Jn 4, 16" },
    "Segunda Carta de San Juan": { mensaje: "Que nos amemos unos a otros, caminando según sus mandamientos.", referencia: "2 Jn 1, 6" },
    "Tercera Carta de San Juan": { mensaje: "No hay mayor alegría que saber que mis hijos caminan en la verdad.", referencia: "3 Jn 1, 4" },
    "Carta de San Judas": { mensaje: "Edifíquense sobre los cimientos de su santísima fe, orando en el Espíritu Santo.", referencia: "Jud 1, 20" },
    "Apocalipsis": { mensaje: "¡Marana thá! Has llegado al final de la historia. El Cordero ha vencido.", referencia: "Ap 22, 20" }
};

const EVANGELIOS_CELEBRACION = [
    "Evangelio según San Mateo",
    "Evangelio según San Marcos",
    "Evangelio según San Lucas",
    "Evangelio según San Juan"
];
// --------------------------------------------------------------
// 3. CONTENIDO BÍBLICO (se carga desde JSON)
// --------------------------------------------------------------
let bibleContent = {};
let datosBibliaCargados = false;
let promesaCargaBibliaLumina = null;
let promesaCargaComentariosLumina = null;
let promesaCargaFirebaseLumina = null;
let promesaCargaQrLumina = null;
const NOMBRE_BD_CONTENIDO_LUMINA = 'lumina_contenido';
const VERSION_BD_CONTENIDO_LUMINA = 1;
const STORE_BD_CONTENIDO_LUMINA = 'recursos_normalizados';
const VERSION_CONTENIDO_NORMALIZADO_LUMINA = '2026-12-01.9';
const CLAVE_CONTENIDO_BIBLIA_LUMINA = 'biblia-normalizada';
const CLAVE_CONTENIDO_COMENTARIOS_LUMINA = 'comentarios-normalizados';
let baseContenidoLumina = null;

async function abrirBaseContenidoLumina() {
    if (typeof indexedDB === 'undefined') {
        throw new Error('IndexedDB no está disponible para la caché de contenido');
    }

    if (baseContenidoLumina) {
        return baseContenidoLumina;
    }

    baseContenidoLumina = await new Promise((resolve, reject) => {
        const solicitud = indexedDB.open(NOMBRE_BD_CONTENIDO_LUMINA, VERSION_BD_CONTENIDO_LUMINA);

        solicitud.onupgradeneeded = () => {
            const db = solicitud.result;
            if (!db.objectStoreNames.contains(STORE_BD_CONTENIDO_LUMINA)) {
                db.createObjectStore(STORE_BD_CONTENIDO_LUMINA, { keyPath: 'key' });
            }
        };

        solicitud.onsuccess = () => resolve(solicitud.result);
        solicitud.onerror = () => reject(solicitud.error || new Error('No se pudo abrir la caché de contenido'));
    });

    return baseContenidoLumina;
}

async function leerContenidoNormalizadoLumina(key) {
    try {
        const db = await abrirBaseContenidoLumina();

        const registro = await new Promise((resolve, reject) => {
            const transaccion = db.transaction(STORE_BD_CONTENIDO_LUMINA, 'readonly');
            const store = transaccion.objectStore(STORE_BD_CONTENIDO_LUMINA);
            const solicitud = store.get(key);

            solicitud.onsuccess = () => resolve(solicitud.result || null);
            solicitud.onerror = () => reject(solicitud.error || new Error('No se pudo leer la caché de contenido'));
            transaccion.onerror = () => reject(transaccion.error || solicitud.error || new Error('Falló la lectura de contenido normalizado'));
            transaccion.onabort = () => reject(transaccion.error || new Error('Se canceló la lectura de contenido normalizado'));
        });

        if (!registro) return null;

        if (registro.version !== VERSION_CONTENIDO_NORMALIZADO_LUMINA) {
            eliminarContenidoNormalizadoLumina(key);
            return null;
        }

        return registro.value || null;
    } catch (error) {
        console.warn('Lumina no pudo leer la caché de contenido normalizado:', error);
        return null;
    }
}

async function guardarContenidoNormalizadoLumina(key, value) {
    try {
        const db = await abrirBaseContenidoLumina();

        await new Promise((resolve, reject) => {
            const transaccion = db.transaction(STORE_BD_CONTENIDO_LUMINA, 'readwrite');
            const store = transaccion.objectStore(STORE_BD_CONTENIDO_LUMINA);

            store.put({
                key,
                value,
                version: VERSION_CONTENIDO_NORMALIZADO_LUMINA,
                updatedAt: new Date().toISOString()
            });

            transaccion.oncomplete = () => resolve(true);
            transaccion.onerror = () => reject(transaccion.error || new Error('No se pudo guardar la caché de contenido'));
            transaccion.onabort = () => reject(transaccion.error || new Error('Se canceló la escritura de contenido normalizado'));
        });
    } catch (error) {
        console.warn('Lumina no pudo guardar la caché de contenido normalizado:', error);
    }
}

async function eliminarContenidoNormalizadoLumina(key) {
    try {
        const db = await abrirBaseContenidoLumina();

        await new Promise((resolve, reject) => {
            const transaccion = db.transaction(STORE_BD_CONTENIDO_LUMINA, 'readwrite');
            const store = transaccion.objectStore(STORE_BD_CONTENIDO_LUMINA);
            store.delete(key);

            transaccion.oncomplete = () => resolve(true);
            transaccion.onerror = () => reject(transaccion.error || new Error('No se pudo eliminar contenido normalizado'));
            transaccion.onabort = () => reject(transaccion.error || new Error('Se canceló la eliminación de contenido normalizado'));
        });
    } catch (error) {
        console.warn('Lumina no pudo eliminar contenido normalizado vencido:', error);
    }
}

async function eliminarCacheContenidoLumina() {
    baseContenidoLumina?.close();
    baseContenidoLumina = null;

    if (typeof indexedDB === 'undefined') return;

    await new Promise(resolve => {
        const solicitud = indexedDB.deleteDatabase(NOMBRE_BD_CONTENIDO_LUMINA);
        solicitud.onsuccess = () => resolve(true);
        solicitud.onerror = () => resolve(false);
        solicitud.onblocked = () => resolve(false);
    });
}

function normalizarBibliaDesdeJson(data) {
    const contenido = {};

    data.forEach(item => {
        // PLANCHADO DE TILDES: Eliminamos acentos y pasamos a mayúsculas para igualar al diccionario
        let libroCrudo = item.Libro.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().trim();

        // Mapeamos el nombre limpio al nombre canónico
        let libroNorm = mapaNombres[libroCrudo] || item.Libro;
        let capitulo = parseInt(item.Capitulo);
        let versiculo = parseFloat(item.Versiculo);
        let texto = item.Texto;

        if (!contenido[libroNorm]) contenido[libroNorm] = {};
        if (!contenido[libroNorm][capitulo]) contenido[libroNorm][capitulo] = {};
        contenido[libroNorm][capitulo][versiculo] = texto;
    });

    return contenido;
}

function esBibliaNormalizadaValida(contenido) {
    return !!contenido && typeof contenido === 'object' && Object.keys(contenido).length > 0;
}

function aplicarBibliaNormalizada(contenido, { refrescarVista = false } = {}) {
    bibleContent = contenido;
    datosBibliaCargados = true;
    inicializarIndice();
    construirIndiceConcordancia();
    construirIndiceBusqueda();

    if (refrescarVista && libroActual) {
        if (capituloActual) abrirLectura(capituloActual);
        else abrirCapitulos(libroActual, obtenerCantidadCapitulos(libroActual));
    }
}

async function cargarBibliaJSON() {
    try {
        bibleContent = {};
        datosBibliaCargados = false;
        const contenidoCacheado = await leerContenidoNormalizadoLumina(CLAVE_CONTENIDO_BIBLIA_LUMINA);
        if (esBibliaNormalizadaValida(contenidoCacheado)) {
            aplicarBibliaNormalizada(contenidoCacheado);
            return true;
        }

        const response = await fetch("Biblia_Catolica_Completa.json");
        if (!response.ok) throw new Error("Error HTTP " + response.status);
        const data = await response.json();
        const contenidoNormalizado = normalizarBibliaDesdeJson(data);

        aplicarBibliaNormalizada(contenidoNormalizado);
        guardarContenidoNormalizadoLumina(CLAVE_CONTENIDO_BIBLIA_LUMINA, contenidoNormalizado);
        return true;
    } catch (err) {
        console.error("Error cargando Biblia JSON:", err);
        if (typeof iniciarBibliaMock === 'function') iniciarBibliaMock();
        return false;
    }
}

function mostrarEstadoCargaBiblia(mensaje = 'Cargando la Palabra...') {
    const contenedor = document.getElementById('contenedor-versiculos');
    if (contenedor) {
        contenedor.innerHTML = `<div class="loading"><i class="fas fa-spinner fa-spin mr-2" aria-hidden="true"></i> ${escapeHtml(mensaje)}</div>`;
    }
}

async function asegurarBibliaCargada({ mostrar = true, mensaje = 'Cargando la Palabra...' } = {}) {
    if (datosBibliaCargados) return true;

    if (mostrar) {
        mostrarEstadoCargaBiblia(mensaje);
        mostrarVista('vista-lectura');
    }

    if (!promesaCargaBibliaLumina) {
        promesaCargaBibliaLumina = cargarBibliaJSON()
            .finally(() => {
                promesaCargaBibliaLumina = null;
            });
    }

    return promesaCargaBibliaLumina;
}

function obtenerCantidadCapitulos(libro) {
    for (let test of Object.values(canonBiblico)) {
        let encontrado = test.find(l => l.nombre === libro);
        if (encontrado) {
            if (Array.isArray(encontrado.caps)) return encontrado.caps.length;
            return encontrado.caps;
        }
    }
    return 1;
}

function obtenerListaCapitulos(libro) {
    for (let test of Object.values(canonBiblico)) {
        let encontrado = test.find(l => l.nombre === libro);
        if (encontrado) {
            if (Array.isArray(encontrado.caps)) return encontrado.caps;
            let caps = [];
            for (let i = 1; i <= encontrado.caps; i++) caps.push(i);
            return caps;
        }
    }
    return [1];
}

// --------------------------------------------------------------
// 4. CONCORDANCIA
// --------------------------------------------------------------
let indiceConcordancia = {};
let palabrasImportantes = new Set([
    // Divinidad y Naturaleza de Dios
    "Dios", "señor", "Jesús", "cristo", "espíritu", "espiritu", "padre", "hijo", "paráclito", "paraclito", "mesías", "mesias", "trinidad", "creador", "todopoderoso",

    // Conceptos Teológicos y Sacramentales
    "amor", "fe", "gracia", "salvación", "salvacion", "pecado", "justicia", "misericordia", "vida", "muerte", "resurrección", "resurreccion", "redención", "redencion", "santidad", "gloria", "paz", "sabiduría", "sabiduria", "verdad", "luz", "oscuridad", "misterio", "providencia",

    // Historia de la Salvación y Alianza
    "reino", "palabra", "alianza", "promesa", "ley", "mandamiento", "evangelio", "testimonio", "cruz", "sangre", "cuerpo", "sacrificio", "pascua", "pentecostés", "pentecostes", "Éxodo", "exodo", "exilio",

    // Figuras y Vocaciones
    "hombre", "mujer", "ángel", "angel", "profeta", "apóstol", "apostol", "discípulo", "discipulo", "sacerdote", "rey", "virgen", "maría", "maria", "pedro", "pablo", "juan", "david", "abraham", "moisés", "moises", "israel",

    // Prácticas y Vida de la Iglesia
    "oración", "oracion", "perdón", "perdon", "iglesia", "bautismo", "eucaristía", "eucaristia", "caridad", "esperanza", "ayuno", "limosna", "tentación", "tentacion", "obediencia", "humildad", "compasión", "compasion", "temor", "paciencia", "pureza", "fidelidad",

    // Lugares Bíblicos Clave
    "cielo", "tierra", "sinaí", "sinai", "jerusalén", "jerusalem", "sión", "sion", "templo", "tabernáculo", "tabernaculo", "arca", "desierto", "pueblo", "horeb"
]);
let concordanciaActiva = false;
let llegadaBusquedaPendiente = null;

// FUNCIÓN DE NORMALIZACIÓN (elimina acentos y convierte a minúsculas)
function normalizarTexto(texto) {
    return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function crearRegexPalabras() {
    return /[\p{L}\p{M}']+/gu;
}

function extraerPalabras(texto) {
    return texto.match(crearRegexPalabras()) || [];
}

// Normalizamos las palabras importantes para que coincidan con el Índice normalizado
palabrasImportantes = new Set(Array.from(palabrasImportantes).map(normalizarTexto));

function construirIndiceConcordancia() {
    indiceConcordancia = {};
    const palabrasNormalizadas = Array.from(palabrasImportantes);
    console.log("Palabras en el set (primeras 10 normalizadas):", palabrasNormalizadas.slice(0, 10));

    for (let libro in bibleContent) {
        for (let cap in bibleContent[libro]) {
            for (let ver in bibleContent[libro][cap]) {
                let texto = bibleContent[libro][cap][ver];
                let textoNormalizado = normalizarTexto(texto);
                let palabras = extraerPalabras(textoNormalizado);
                let palabrasUnicas = new Set(palabras);
                for (let palabra of palabrasUnicas) {
                    if (palabrasImportantes.has(palabra)) {
                        if (!indiceConcordancia[palabra]) indiceConcordancia[palabra] = [];
                        indiceConcordancia[palabra].push({
                            libro, capitulo: parseInt(cap), versiculo: parseFloat(ver),
                            texto: texto
                        });
                    }
                }
            }
        }
    }

    // Debug: mostrar qué palabras fueron encontradas
    console.log("Palabras concordancia encontradas:", Object.keys(indiceConcordancia).sort());

    for (let palabra in indiceConcordancia) {
        indiceConcordancia[palabra].sort((a, b) => {
            if (a.libro !== b.libro) return a.libro.localeCompare(b.libro);
            if (a.capitulo !== b.capitulo) return a.capitulo - b.capitulo;
            return a.versiculo - b.versiculo;
        });
    }
}

const PALABRAS_VACIAS_AFINIDAD_BIBLICA = new Set([
    'ante', 'aquel', 'aquella', 'aquellos', 'aquellas', 'cada', 'como', 'con', 'contra', 'cual', 'cuando',
    'dado', 'dar', 'debe', 'del', 'desde', 'donde', 'dos', 'ella', 'ellas', 'ello', 'ellos', 'entre',
    'era', 'eran', 'eres', 'esta', 'estaba', 'estaban', 'estado', 'estan', 'estar', 'estas', 'este',
    'esto', 'estos', 'fue', 'fueron', 'habia', 'hace', 'hacer', 'hacia', 'han', 'hasta', 'hay',
    'haya', 'hizo', 'hombre', 'los', 'mas', 'mis', 'muy', 'nada', 'nos', 'para', 'pero', 'por',
    'porque', 'pues', 'que', 'quien', 'sean', 'segun', 'sera', 'seran', 'sido', 'sin', 'sobre',
    'son', 'sus', 'tambien', 'tan', 'todo', 'todos', 'tras', 'una', 'unas', 'uno', 'unos', 'vosotros',
    'vuestro', 'vuestra', 'vuestros', 'vuestras'
]);

const TEMAS_REFERENCIAS_BIBLICAS = [
    {
        id: 'luz',
        etiqueta: 'símbolo bíblico',
        terminos: ['luz', 'tinieblas', 'ilumina', 'iluminar', 'lámpara', 'lampara', 'brilla', 'resplandor'],
        referencias: [
            ['Génesis', 1, 3],
            ['Salmos', 119, 105],
            ['Isaías', 9, 1],
            ['Evangelio según San Juan', 1, 4],
            ['Evangelio según San Juan', 8, 12],
            ['Apocalipsis', 21, 23]
        ]
    },
    {
        id: 'palabra',
        etiqueta: 'hilo de la Palabra',
        terminos: ['palabra', 'verbo', 'voz', 'escuchar', 'oir', 'oír', 'enseñanza', 'mandato'],
        referencias: [
            ['Deuteronomio', 8, 3],
            ['Salmos', 119, 105],
            ['Isaías', 55, 11],
            ['Evangelio según San Juan', 1, 1],
            ['Carta a los Hebreos', 4, 12],
            ['Segunda Carta a Timoteo', 3, 16]
        ]
    },
    {
        id: 'descanso_sagrado',
        etiqueta: 'descanso sagrado',
        terminos: ['ningún trabajo', 'ningun trabajo', 'descanso', 'reposo', 'sábado', 'sabado'],
        referencias: [
            ['Génesis', 2, 2],
            ['Éxodo', 20, 8],
            ['Éxodo', 31, 15],
            ['Levítico', 23, 3],
            ['Deuteronomio', 5, 12],
            ['Carta a los Hebreos', 4, 9]
        ]
    },
    {
        id: 'pan',
        etiqueta: 'figura eucarística',
        terminos: ['pan', 'mana', 'maná', 'alimento', 'hambre', 'comer', 'eucaristia', 'eucaristía', 'cuerpo'],
        referencias: [
            ['Éxodo', 16, 4],
            ['Deuteronomio', 8, 3],
            ['Evangelio según San Juan', 6, 35],
            ['Evangelio según San Juan', 6, 51],
            ['Evangelio según San Lucas', 22, 19],
            ['Primera Carta a los Corintios', 10, 16]
        ]
    },
    {
        id: 'agua',
        etiqueta: 'símbolo bíblico',
        terminos: ['agua', 'aguas', 'sed', 'beber', 'fuente', 'rio', 'río', 'bautismo', 'manantial'],
        referencias: [
            ['Éxodo', 17, 6],
            ['Isaías', 55, 1],
            ['Ezequiel', 47, 1],
            ['Evangelio según San Juan', 4, 14],
            ['Evangelio según San Juan', 7, 37],
            ['Apocalipsis', 22, 1]
        ]
    },
    {
        id: 'pastor',
        etiqueta: 'motivo bíblico',
        terminos: ['pastor', 'oveja', 'ovejas', 'rebaño', 'rebano', 'apacentar', 'guiar'],
        referencias: [
            ['Salmos', 23, 1],
            ['Isaías', 40, 11],
            ['Ezequiel', 34, 11],
            ['Evangelio según San Juan', 10, 11],
            ['Evangelio según San Juan', 21, 17],
            ['Primera Carta de San Pedro', 5, 4]
        ]
    },
    {
        id: 'alianza',
        etiqueta: 'historia de la alianza',
        terminos: ['alianza', 'pacto', 'promesa', 'sangre', 'testamento', 'juramento'],
        referencias: [
            ['Génesis', 9, 9],
            ['Éxodo', 24, 8],
            ['Jeremías', 31, 31],
            ['Evangelio según San Lucas', 22, 20],
            ['Carta a los Hebreos', 9, 15]
        ]
    },
    {
        id: 'cordero',
        etiqueta: 'figura pascual',
        terminos: ['cordero', 'pascua', 'sacrificio', 'victima', 'víctima', 'ofrenda', 'sangre'],
        referencias: [
            ['Éxodo', 12, 5],
            ['Isaías', 53, 7],
            ['Evangelio según San Juan', 1, 29],
            ['Primera Carta a los Corintios', 5, 7],
            ['Apocalipsis', 5, 6]
        ]
    },
    {
        id: 'templo',
        etiqueta: 'motivo bíblico',
        terminos: ['templo', 'morada', 'casa', 'santuario', 'habitar', 'tabernaculo', 'tabernáculo'],
        referencias: [
            ['Primer Libro de los Reyes', 8, 27],
            ['Ezequiel', 47, 1],
            ['Evangelio según San Juan', 2, 19],
            ['Primera Carta a los Corintios', 3, 16],
            ['Apocalipsis', 21, 22]
        ]
    },
    {
        id: 'desierto',
        etiqueta: 'camino de prueba',
        terminos: ['desierto', 'prueba', 'tentacion', 'tentación', 'hambre', 'camino', 'peregrino'],
        referencias: [
            ['Éxodo', 16, 4],
            ['Deuteronomio', 8, 2],
            ['Evangelio según San Mateo', 4, 1],
            ['Evangelio según San Marcos', 1, 12],
            ['Apocalipsis', 12, 6]
        ]
    },
    {
        id: 'reino',
        etiqueta: 'tema del Reino',
        terminos: ['reino', 'rey', 'reinar', 'trono', 'dominio', 'señorío', 'senorio'],
        referencias: [
            ['Daniel', 7, 14],
            ['Evangelio según San Mateo', 5, 3],
            ['Evangelio según San Mateo', 6, 33],
            ['Evangelio según San Lucas', 17, 21],
            ['Apocalipsis', 11, 15]
        ]
    },
    {
        id: 'espiritu',
        etiqueta: 'hilo del Espíritu',
        terminos: ['espiritu', 'espíritu', 'soplo', 'paraclito', 'paráclito', 'consuelo', 'don'],
        referencias: [
            ['Génesis', 1, 2],
            ['Ezequiel', 36, 26],
            ['Evangelio según San Juan', 14, 26],
            ['Hechos de los Apóstoles', 2, 4],
            ['Carta a los Romanos', 8, 14],
            ['Primera Carta a los Corintios', 12, 4]
        ]
    },
    {
        id: 'misericordia',
        etiqueta: 'mismo tema',
        terminos: ['misericordia', 'perdon', 'perdón', 'compasion', 'compasión', 'piedad', 'pecador', 'pecado'],
        referencias: [
            ['Salmos', 51, 3],
            ['Oseas', 6, 6],
            ['Evangelio según San Lucas', 15, 20],
            ['Carta a los Efesios', 2, 4],
            ['Primera Carta de San Juan', 1, 9]
        ]
    },
    {
        id: 'sabiduria',
        etiqueta: 'hilo sapiencial',
        terminos: ['sabiduria', 'sabiduría', 'prudencia', 'consejo', 'inteligencia', 'conocimiento'],
        referencias: [
            ['Proverbios', 8, 22],
            ['Sabiduría', 7, 26],
            ['Eclesiástico', 24, 1],
            ['Primera Carta a los Corintios', 1, 24],
            ['Carta de Santiago', 1, 5]
        ]
    },
    {
        id: 'vid',
        etiqueta: 'imagen de la viña',
        terminos: ['vid', 'viña', 'vina', 'sarmiento', 'fruto', 'frutos', 'vendimia'],
        referencias: [
            ['Isaías', 5, 1],
            ['Salmos', 80, 9],
            ['Evangelio según San Mateo', 21, 33],
            ['Evangelio según San Juan', 15, 1],
            ['Evangelio según San Juan', 15, 5]
        ]
    },
    {
        id: 'camino',
        etiqueta: 'motivo bíblico',
        terminos: ['camino', 'sendero', 'verdad', 'vida', 'seguir', 'andar', 'puerta'],
        referencias: [
            ['Éxodo', 13, 21],
            ['Salmos', 25, 4],
            ['Isaías', 40, 3],
            ['Evangelio según San Juan', 10, 9],
            ['Evangelio según San Juan', 14, 6]
        ]
    },
    {
        id: 'semilla',
        etiqueta: 'imagen de fecundidad',
        terminos: ['semilla', 'sembrar', 'siembra', 'fruto', 'grano', 'tierra', 'cosecha'],
        referencias: [
            ['Génesis', 1, 11],
            ['Isaías', 55, 10],
            ['Evangelio según San Mateo', 13, 3],
            ['Evangelio según San Mateo', 13, 23],
            ['Evangelio según San Juan', 12, 24],
            ['Carta a los Gálatas', 5, 22]
        ]
    },
    {
        id: 'resurreccion',
        etiqueta: 'misterio pascual',
        terminos: ['resurreccion', 'resurrección', 'resucitar', 'vida', 'muerte', 'sepulcro', 'levantar'],
        referencias: [
            ['Job', 19, 25],
            ['Ezequiel', 37, 5],
            ['Evangelio según San Juan', 11, 25],
            ['Carta a los Romanos', 6, 4],
            ['Primera Carta a los Corintios', 15, 20]
        ]
    },
    {
        id: 'corazon',
        etiqueta: 'vida interior',
        terminos: ['corazon', 'corazón', 'alma', 'interior', 'pureza', 'convertir', 'nuevo'],
        referencias: [
            ['Deuteronomio', 6, 5],
            ['Salmos', 51, 12],
            ['Ezequiel', 36, 26],
            ['Evangelio según San Mateo', 5, 8],
            ['Evangelio según San Lucas', 24, 32]
        ]
    },
    {
        id: 'pobres',
        etiqueta: 'justicia y pobres',
        terminos: ['pobre', 'pobres', 'justicia', 'hambre', 'oprimido', 'humilde', 'pequeño', 'pequeno'],
        referencias: [
            ['Isaías', 61, 1],
            ['Miqueas', 6, 8],
            ['Evangelio según San Mateo', 5, 3],
            ['Evangelio según San Mateo', 5, 6],
            ['Evangelio según San Lucas', 4, 18],
            ['Carta de Santiago', 2, 5]
        ]
    }
];

function obtenerClaveReferenciaRelacionada(libro, capitulo, versiculo) {
    return `${libro}_${Number(capitulo)}_${Number(versiculo)}`;
}

function obtenerTextoReferenciaBiblica(libro, capitulo, versiculo) {
    return String(bibleContent?.[libro]?.[capitulo]?.[versiculo] || '').trim();
}

function referenciaBiblicaDisponible(libro, capitulo, versiculo) {
    return ORDEN_LIBROS_BIBLICOS.has(libro)
        && Number.isFinite(Number(capitulo))
        && Number(capitulo) > 0
        && esVersiculoLeible(Number(versiculo))
        && !!obtenerTextoReferenciaBiblica(libro, capitulo, versiculo);
}

function obtenerTokensAfinidadBiblica(texto, limite = 14) {
    const tokens = extraerPalabras(normalizarTexto(String(texto || '')))
        .map(token => token.trim())
        .filter(token => token.length >= 4 && !PALABRAS_VACIAS_AFINIDAD_BIBLICA.has(token));

    const unicos = [...new Set(tokens)];
    return unicos
        .sort((a, b) => {
            const prioridadA = palabrasImportantes.has(a) ? 1 : 0;
            const prioridadB = palabrasImportantes.has(b) ? 1 : 0;
            return prioridadB - prioridadA || b.length - a.length || a.localeCompare(b, 'es');
        })
        .slice(0, limite);
}

function temaContieneReferencia(tema, libro, capitulo, versiculo) {
    const clave = obtenerClaveReferenciaRelacionada(libro, capitulo, versiculo);
    return tema.referencias.some(ref => obtenerClaveReferenciaRelacionada(ref[0], ref[1], ref[2]) === clave);
}

function terminoTemaCoincideConTexto(termino, tokensTexto, secuenciaTexto) {
    const palabrasTermino = extraerPalabras(normalizarTexto(String(termino || '')))
        .map(palabra => palabra.trim())
        .filter(Boolean);

    if (palabrasTermino.length === 0) return false;
    if (palabrasTermino.length === 1) return tokensTexto.has(palabrasTermino[0]);

    return ` ${secuenciaTexto} `.includes(` ${palabrasTermino.join(' ')} `);
}

function obtenerTemasRelacionadosVersiculo(libro, capitulo, versiculo, textoVersiculo) {
    const textoNormalizado = normalizarTexto(String(textoVersiculo || ''));
    const palabrasTexto = extraerPalabras(textoNormalizado);
    const tokens = new Set(palabrasTexto);
    const secuenciaTexto = palabrasTexto.join(' ');

    return TEMAS_REFERENCIAS_BIBLICAS
        .map(tema => {
            const terminos = [...new Set(tema.terminos.map(termino => normalizarTexto(String(termino))))];
            const coincidencias = terminos.filter(termino => terminoTemaCoincideConTexto(termino, tokens, secuenciaTexto));
            const referenciaTema = temaContieneReferencia(tema, libro, capitulo, versiculo);
            return {
                ...tema,
                coincidencias,
                referenciaTema
            };
        })
        .filter(tema => tema.coincidencias.length > 0 || tema.referenciaTema)
        .sort((a, b) => b.coincidencias.length - a.coincidencias.length || a.id.localeCompare(b.id, 'es'));
}

function registrarReferenciaRelacionada(mapa, referencia, contexto) {
    const [libro, capitulo, versiculo] = referencia;
    const { libroOrigen, capituloOrigen, versiculoOrigen, puntaje = 0, motivo = 'referencia relacionada' } = contexto;
    const clave = obtenerClaveReferenciaRelacionada(libro, capitulo, versiculo);
    const claveOrigen = obtenerClaveReferenciaRelacionada(libroOrigen, capituloOrigen, versiculoOrigen);
    if (clave === claveOrigen || !referenciaBiblicaDisponible(libro, capitulo, versiculo)) return;

    const existente = mapa.get(clave);
    const texto = obtenerTextoReferenciaBiblica(libro, capitulo, versiculo);
    const testamentoOrigen = obtenerTestamentoDeLibro(libroOrigen);
    const testamentoDestino = obtenerTestamentoDeLibro(libro);
    const motivoFinal = testamentoOrigen && testamentoDestino && testamentoOrigen !== testamentoDestino
        ? 'eco entre Testamentos'
        : motivo;

    if (existente) {
        existente.puntaje += puntaje;
        existente.motivos.add(motivoFinal);
        return;
    }

    mapa.set(clave, {
        libro,
        capitulo: Number(capitulo),
        versiculo: Number(versiculo),
        texto,
        puntaje,
        motivos: new Set([motivoFinal])
    });
}

function agregarReferenciasTematicasRelacionadas(mapa, libro, capitulo, versiculo, temas) {
    temas.slice(0, 4).forEach((tema, indiceTema) => {
        tema.referencias.forEach((referencia, indiceReferencia) => {
            registrarReferenciaRelacionada(mapa, referencia, {
                libroOrigen: libro,
                capituloOrigen: capitulo,
                versiculoOrigen: versiculo,
                puntaje: 70 - (indiceTema * 6) - indiceReferencia,
                motivo: tema.etiqueta
            });
        });
    });
}

function agregarEcosTextualesRelacionados(mapa, libro, capitulo, versiculo, textoVersiculo) {
    const tokens = obtenerTokensAfinidadBiblica(textoVersiculo)
        .filter(token => palabrasImportantes.has(token));

    tokens.slice(0, 5).forEach((token, indiceToken) => {
        const referencias = indiceConcordancia[token] || [];
        referencias.slice(0, 80).forEach((referencia, indiceReferencia) => {
            registrarReferenciaRelacionada(mapa, [referencia.libro, referencia.capitulo, referencia.versiculo], {
                libroOrigen: libro,
                capituloOrigen: capitulo,
                versiculoOrigen: versiculo,
                puntaje: 32 - indiceToken - Math.min(12, Math.floor(indiceReferencia / 6)),
                motivo: 'eco textual'
            });
        });
    });
}

function obtenerReferenciasRelacionadas(libro, capitulo, versiculo, textoVersiculo, limite = 6) {
    if (!datosBibliaCargados || !textoVersiculo || !esVersiculoLeible(Number(versiculo))) return [];

    const mapa = new Map();
    const temas = obtenerTemasRelacionadosVersiculo(libro, capitulo, versiculo, textoVersiculo);

    agregarReferenciasTematicasRelacionadas(mapa, libro, capitulo, versiculo, temas);
    agregarEcosTextualesRelacionados(mapa, libro, capitulo, versiculo, textoVersiculo);

    return [...mapa.values()]
        .sort((a, b) => {
            const ordenA = ORDEN_LIBROS_BIBLICOS.get(a.libro) ?? Number.MAX_SAFE_INTEGER;
            const ordenB = ORDEN_LIBROS_BIBLICOS.get(b.libro) ?? Number.MAX_SAFE_INTEGER;
            return b.puntaje - a.puntaje
                || ordenA - ordenB
                || a.capitulo - b.capitulo
                || a.versiculo - b.versiculo;
        })
        .slice(0, limite)
        .map(item => ({
            ...item,
            motivo: [...item.motivos][0] || 'referencia relacionada'
        }));
}

function renderizarReferenciasRelacionadasHtml(libro, capitulo, versiculo, textoVersiculo) {
    const relacionadas = obtenerReferenciasRelacionadas(libro, capitulo, versiculo, textoVersiculo);
    if (relacionadas.length === 0) {
        return `
            <p class="referencias-relacionadas-vacio">Todavía no encontramos ecos claros para este versículo.</p>
        `;
    }

    return `
        <div class="referencias-relacionadas-lista">
            ${relacionadas.map(ref => {
        const referencia = formatearReferenciaCompartida(ref.libro, ref.capitulo, ref.versiculo);
        const libroAttr = escapeHtml(ref.libro).replace(/"/g, '&quot;');
        return `
                <button type="button"
                    class="referencia-relacionada-card"
                    data-referencia-relacionada="true"
                    data-libro="${libroAttr}"
                    data-capitulo="${ref.capitulo}"
                    data-versiculo="${ref.versiculo}"
                    aria-label="Abrir ${escapeHtml(referencia)}">
                    <span class="referencia-relacionada-motivo">${escapeHtml(ref.motivo)}</span>
                    <span class="referencia-relacionada-ref">${escapeHtml(referencia)}</span>
                    <span class="referencia-relacionada-texto">${escapeHtml(ref.texto)}</span>
                </button>
            `;
    }).join('')}
        </div>
    `;
}

function inicializarReferenciasRelacionadasPanel() {
    document.querySelectorAll('[data-referencia-relacionada="true"]').forEach(boton => {
        boton.addEventListener('click', () => {
            const libro = boton.dataset.libro || '';
            const capitulo = Number(boton.dataset.capitulo);
            const versiculo = Number(boton.dataset.versiculo);
            if (!libro || !Number.isFinite(capitulo) || !Number.isFinite(versiculo)) return;
            irAVersiculo(libro, capitulo, versiculo);
        });
    });
}

// CORRECCIÓN: resaltar palabras usando tokenización por palabra, normalizando cada una
function resaltarPalabras(texto) {
    if (!concordanciaActiva) return escapeHtml(texto);
    const regexPalabras = crearRegexPalabras();
    let partes = [];
    let lastIndex = 0;
    let match;
    while ((match = regexPalabras.exec(texto)) !== null) {
        const palabraOriginal = match[0];
        const palabraNormalizada = normalizarTexto(palabraOriginal);
        // Agregar el texto que hay antes de la palabra
        partes.push(escapeHtml(texto.substring(lastIndex, match.index)));
        // Verificar si la palabra es importante y tiene entradas en el Índice
        if (palabrasImportantes.has(palabraNormalizada) && indiceConcordancia[palabraNormalizada] && indiceConcordancia[palabraNormalizada].length > 0) {
            partes.push(`<span class="palabra-concordancia cursor-pointer text-oro underline decoration-dotted hover:text-amber-600 transition" onclick="event.stopPropagation(); mostrarResultadosBusqueda('${palabraNormalizada}'); return false;">${escapeHtml(palabraOriginal)}</span>`);
        } else {
            partes.push(escapeHtml(palabraOriginal));
        }
        lastIndex = match.index + palabraOriginal.length;
    }
    // Agregar el resto después de la última palabra
    if (lastIndex < texto.length) {
        partes.push(escapeHtml(texto.substring(lastIndex)));
    }
    return partes.join('');
}

function refrescarConcordanciaVistaActual() {
    if (!estaVistaVisible('vista-lectura') || !libroActual || !capituloActual) return;

    const versiculosObj = bibleContent[libroActual]?.[capituloActual] || {};

    document.querySelectorAll('[data-versiculo-texto]').forEach(nodo => {
        const versiculo = nodo.dataset.versiculoTexto;
        const textoOriginal = versiculosObj?.[versiculo];
        if (typeof textoOriginal !== 'string') return;
        nodo.innerHTML = resaltarPalabras(textoOriginal);
    });
}

function activarEfectoLlegadaElemento(elemento, claseAnimacion, hacerScroll = false) {
    if (!elemento || !claseAnimacion) return;

    elemento.classList.remove(claseAnimacion);
    void elemento.offsetWidth;

    if (hacerScroll) {
        elemento.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
    }

    elemento.classList.add(claseAnimacion);

    setTimeout(() => {
        elemento.classList.remove(claseAnimacion);
    }, 2800);
}

function registrarLlegadaBusqueda(libro, capitulo, versiculo, terminoBusqueda = '') {
    llegadaBusquedaPendiente = {
        libro,
        capitulo: Number(capitulo),
        versiculo: Number(versiculo),
        terminoBusqueda: normalizarTerminoBusqueda(terminoBusqueda),
        tradicionAplicada: false,
        personalAplicada: false
    };
}

function obtenerLlegadaBusquedaPendiente(libro, capitulo, versiculo) {
    if (!llegadaBusquedaPendiente) return null;

    if (
        llegadaBusquedaPendiente.libro !== libro ||
        llegadaBusquedaPendiente.capitulo !== Number(capitulo) ||
        llegadaBusquedaPendiente.versiculo !== Number(versiculo)
    ) {
        return null;
    }

    return llegadaBusquedaPendiente;
}

function limpiarLlegadaBusquedaPendienteSiCorresponde() {
    if (!llegadaBusquedaPendiente) return;

    if (llegadaBusquedaPendiente.tradicionAplicada && llegadaBusquedaPendiente.personalAplicada) {
        llegadaBusquedaPendiente = null;
    }
}

function obtenerTerminoBusquedaLlegada(libro, capitulo, versiculo, termino = '') {
    const terminoNormalizado = normalizarTerminoBusqueda(termino);
    if (terminoNormalizado) return terminoNormalizado;

    const llegada = obtenerLlegadaBusquedaPendiente(libro, capitulo, versiculo);
    return normalizarTerminoBusqueda(llegada?.terminoBusqueda || '');
}

function aplicarResaltadoBusquedaEnVersiculoLectura(libro, capitulo, versiculo, termino = '') {
    const terminoNormalizado = obtenerTerminoBusquedaLlegada(libro, capitulo, versiculo, termino);
    if (!terminoNormalizado) return;

    const textoOriginal = bibleContent[libro]?.[capitulo]?.[versiculo];
    if (typeof textoOriginal !== 'string') return;

    const target = document.getElementById(`verse_${libro}_${capitulo}_${versiculo}`);
    if (!target) return;

    target.querySelectorAll(`[data-versiculo-texto="${versiculo}"]`).forEach(nodo => {
        nodo.innerHTML = renderizarTextoBusquedaResaltadoHtml(textoOriginal, terminoNormalizado);
    });
}

function aplicarLlegadaBusquedaPanel(libro, capitulo, versiculo, tipo) {
    const llegada = obtenerLlegadaBusquedaPendiente(libro, capitulo, versiculo);
    if (!llegada) return;

    if (tipo === 'tradicion' && !llegada.tradicionAplicada) {
        activarEfectoLlegadaElemento(
            document.getElementById('contenido-panel-tradicion'),
            'highlight-glow-comentario'
        );
        llegada.tradicionAplicada = true;
    }

    if (tipo === 'personal' && !llegada.personalAplicada) {
        activarEfectoLlegadaElemento(
            document.getElementById('contenido-panel-personales'),
            'highlight-glow-nota'
        );
        llegada.personalAplicada = true;
    }

    limpiarLlegadaBusquedaPendienteSiCorresponde();
}

function resaltarAnotacionPanel(tipo, idx) {
    if (!Number.isInteger(idx)) return;

    const esComentario = tipo === 'tradicion';
    const selector = esComentario
        ? `#contenido-panel-tradicion [data-panel-comentario-idx="${idx}"]`
        : `#lista-notas-personales [data-panel-nota-idx="${idx}"]`;
    const contenedorFallback = esComentario
        ? document.getElementById('contenido-panel-tradicion')
        : document.getElementById('contenido-panel-personales');
    const clase = esComentario ? 'highlight-glow-comentario' : 'highlight-glow-nota';
    const elemento = document.querySelector(selector) || contenedorFallback;

    activarEfectoLlegadaElemento(elemento, clase, true);
}

const PANELES_LATERALES_DERECHA = [
    'panel-busqueda',
    'panel-comentarios',
    'panel-favoritos',
    'panel-concordancia'
];

function esPanelLateralDerecha(id) {
    return PANELES_LATERALES_DERECHA.includes(id);
}

function obtenerPanelLateralActivoDerecha() {
    return PANELES_LATERALES_DERECHA
        .map(id => document.getElementById(id))
        .find(panel => {
            if (!panel || panel.classList.contains('translate-x-full')) return false;
            if (panel.id === 'panel-busqueda' && panel.classList.contains('panel-busqueda-asomado')) return false;
            return true;
        }) || null;
}

function actualizarOverlayPanelesDerecha() {
    const overlay = document.getElementById('overlay-paneles-derecha');
    if (!overlay) return;

    const hayPanelActivo = !!obtenerPanelLateralActivoDerecha();
    overlay.classList.toggle('hidden', !hayPanelActivo);
    overlay.setAttribute('aria-hidden', hayPanelActivo ? 'false' : 'true');
}

function tieneResultadosBusquedaActivos() {
    return document.getElementById('contenido-busqueda')?.classList.contains('busqueda-con-resultados')
        && !!terminoBusquedaActual.trim();
}

function ocultarPanelBusquedaCompleto() {
    const panel = document.getElementById('panel-busqueda');
    if (!panel) return;

    panel.classList.remove('panel-busqueda-asomado');
    panel.classList.add('translate-x-full');

    const tirador = panel.querySelector('.panel-busqueda-tirador');
    if (tirador) tirador.hidden = true;
}

function cerrarPanelBusquedaAsomado() {
    const panel = document.getElementById('panel-busqueda');
    if (!panel) return;

    if (!tieneResultadosBusquedaActivos()) {
        ocultarPanelBusquedaCompleto();
        actualizarOverlayPanelesDerecha();
        return;
    }

    panel.classList.add('panel-busqueda-asomado');
    panel.classList.remove('translate-x-full');

    const tirador = panel.querySelector('.panel-busqueda-tirador');
    if (tirador && panel.dataset.abiertoAlMenosUnaVez === 'true') {
        tirador.hidden = false;
    }

    actualizarOverlayPanelesDerecha();
}

function cerrarPanelBusquedaCompleto() {
    if (tieneResultadosBusquedaActivos()) {
        cerrarPanelBusquedaAsomado();
        return;
    }

    ocultarPanelBusquedaCompleto();
    actualizarOverlayPanelesDerecha();
}

function abrirPanelLateral(id) {
    const panel = document.getElementById(id);
    if (!panel) return;

    PANELES_LATERALES_DERECHA.forEach(panelId => {
        const panelActual = document.getElementById(panelId);
        if (!panelActual || panelId === id) return;
        panelActual.style.transform = '';
        panelActual.classList.remove('panel-lateral-arrastrando');
        if (panelId === 'panel-busqueda') {
            ocultarPanelBusquedaCompleto();
        } else {
            panelActual.classList.add('translate-x-full');
        }
    });

    cerrarPanelLumina();
    mostrarBuscadorMovil(false);
    panel.style.transform = '';
    panel.classList.remove('panel-lateral-arrastrando');
    panel.classList.remove('translate-x-full');
    if (id === 'panel-busqueda') {
        panel.classList.remove('panel-busqueda-asomado');
        panel.dataset.abiertoAlMenosUnaVez = 'true';
        const tirador = panel.querySelector('.panel-busqueda-tirador');
        if (tirador) tirador.hidden = true;
    }
    actualizarOverlayPanelesDerecha();
}

function cerrarPanelActivoLateral() {
    const panelActivo = obtenerPanelLateralActivoDerecha();
    if (panelActivo) {
        cerrarPanel(panelActivo.id);
    }
}

function inicializarTiradorPanelBusqueda() {
    const tirador = document.querySelector('#panel-busqueda .panel-busqueda-tirador');
    if (!tirador) return;

    tirador.addEventListener('click', () => {
        abrirPanelLateral('panel-busqueda');
    });
}

function inicializarGestosPanelesLaterales() {
    document.querySelectorAll('[data-panel-lateral="derecha"]').forEach(panel => {
        if (panel.dataset.gestosInicializados === 'true') return;
        panel.dataset.gestosInicializados = 'true';

        let inicioX = 0;
        let inicioY = 0;
        let deltaX = 0;
        let arrastrando = false;
        let gestoHorizontal = false;

        const resetearPanel = () => {
            panel.style.transform = '';
            panel.classList.remove('panel-lateral-arrastrando');
            deltaX = 0;
            arrastrando = false;
            gestoHorizontal = false;
        };

        panel.addEventListener('touchstart', event => {
            if (panel.classList.contains('translate-x-full')) return;

            const toque = event.touches[0];
            inicioX = toque.clientX;
            inicioY = toque.clientY;
            deltaX = 0;
            arrastrando = false;
            gestoHorizontal = false;
        }, { passive: true });

        panel.addEventListener('touchmove', event => {
            if (panel.classList.contains('translate-x-full')) return;

            const toque = event.touches[0];
            const desplazamientoX = toque.clientX - inicioX;
            const desplazamientoY = toque.clientY - inicioY;

            if (!arrastrando) {
                if (Math.abs(desplazamientoX) < 10 && Math.abs(desplazamientoY) < 10) {
                    return;
                }

                if (desplazamientoX <= 0 || Math.abs(desplazamientoX) <= Math.abs(desplazamientoY)) {
                    gestoHorizontal = false;
                    return;
                }

                arrastrando = true;
                gestoHorizontal = true;
                panel.classList.add('panel-lateral-arrastrando');
            }

            if (!gestoHorizontal) return;

            deltaX = Math.max(0, desplazamientoX);
            panel.style.transform = `translateX(${deltaX}px)`;
            if (event.cancelable) event.preventDefault();
        }, { passive: false });

        const finalizarGesto = () => {
            if (!arrastrando || !gestoHorizontal) {
                resetearPanel();
                return;
            }

            const umbralCierre = Math.min(140, panel.offsetWidth * 0.3);
            if (deltaX >= umbralCierre) {
                resetearPanel();
                cerrarPanel(panel.id);
                return;
            }

            resetearPanel();
        };

        panel.addEventListener('touchend', finalizarGesto);
        panel.addEventListener('touchcancel', finalizarGesto);
    });
}

function mostrarConcordancia(palabra) {
    let resultados = indiceConcordancia[palabra] || [];
    let panel = document.getElementById('panel-concordancia');
    let titulo = document.getElementById('titulo-concordancia');
    let contenido = document.getElementById('contenido-concordancia');
    titulo.innerHTML = `Concordancia: "${palabra.charAt(0).toUpperCase() + palabra.slice(1)}"`;
    if (resultados.length === 0) {
        contenido.innerHTML = '<div class="text-gray-400 italic text-center py-8">No se encontraron versículos con esta palabra.</div>';
    } else {
        contenido.innerHTML = resultados.map(ref => `
            <div class="p-3 bg-amber-50 dark:bg-gray-700 rounded-lg border-l-4 border-oro cursor-pointer hover:bg-amber-100 dark:hover:bg-gray-600 transition" onclick="irAVersiculo('${ref.libro}', ${ref.capitulo}, ${ref.versiculo}, 'busqueda')">
                <div class="font-bold text-oro text-sm">${ref.libro} ${ref.capitulo}, ${ref.versiculo}</div>
                <div class="text-gray-700 dark:text-gray-300 text-sm line-clamp-2">${escapeHtml(ref.texto)}</div>
            </div>
        `).join('');
    }
    abrirPanelLateral('panel-concordancia');
}

async function irAVersiculo(libro, capitulo, versiculo, origen = '', terminoBusqueda = '') {
    // Cerramos paneles laterales si están abiertos
    cerrarPanel('panel-concordancia');
    cerrarPanel('panel-busqueda');
    cerrarPanel('panel-favoritos');

    if (origen === 'busqueda') {
        registrarLlegadaBusqueda(libro, capitulo, versiculo, terminoBusqueda);
    } else {
        llegadaBusquedaPendiente = null;
    }

    let libroObj = null;
    for (let test of Object.values(canonBiblico)) {
        libroObj = test.find(l => l.nombre === libro);
        if (libroObj) break;
    }

    if (libroObj) {
        // 1. Cargamos la vista de capítulos del libro
        abrirCapitulos(libro, libroObj.caps);

        await new Promise(resolve => setTimeout(resolve, 150));

        // 2. Cargamos la lectura del capítulo específico
        await abrirLectura(capitulo);

        await new Promise(resolve => requestAnimationFrame(resolve));

        // 3. Buscamos el elemento del versículo en el DOM
        const targetId = `verse_${libro}_${capitulo}_${versiculo}`;
        const target = document.getElementById(targetId);

        if (target) {
            // 4. Scroll suave hacia el versículo
            target.scrollIntoView({ behavior: "smooth", block: "center" });

            if (origen === 'busqueda') {
                aplicarResaltadoBusquedaEnVersiculoLectura(libro, capitulo, versiculo, terminoBusqueda);
            }

            // 5. Aplicamos el EFECTO GLOW
            target.classList.add('highlight-glow');

            // 6. Limpiamos la clase después de 3s (duración de la animación)
            // para que pueda volver a dispararse en el futuro
            setTimeout(() => {
                target.classList.remove('highlight-glow');
            }, 3000);
        }
    }
}

// --------------------------------------------------------------
// 5. COMENTARIOS (Catena Aurea)
// --------------------------------------------------------------
let comentariosDB = { __ranges: [] };
let datosComentariosCargados = false;
// Cada archivo adicional contiene los comentarios de un libro; añadir aquí el
// libro canónico y su ruta, y registrar el archivo en la biblioteca offline.
const FUENTES_TRADICION_ADICIONALES = {
    hechos: { libro: 'Hechos de los Apóstoles', ruta: './tradicion/hechos.json' }
};
const LIBROS_POR_FUENTE_TRADICION = {
    catena: EVANGELIOS_CELEBRACION,
    agustin: ['Salmos'],
    ...Object.fromEntries(Object.entries(FUENTES_TRADICION_ADICIONALES)
        .map(([id, fuente]) => [id, [fuente.libro]]))
};
const fuentesTradicionCargadas = Object.fromEntries(
    Object.keys(LIBROS_POR_FUENTE_TRADICION).map(id => [id, false])
);
function todasFuentesTradicionCargadas() {
    return Object.values(fuentesTradicionCargadas).every(Boolean);
}
let cacheComentariosConsultada = false;

function fuenteTradicionParaLibro(libro) {
    return Object.keys(LIBROS_POR_FUENTE_TRADICION)
        .find(id => LIBROS_POR_FUENTE_TRADICION[id].includes(libro)) || null;
}

function comentariosDisponiblesParaLibro(libro) {
    const fuente = fuenteTradicionParaLibro(libro);
    return fuente ? fuentesTradicionCargadas[fuente] : true;
}

function perteneceFuenteTradicion(clave, fuente) {
    return (LIBROS_POR_FUENTE_TRADICION[fuente] || [])
        .some(libro => clave.startsWith(libro + '_'));
}

function hayDatosFuenteTradicion(db, fuente) {
    return Object.keys(db || {}).some(clave =>
        perteneceFuenteTradicion(clave, fuente) && Array.isArray(db[clave]) && db[clave].length > 0);
}

function limpiarFuenteTradicion(fuente) {
    for (const clave of Object.keys(comentariosDB)) {
        if (perteneceFuenteTradicion(clave, fuente)) delete comentariosDB[clave];
    }
    comentariosDB.__ranges = comentariosDB.__ranges.filter(rango => !perteneceFuenteTradicion(rango.key, fuente));
}
let secuenciaComentariosDB = 0;

function reiniciarComentariosTradicion() {
    comentariosDB = { __ranges: [] };
    secuenciaComentariosDB = 0;
    datosComentariosCargados = false;
    Object.keys(fuentesTradicionCargadas).forEach(id => { fuentesTradicionCargadas[id] = false; });
    cacheComentariosConsultada = false;
}

function esComentariosNormalizadosValidos(value) {
    return !!value
        && typeof value === 'object'
        && !!value.comentariosDB
        && typeof value.comentariosDB === 'object'
        && Array.isArray(value.comentariosDB.__ranges)
        && Object.keys(fuentesTradicionCargadas)
            .every(id => hayDatosFuenteTradicion(value.comentariosDB, id));
}

function obtenerSiguienteOrdenComentarios(comentarios) {
    let maxOrden = -1;

    Object.entries(comentarios || {}).forEach(([clave, items]) => {
        if (clave === '__ranges' || !Array.isArray(items)) return;

        items.forEach(item => {
            if (Number.isFinite(item?.orden)) {
                maxOrden = Math.max(maxOrden, item.orden);
            }
        });
    });

    return maxOrden + 1;
}

function aplicarComentariosNormalizados(value) {
    comentariosDB = normalizarTextosComentariosDB(value.comentariosDB);
    secuenciaComentariosDB = Number.isInteger(value.secuenciaComentariosDB)
        ? value.secuenciaComentariosDB
        : obtenerSiguienteOrdenComentarios(comentariosDB);
    Object.keys(fuentesTradicionCargadas).forEach(id => {
        fuentesTradicionCargadas[id] = hayDatosFuenteTradicion(comentariosDB, id);
    });
    datosComentariosCargados = todasFuentesTradicionCargadas();
}

function normalizarEspaciadoComentarioTradicion(texto) {
    return String(texto || '')
        .replace(/\(\s+/g, '(')
        .replace(/\s+\)/g, ')')
        .replace(/\)\s+([.,;:!?])/g, ')$1');
}

function limpiarTextoComentarioTradicion(texto) {
    return normalizarEspaciadoComentarioTradicion(String(texto || '')
        .replace(/\r\n?/g, '\n')
        .replace(/[ \t]+\n/g, '\n')
        .replace(/\n{3,}/g, '\n\n')
    )
        .trim();
}

function normalizarTextosComentariosDB(db) {
    const comentarios = db && typeof db === 'object' ? db : { __ranges: [] };
    if (!Array.isArray(comentarios.__ranges)) comentarios.__ranges = [];

    Object.entries(comentarios).forEach(([clave, items]) => {
        if (clave === '__ranges' || !Array.isArray(items)) return;

        items.forEach(item => {
            if (item && typeof item === 'object' && typeof item.texto === 'string') {
                item.texto = limpiarTextoComentarioTradicion(item.texto);
            }
        });
    });

    return comentarios;
}

function crearComentarioTradicion(autor, texto, metadatos = {}) {
    const textoLimpio = limpiarTextoComentarioTradicion(texto);
    if (!textoLimpio) return null;

    return {
        ...metadatos,
        autor: autor || 'Tradición',
        texto: textoLimpio,
        orden: secuenciaComentariosDB++
    };
}

function agregarComentarioTradicion(key, autor, texto, metadatos = {}) {
    const comentario = crearComentarioTradicion(autor, texto, metadatos);
    if (!comentario) return;

    if (!comentariosDB[key]) comentariosDB[key] = [];
    comentariosDB[key].push(comentario);
}

function registrarComentarioTradicionEnRango(libro, capitulo, desde, hasta, autor, texto, metadatos = {}) {
    const rangeKey = `${libro}_${capitulo}_${desde}-${hasta}`;
    const esNuevoRango = !comentariosDB[rangeKey];

    agregarComentarioTradicion(rangeKey, autor, texto, metadatos);

    if (esNuevoRango) {
        comentariosDB.__ranges.push({
            libro,
            capitulo,
            desde,
            hasta,
            key: rangeKey
        });
    }
}

function obtenerCapituloPrefacio(libro, capitulo = 0) {
    return libro === 'Salmos' ? Number(capitulo) || 0 : 0;
}

function obtenerClavePrefacio(libro, capitulo = 0) {
    const capituloPrefacio = obtenerCapituloPrefacio(libro, capitulo);
    return capituloPrefacio > 0
        ? `${libro}_${capituloPrefacio}_prefacio`
        : `${libro}_prefacio`;
}

function obtenerComentariosPrefacio(libro, capitulo = 0) {
    const comentarios = comentariosDB[obtenerClavePrefacio(libro, capitulo)];
    return Array.isArray(comentarios) ? comentarios : [];
}

function tienePrefacio(libro, capitulo = 0) {
    return obtenerComentariosPrefacio(libro, capitulo).length > 0;
}

function esReferenciaPrefacioTradicion(capitulo, versiculo) {
    return Number(versiculo) === 0;
}

function formatearReferenciaPrefacio(libro, capitulo = 0) {
    const capituloPrefacio = obtenerCapituloPrefacio(libro, capitulo);
    return capituloPrefacio > 0
        ? `${libro} ${capituloPrefacio} (Prefacio)`
        : `${libro} (Prefacio)`;
}

function formatearReferenciaComentarioTradicion(libro, capitulo, versiculo) {
    return esReferenciaPrefacioTradicion(capitulo, versiculo)
        ? formatearReferenciaPrefacio(libro, capitulo)
        : formatearReferenciaCompartida(libro, capitulo, versiculo);
}

async function cargarComentariosCatenaJSON() {
    try {
        const response = await fetch("Catena_Aurea_Completa.json");
        if (!response.ok) throw new Error("No se encontró el archivo de la Catena Aurea");
        const data = await response.json();

        data.forEach(item => {
            let ref = item.Referencia_Biblica;
            if (!ref) return;

            let libroMatch = ref.match(/Evangelio según san (Mateo|Marcos|Lucas|Juan)/i);
            if (!libroMatch) return;

            let libro = libroMatch[1].charAt(0).toUpperCase() + libroMatch[1].slice(1).toLowerCase();
            if (libro === "Mateo") libro = "Evangelio según San Mateo";
            else if (libro === "Marcos") libro = "Evangelio según San Marcos";
            else if (libro === "Lucas") libro = "Evangelio según San Lucas";
            else if (libro === "Juan") libro = "Evangelio según San Juan";

            let parte = ref.replace(libroMatch[0], '').trim();

            if (parte.includes("(Prefacio)")) {
                agregarComentarioTradicion(obtenerClavePrefacio(libro), item.Autor, item.Texto_Comentario);
                return;
            }

            let matchCapituloVersos = parte.match(/,?\s*(\d+):([\d\-]+)/);
            if (!matchCapituloVersos) return;

            let capitulo = parseInt(matchCapituloVersos[1], 10);
            let versosStr = matchCapituloVersos[2];
            let rango = versosStr.split('-').map(v => parseInt(v, 10));

            if (rango.length === 1 || rango[0] === rango[1]) {
                agregarComentarioTradicion(`${libro}_${capitulo}_${rango[0]}`, item.Autor, item.Texto_Comentario);
                return;
            }

            registrarComentarioTradicionEnRango(libro, capitulo, rango[0], rango[1], item.Autor, item.Texto_Comentario);
        });

        console.log("Comentarios de la Catena Aurea cargados en la memoria.");
        return true;
    } catch (err) {
        console.error("Aviso: no se pudo cargar la Catena Aurea:", err);
        return false;
    }
}

function normalizarTextoMetaSalmo(texto) {
    return String(texto || '')
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/\s+/g, ' ')
        .trim();
}

function esLineaMetaSalmoAgustin(linea) {
    const limpio = String(linea || '').trim();
    if (!limpio) return true;

    const normalizado = normalizarTextoMetaSalmo(limpio);

    if (/^\[[^\]]+\]$/.test(limpio)) return true;
    if (/^[A-ZÁÉÍÓÚÜÑ0-9 .,:;!?'"()\-]+$/.test(limpio) && limpio.length <= 40) return true;

    return /^(revision|traduccion|traductor|sermon(?:\s|$)|continuacion del sermon|cartago\b|hipona\b|entre (?:el|los anos)\b|despues del\b|en el ano\b|sobre el salmo\b|motivo por el que|prologo\b)/.test(normalizado);
}

function limpiarLineaComentarioSalmoAgustin(linea) {
    return String(linea || '')
        .replace(/^\s*[\dIl]+\.?\s*\[v\.[^\]]+\]\.?\s*/i, '')
        .replace(/^\s*[\dIl]+\.?\s*/, '')
        .trim();
}

function extraerRangoVersiculosSalmoAgustin(linea) {
    const match = String(linea || '').match(/\[v\.\s*([^\]]+)\]/i);
    if (!match) return null;

    let valor = match[1]
        .replace(/â€”/g, '-')
        .replace(/[—–]/g, '-')
        .replace(/\s+/g, '')
        .replace(/[lI]/g, '1')
        .replace(/^\-+/, '')
        .replace(/\.+$/, '');

    if (/^\d+\.\d+$/.test(valor)) {
        valor = valor.replace('.', '-');
    }

    const rangoMatch = valor.match(/^(\d+)(?:-(\d+))?$/);
    if (!rangoMatch) return null;

    const desde = parseInt(rangoMatch[1], 10);
    const hasta = parseInt(rangoMatch[2] || rangoMatch[1], 10);

    if (!Number.isFinite(desde) || !Number.isFinite(hasta)) return null;

    return {
        desde: Math.min(desde, hasta),
        hasta: Math.max(desde, hasta)
    };
}

function guardarBloqueComentarioSalmoAgustin(capitulo, rango, lineas) {
    const texto = limpiarTextoComentarioTradicion(lineas.join('\n\n'));
    if (!texto) return;

    if (!rango) {
        agregarComentarioTradicion(obtenerClavePrefacio('Salmos', capitulo), 'San Agustín', texto);
        return;
    }

    if (rango.desde === rango.hasta) {
        agregarComentarioTradicion(`Salmos_${capitulo}_${rango.desde}`, 'San Agustín', texto);
        return;
    }

    registrarComentarioTradicionEnRango('Salmos', capitulo, rango.desde, rango.hasta, 'San Agustín', texto);
}

function procesarSegmentoAgustinSalmo(capitulo, lineas) {
    let rangoActual = null;
    let buffer = [];

    const cerrarBloque = () => {
        if (buffer.length === 0) return;
        guardarBloqueComentarioSalmoAgustin(capitulo, rangoActual, buffer);
        buffer = [];
    };

    lineas.forEach(lineaOriginal => {
        const linea = String(lineaOriginal || '').trim();
        if (!linea || esLineaMetaSalmoAgustin(linea)) return;

        const rango = extraerRangoVersiculosSalmoAgustin(linea);
        if (rango) {
            cerrarBloque();
            rangoActual = rango;
            const contenido = limpiarLineaComentarioSalmoAgustin(linea);
            if (contenido) buffer.push(contenido);
            return;
        }

        const contenido = limpiarLineaComentarioSalmoAgustin(linea);
        if (!contenido) return;
        buffer.push(contenido);
    });

    cerrarBloque();
}

async function cargarComentariosAgustinSalmosJSON() {
    try {
        const response = await fetch("agustin_salmos.json");
        if (!response.ok) throw new Error("No se encontró el archivo de los salmos comentados por San Agustín");
        const data = await response.json();

        Object.entries(data).forEach(([clave, lineas]) => {
            const matchSalmo = clave.match(/^Salmo_(\d+)/i);
            if (!matchSalmo || !Array.isArray(lineas)) return;

            const capitulo = parseInt(matchSalmo[1], 10);
            if (!Number.isFinite(capitulo)) return;

            procesarSegmentoAgustinSalmo(capitulo, lineas);
        });

        console.log("Comentarios de San Agustín sobre los Salmos cargados en la memoria.");
        return true;
    } catch (err) {
        console.error("Aviso: no se pudo cargar el JSON de Agus para los Salmos:", err);
        return false;
    }
}

// Formato común para cualquier libro del canon (incluidos los suplementos).
// Se valida el documento completo antes de modificar el índice.
async function cargarComentariosLibroTradicionJSON(fuente) {
    try {
        const response = await fetch(fuente.ruta);
        if (!response.ok) throw new Error('No se encontró ' + fuente.ruta);
        const data = await response.json();
        const canon = Object.values(canonBiblico).flat().find(l => l.nombre === fuente.libro);
        if (!canon || data.version !== 1 || data.libro !== fuente.libro ||
            !Array.isArray(data.comentarios) || !data.comentarios.length) {
            throw new Error('Formato de Tradición no válido: ' + fuente.ruta);
        }
        const ids = new Set();
        for (const c of data.comentarios) {
            const capituloValido = Number.isInteger(c.capitulo) && c.capitulo > 0 &&
                (Array.isArray(canon.caps) ? canon.caps.includes(c.capitulo) : c.capitulo <= canon.caps);
            const esPrefacio = c.capitulo === 0 && c.desde === 0 && c.hasta === 0;
            if ((!esPrefacio && (!capituloValido || !Number.isInteger(c.desde) || !Number.isInteger(c.hasta) ||
                c.desde < 1 || c.hasta < c.desde)) ||
                !['id','autor','obra','texto','edicion','tipo'].every(k => typeof c[k] === 'string' && c[k].trim()) ||
                ids.has(c.id)) throw new Error('Comentario inválido: ' + (c.id || fuente.ruta));
            ids.add(c.id);
        }
        for (const c of data.comentarios) {
            const meta = { id: c.id, obra: c.obra, edicion: c.edicion, tipo: c.tipo,
                ...(c.homilia ? { homilia: c.homilia, ordenHomilia: c.ordenHomilia } : {}),
                ...(typeof c.notaEditorial === 'string' ? { notaEditorial: c.notaEditorial } : {}) };
            if (c.capitulo === 0 && c.desde === 0 && c.hasta === 0) {
                agregarComentarioTradicion(obtenerClavePrefacio(fuente.libro), c.autor, c.texto, meta);
            } else if (c.desde === c.hasta) {
                agregarComentarioTradicion(`${fuente.libro}_${c.capitulo}_${c.desde}`, c.autor, c.texto, meta);
            } else {
                registrarComentarioTradicionEnRango(fuente.libro, c.capitulo, c.desde, c.hasta, c.autor, c.texto, meta);
            }
        }
        return true;
    } catch (err) {
        console.error('Aviso: no se pudo cargar la Tradición de ' + fuente.libro, err);
        return false;
    }
}

async function cargarComentariosJSON() {
    if (!cacheComentariosConsultada) {
        cacheComentariosConsultada = true;
        const contenidoCacheado = await leerContenidoNormalizadoLumina(CLAVE_CONTENIDO_COMENTARIOS_LUMINA);
        if (esComentariosNormalizadosValidos(contenidoCacheado)) {
            aplicarComentariosNormalizados(contenidoCacheado);
            return;
        }
    }

    const cargarFuente = async (fuente, cargar) => {
        if (fuentesTradicionCargadas[fuente]) return;
        limpiarFuenteTradicion(fuente);
        const correcta = await cargar();
        fuentesTradicionCargadas[fuente] = correcta && hayDatosFuenteTradicion(comentariosDB, fuente);
        if (!fuentesTradicionCargadas[fuente]) limpiarFuenteTradicion(fuente);
    };

    await Promise.all([
        cargarFuente('catena', cargarComentariosCatenaJSON),
        cargarFuente('agustin', cargarComentariosAgustinSalmosJSON),
        ...Object.entries(FUENTES_TRADICION_ADICIONALES)
            .map(([id, fuente]) => cargarFuente(id, () => cargarComentariosLibroTradicionJSON(fuente)))
    ]);
    datosComentariosCargados = todasFuentesTradicionCargadas();
    if (datosComentariosCargados) {
        guardarContenidoNormalizadoLumina(CLAVE_CONTENIDO_COMENTARIOS_LUMINA, {
            comentariosDB,
            secuenciaComentariosDB
        });
    }
}

async function asegurarComentariosCargados({ silencioso = false, libro = null } = {}) {
    const disponible = () => libro ? comentariosDisponiblesParaLibro(libro) : datosComentariosCargados;
    if (disponible()) return true;

    if (!promesaCargaComentariosLumina) {
        if (!silencioso) lanzarToast('Cargando comentarios de la Tradición...');
        promesaCargaComentariosLumina = cargarComentariosJSON()
            .finally(() => {
                promesaCargaComentariosLumina = null;
            });
    }
    await promesaCargaComentariosLumina;
    return disponible();
}

function obtenerComentarios(libro, capitulo, versiculo) {
    const comentarios = [];
    const key = `${libro}_${capitulo}_${versiculo}`;

    if (Array.isArray(comentariosDB[key])) {
        comentarios.push(...comentariosDB[key]);
    }

    for (let r of (comentariosDB.__ranges || [])) {
        if (r.libro === libro && r.capitulo === capitulo && versiculo >= r.desde && versiculo <= r.hasta) {
            comentarios.push(...(comentariosDB[r.key] || []));
        }
    }

    return comentarios.sort((a, b) => (a.orden ?? 0) - (b.orden ?? 0));
}

function formatearReferenciaRangoTradicion(libro, capitulo, desde, hasta) {
    const rango = desde === hasta ? `${desde}` : `${desde}-${hasta}`;
    return `${libro} ${capitulo},${rango}`;
}

// Solo los rangos implicados en una intersección cambian a barras.
function gruposConInterseccionesTradicion(grupos, referencias) {
    const ordenadas = [...new Map(referencias.map(r => [`${r.desde}-${r.hasta}`, r])).values()]
        .sort((a, b) => a.desde - b.desde || b.hasta - a.hasta);
    const componentes = [];
    for (const rango of ordenadas) {
        const ultimo = componentes[componentes.length - 1];
        if (ultimo && rango.desde <= ultimo.hasta) {
            ultimo.rangos.push(rango);
            ultimo.hasta = Math.max(ultimo.hasta, rango.hasta);
        } else {
            componentes.push({ desde: rango.desde, hasta: rango.hasta, rangos: [rango] });
        }
    }
    const intersecciones = componentes.filter(c => c.rangos.length > 1);
    if (!intersecciones.length) return grupos;
    const barras = [];
    for (const componente of intersecciones) {
        const finales = [];
        const asignadas = componente.rangos.map(rango => {
            let carril = finales.findIndex(hasta => hasta < rango.desde);
            if (carril === -1) carril = finales.length;
            finales[carril] = rango.hasta;
            return { desde: rango.desde, hasta: rango.hasta, carril, tono: (carril % 6) + 1, barras: true };
        });
        barras.push(...asignadas.map(rango => ({ ...rango, carriles: finales.length })));
    }
    return grupos.filter(grupo => !intersecciones.some(c =>
        grupo.desde <= c.hasta && c.desde <= grupo.hasta
    )).concat(barras);
}

function construirBarrasTradicionHtml(grupos, versiculo) {
    const activos = grupos.filter(grupo => grupo.barras).sort((a,b) => a.carril-b.carril);
    const carriles = Math.max(...activos.map(grupo => grupo.carriles));
    const referencias = activos.map(grupo => grupo.desde === grupo.hasta
        ? String(grupo.desde) : `${grupo.desde}-${grupo.hasta}`);
    const barras = activos.map((grupo, i) => {
        const inicio = versiculo === grupo.desde ? ' tradicion-barra-inicio' : '';
        const fin = versiculo === grupo.hasta ? ' tradicion-barra-fin' : '';
        return `<span class="tradicion-barra verse-card-tradicion-tono-${grupo.tono}${inicio}${fin}" style="left:${grupo.carril * 6}px" title="Versículos ${referencias[i]}"></span>`;
    }).join('');
    return {
        clasesCard: 'verse-card-tradicion-interseccion',
        html: `<span class="tradicion-barras" role="img" aria-label="Rangos de comentarios: ${referencias.join(', ')}" style="width:${carriles * 6 - 2}px">${barras}</span>`
    };
}

function obtenerGruposTradicionCompartidaCapitulo(libro, capitulo) {
    const rangos = (comentariosDB.__ranges || []).filter(rango =>
        rango.libro === libro && Number(rango.capitulo) === Number(capitulo)
        && comentariosDB[rango.key]?.length > 0
    );
    const grupos = [];
    let firmaAnterior = '';

    for (const versiculo of obtenerVersiculosLeiblesCapitulo(libro, capitulo)) {
        const claves = rangos
            .filter(rango => rango.desde <= versiculo && versiculo <= rango.hasta)
            .map(rango => rango.key);
        const claveIndividual = `${libro}_${capitulo}_${versiculo}`;
        if (comentariosDB[claveIndividual]?.length) claves.push(claveIndividual);

        // Dos versículos consecutivos comparten tono si tienen las mismas cadenas.
        const firma = claves.join('|');
        const ultimo = grupos[grupos.length - 1];
        if (firma && firma === firmaAnterior) {
            ultimo.hasta = versiculo;
        } else if (firma) {
            grupos.push({ desde: versiculo, hasta: versiculo, tono: (grupos.length % 6) + 1 });
        }
        firmaAnterior = firma;
    }
    // El criterio visual es común a todos los libros con Tradición.
    const referencias = rangos.map(rango => ({ desde: Number(rango.desde), hasta: Number(rango.hasta) }));
    for (const v of obtenerVersiculosLeiblesCapitulo(libro, capitulo)) {
        if (comentariosDB[`${libro}_${capitulo}_${v}`]?.length) referencias.push({ desde: v, hasta: v });
    }
    return gruposConInterseccionesTradicion(grupos, referencias);
}

function obtenerGruposTradicionCompartidaVersiculo(grupos, versiculo) {
    if (!esVersiculoLeible(versiculo)) return [];
    return grupos.filter(grupo => versiculo >= grupo.desde && versiculo <= grupo.hasta);
}

function construirMarcadorTradicionCompartidaHtml(grupos, versiculo) {
    const gruposVersiculo = obtenerGruposTradicionCompartidaVersiculo(grupos, versiculo);
    if (gruposVersiculo.length === 0) {
        return {
            clasesCard: '',
            html: ''
        };
    }

    if (gruposVersiculo.some(grupo => grupo.barras)) {
        return construirBarrasTradicionHtml(gruposVersiculo, versiculo);
    }

    const grupo = gruposVersiculo[0];
    let posicion = 'medio';
    if (versiculo === grupo.desde) posicion = 'inicio';
    else if (versiculo === grupo.hasta) posicion = 'fin';

    const clasesCard = [
        'verse-card-tradicion-grupo',
        `verse-card-tradicion-tono-${grupo.tono}`,
        `verse-card-tradicion-${posicion}`
    ].join(' ');

    return {
        clasesCard,
        html: ''
    };
}

// --------------------------------------------------------------
// 6. NOTAS PERSONALES Y FAVORITOS
// --------------------------------------------------------------
let notasPersonales = {};
let favoritos = new Set();
// Los versículos favoritos se muestran de entrada; comentarios y notas quedan plegados.
let estadoSeccionesFavoritos = {
    versiculos: true,
    comentarios: false,
    notas: false
};
let pasajesGuardados = [];
let coleccionesVersiculos = [];
let panelGuardadosTabActiva = 'favoritos';
let coleccionAbiertaPanelId = null;
let contextoModalColecciones = null;
let lectioDivinaRegistros = [];
let lectioRegistroActivoId = null;
let vistaRetornoLectio = 'vista-libros';
let vistaRetornoTutorial = 'vista-libros';
let busquedasRecientes = [];
let estadoSeccionesBusqueda = {
    versiculos: false,
    campoSemantico: false,
    comentarios: false,
    notas: false
};
const CLAVE_NOTAS = 'lumina_notas';
const CLAVE_EVENTOS_ELEMENTOS_NUBE = 'lumina_eventos_elementos_nube_v1';
const META_NOTAS_ELIMINADAS = '__notasEliminadas';
const CLAVE_FAVORITOS = 'lumina_favoritos';
const CLAVE_LEIDOS = 'lumina_leidos';
const CLAVE_LEIDOS_RESET_AT = 'lumina_leidos_reset_at_v1';
const CLAVE_MODO_DESIERTO = 'lumina_modo_desierto_v1';
const CLAVE_TEXTO_CORRIDO = 'lumina_texto_corrido_v1';
const CLAVE_VERSICULO_INICIO = 'lumina_versiculo_inicio_v1';
const CLAVE_CONFIG_VERSICULO_INICIO = 'lumina_config_versiculo_inicio_v1';
const CLAVE_ROTACION_VERSICULO_INICIO = 'lumina_rotacion_versiculo_inicio_v1';
const CLAVE_PASAJES_GUARDADOS = 'lumina_pasajes_guardados_v1';
const CLAVE_COLECCIONES_VERSICULOS = 'lumina_colecciones_versiculos_v1';
const CLAVE_ULTIMA_COLECCION_VERSICULOS = 'lumina_ultima_coleccion_versiculos_v1';
const CLAVE_LECTIO_DIVINA = 'lumina_lectio_divina_v1';
const CLAVE_BUSQUEDAS_RECIENTES = 'lumina_busquedas_recientes_v1';
const CLAVE_DARKMODE = 'lumina_darkmode';
const CLAVE_CONCORDANCIA = 'lumina_concordancia';
const CLAVE_VOZ_SELECCIONADA = 'lumina_voz_seleccionada_v1';
const CLAVE_VELOCIDAD_LECTURA = 'lumina_velocidad_lectura_v1';
const CLAVE_CONTINUAR_LECTURA = 'lumina_continuar_lectura_v1';
const CLAVE_BIENVENIDA = 'lumina_bienvenida_v1';
const LIMITE_BUSQUEDAS_RECIENTES = 12;
let modoDesiertoActivo = false;
let textoCorridoActivo = false;
let versiculoInicioGuardado = null;
let versiculoInicioActual = null;
let versiculoInicioMostradoEnModal = null;
let versiculoInicioMostradoEnSesion = false;
let versiculoInicioPendienteTrasBienvenida = false;
let promesaPrepararVersiculoInicio = null;
let leidos = new Set();
let ultimaColeccionVersiculosId = null;
const MODO_VERSICULO_INICIO_NINGUNO = 'ninguno';
const MODO_VERSICULO_INICIO_FIJO = 'fijo';
const MODO_VERSICULO_INICIO_FAVORITOS = 'favoritos';
const MODO_VERSICULO_INICIO_COLECCION = 'coleccion';
const MODOS_VERSICULO_INICIO_VALIDOS = new Set([
    MODO_VERSICULO_INICIO_NINGUNO,
    MODO_VERSICULO_INICIO_FIJO,
    MODO_VERSICULO_INICIO_FAVORITOS,
    MODO_VERSICULO_INICIO_COLECCION
]);
let configuracionVersiculoInicio = {
    modo: MODO_VERSICULO_INICIO_NINGUNO,
    coleccionId: ''
};
// Lumina cuenta 76 libros en su canon interno: 73 del canon católico + 3 suplementarios.
const TOTAL_BIBLIA_LUMINA = 76;
let bibliaCompletaCelebrada = false;
let celebracionBibliaPendiente = false;
const CLAVE_EVENTO_BIBLIA_COMPLETA = "lumina_biblia_completa_evento_v1";
const CLAVE_CONTADOR_CELEBRACION_BIBLIA = "lumina_biblia_completa_contador_v1";
const PREFIJO_CLAVE_LUMINA = 'lumina_';
const NOMBRE_BD_PERSISTENCIA_LUMINA = 'lumina_persistencia';
const VERSION_BD_PERSISTENCIA_LUMINA = 1;
const STORE_BD_PERSISTENCIA_LUMINA = 'estado';
const VERSION_RESPALDO_LUMINA = 2;
const ESTADO_NUBE_LUMINA = {
    sinFirebase: 'Firebase no está disponible. Lumina sigue guardando todo localmente.',
    sinSesion: 'Sin sesión iniciada. Tus datos siguen guardados en este dispositivo.',
    conectando: 'Conectando con Google...',
    sincronizando: 'Sincronizando con la nube...',
    sincronizado: 'Sincronizado con la nube.',
    pendiente: 'Cambios pendientes de subir cuando haya conexión.',
    error: 'No se pudo completar la sincronización.'
};
let faseCelebracionBibliaActual = 1;
const TITULOS_CELEBRACION_BIBLIA = [
    "¡Misión cumplida!",
    "¡A profundizar!",
    "¡Nuevo comienzo!"
];
const MENSAJES_CELEBRACION_BIBLIA = [
    "¡Misión cumplida! Has caminado de la mano de la Tradición desde el Génesis hasta el Amén final. Ahora, dejá que la Palabra baje de la pantalla al corazón. Reiniciá tu lectura, invocá al Espíritu y dejate sorprender: Dios siempre tiene algo nuevo que decirte en el mismo versículo de siempre.",
    "La Palabra de Dios es un océano: has cruzado la superficie, ahora te toca bucear. No leas para terminar, leé para escuchar. Te invitamos a reiniciar este camino sin prisa, invocando al Espíritu para que cada versículo que hoy te es familiar, mañana te hable como si fuera la primera vez. La meta no es el libro, es el Encuentro.",
    "¿Has recorrido toda la Escritura! Pero recuerda: \"Desconocer la Escritura es desconocer a Cristo\". Que este final sea solo un nuevo comienzo. Te invitamos a volver al primer verso, ahora con un corazón más ancho, dejando que el Espíritu Santo sople vida sobre cada palabra que ya conocés, para que te transforme en lo que leés."
];
const CATEGORIAS_RESPALDO_LUMINA = [
    {
        id: 'progreso',
        titulo: 'Progreso de lectura',
        descripcion: 'Marcas de lectura y celebraciones del recorrido.',
        claves: [CLAVE_LEIDOS, CLAVE_LEIDOS_RESET_AT, CLAVE_EVENTO_BIBLIA_COMPLETA, CLAVE_CONTADOR_CELEBRACION_BIBLIA]
    },
    {
        id: 'notas',
        titulo: 'Notas personales',
        descripcion: 'Tus anotaciones y comentarios propios.',
        claves: [CLAVE_NOTAS]
    },
    {
        id: 'favoritos',
        titulo: 'Favoritos',
        descripcion: 'Versículos y comentarios guardados.',
        claves: [CLAVE_FAVORITOS]
    },
    {
        id: 'pasajes',
        titulo: 'Pasajes',
        descripcion: 'Capítulos o rangos bíblicos guardados.',
        claves: [CLAVE_PASAJES_GUARDADOS]
    },
    {
        id: 'colecciones',
        titulo: 'Colecciones',
        descripcion: 'Tus agrupaciones temáticas de versículos.',
        claves: [CLAVE_COLECCIONES_VERSICULOS, CLAVE_ULTIMA_COLECCION_VERSICULOS]
    },
    {
        id: 'lectio',
        titulo: 'Lectio Divina',
        descripcion: 'Tu cuaderno espiritual de Lectios.',
        claves: [CLAVE_LECTIO_DIVINA]
    },
    {
        id: 'busquedas',
        titulo: 'Búsquedas guardadas',
        descripcion: 'Tu historial reciente para retomar búsquedas rápido.',
        claves: [CLAVE_BUSQUEDAS_RECIENTES]
    },
    {
        id: 'preferencias',
        titulo: 'Preferencias y bienvenida',
        descripcion: 'Tema, concordancias, modos de lectura y versículo de entrada.',
        claves: [
            CLAVE_DARKMODE,
            CLAVE_CONCORDANCIA,
            CLAVE_MODO_DESIERTO,
            CLAVE_TEXTO_CORRIDO,
            CLAVE_VERSICULO_INICIO,
            CLAVE_CONFIG_VERSICULO_INICIO,
            CLAVE_VELOCIDAD_LECTURA,
            CLAVE_CONTINUAR_LECTURA,
            CLAVE_BIENVENIDA
        ]
    }
];
let persistenciaLuminaCache = new Map();
let persistenciaLuminaMeta = new Map();
let persistenciaLuminaInicializada = false;
let persistenciaLuminaUsaFallbackLocal = false;
let basePersistenciaLumina = null;
let contextoModalRespaldoLumina = null;
let accionRespaldoLuminaEnCurso = false;
let firebaseLumina = null;
let usuarioFirebaseLumina = null;
let unsubscribeAuthLumina = null;
let firebaseLuminaInicializado = false;
let sincronizacionNubeLuminaEnCurso = false;
let aplicandoDatosNubeLumina = false;
let temporizadorSincronizacionNubeLumina = null;
let ultimoEstadoNubeLumina = ESTADO_NUBE_LUMINA.sinSesion;
const TIMEOUT_OPERACION_NUBE_LUMINA = 30000;
const TIMEOUT_LECTURA_NUBE_LUMINA = 25000;
const TIMEOUT_ESCRITURA_NUBE_LUMINA = 60000;
const RUTA_FIRESTORE_NUBE_LUMINA = 'users/{uid}/lumina_estado/{clave}';
const PARAMETRO_COMPARTIR_LUMINA = 'compartir';
const TIPOS_COMPARTIDOS_LUMINA = {
    coleccion: 'coleccion',
    lectio: 'lectio'
};
const cambiosPendientesNubeLumina = new Map();
let promesaSincronizacionNubeLumina = null;
let revisionSesionNubeLumina = 0;
let reintentoNubeLumina = 0;
let ultimaSincronizacionNubeLumina = 0;
let sincronizacionSolicitadaNubeLumina = false;
// Esta preferencia solo indica si conviene restaurar Auth en este dispositivo.
const CLAVE_RESTAURAR_SESION_NUBE = 'lumina_nube_sesion_v1';
const CLAVE_PERFIL_ACTIVO_LUMINA = 'lumina_perfil_activo_v1';
const CLAVE_PROPIETARIO_PERFIL_LUMINA = '__lumina_owner_v1';
// Inmutable durante la vida de una pestaña: ninguna escritura pendiente
// puede cambiar de base porque otra pestaña seleccionó otro perfil.
const perfilLocalLumina = (() => {
    try {
        const p = localStorage.getItem(CLAVE_PERFIL_ACTIVO_LUMINA);
        if (typeof p === 'string' && p.startsWith('cuenta:') && p.length > 7 && p.length <= 135) return p;
    } catch (_) {}
    return 'legado';
})();
let propietarioPerfilLumina = null;
let perfilLuminaVerificado = false;
let promesaPerfilNubeLumina = null;
let uidPerfilNubeEnCurso = null;
let cambiandoPerfilLumina = false;
let hayPerfilLegadoSinVincularLumina = false;
const operacionesPerfilLumina = new Set();
const CLAVES_LOCALSTORAGE_DISPOSITIVO_LUMINA = new Set([
    'lumina_descarga_traducciones_offline_v1',
    'lumina_versiones_comparacion_v1',
    'lumina_versiones_comparacion_v2',
    CLAVE_RESTAURAR_SESION_NUBE,
    CLAVE_PERFIL_ACTIVO_LUMINA
]);
const CLAVES_SOLO_DISPOSITIVO_LUMINA = new Set([
    ...CLAVES_LOCALSTORAGE_DISPOSITIVO_LUMINA,
    CLAVE_VOZ_SELECCIONADA,
    CLAVE_ROTACION_VERSICULO_INICIO
]);
const dispositivoNubeLuminaId = (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function')
    ? crypto.randomUUID()
    : `lumina-${Date.now()}-${Math.random().toString(36).slice(2)}`;

function esClaveLuminaPersistible(clave) {
    return String(clave || '').startsWith(PREFIJO_CLAVE_LUMINA)
        && !CLAVES_LOCALSTORAGE_DISPOSITIVO_LUMINA.has(clave);
}

function esClaveLuminaSincronizable(clave) {
    return esClaveLuminaPersistible(clave) && !CLAVES_SOLO_DISPOSITIVO_LUMINA.has(clave);
}

function normalizarValorPersistencia(valor) {
    return typeof valor === 'string' ? valor : String(valor);
}

function obtenerMarcaTiempoPersistencia() {
    return new Date().toISOString();
}

function obtenerUpdatedAtPersistencia(clave) {
    return persistenciaLuminaMeta.get(clave) || '1970-01-01T00:00:00.000Z';
}

function actualizarMetaPersistencia(clave, updatedAt = obtenerMarcaTiempoPersistencia()) {
    if (!esClaveLuminaPersistible(clave)) return updatedAt;
    persistenciaLuminaMeta.set(clave, updatedAt);
    return updatedAt;
}

function compararFechasPersistencia(a, b) {
    const tiempoA = Date.parse(a || '') || 0;
    const tiempoB = Date.parse(b || '') || 0;
    return tiempoA - tiempoB;
}

function nombreBasePerfilLumina(perfil = perfilLocalLumina) {
    return perfil === 'legado' ? NOMBRE_BD_PERSISTENCIA_LUMINA
        : NOMBRE_BD_PERSISTENCIA_LUMINA + '_cuenta_' + encodeURIComponent(perfil.slice(7));
}

function prefijoFallbackPerfilLumina() {
    return perfilLocalLumina === 'legado' ? '' : 'lumina-perfil:' + encodeURIComponent(perfilLocalLumina.slice(7)) + ':';
}

function claveFallbackPerfilLumina(clave) {
    return prefijoFallbackPerfilLumina() + clave;
}

function obtenerEntradasLuminaLegadasLocalStorage() {
    const entradas = [];

    try {
        for (let i = 0; i < localStorage.length; i++) {
            const fisica = localStorage.key(i);
            const prefijo = prefijoFallbackPerfilLumina();
            if (!fisica || !fisica.startsWith(prefijo)) continue;
            const clave = fisica.slice(prefijo.length);
            if (!esClaveLuminaPersistible(clave)) continue;
            const valor = localStorage.getItem(fisica);
            if (valor !== null) {
                entradas.push([clave, valor]);
            }
        }
    } catch (error) {
        console.warn('No se pudieron leer los datos legados de localStorage:', error);
    }

    return entradas;
}

function limpiarEntradasLocalStorageLumina(claves = null) {
    const clavesObjetivo = Array.isArray(claves)
        ? claves.filter(esClaveLuminaPersistible)
        : obtenerEntradasLuminaLegadasLocalStorage().map(([clave]) => clave);

    clavesObjetivo.forEach(clave => {
        try {
            localStorage.removeItem(claveFallbackPerfilLumina(clave));
        } catch (_) {
            // Si el navegador bloquea localStorage, ya estamos usando caché en memoria.
        }
    });
}

function obtenerDefinicionCategoriaRespaldo(id) {
    return CATEGORIAS_RESPALDO_LUMINA.find(categoria => categoria.id === id) || null;
}

function obtenerClavesCategoriasRespaldo(categorias = []) {
    const claves = new Set();

    categorias.forEach(id => {
        const categoria = obtenerDefinicionCategoriaRespaldo(id);
        categoria?.claves.forEach(clave => claves.add(clave));
    });

    return Array.from(claves);
}

function obtenerCategoriasRespaldoPresentesEnMapa(mapa, categoriasExplicitas = []) {
    const explicitas = new Set(
        Array.isArray(categoriasExplicitas)
            ? categoriasExplicitas.filter(id => obtenerDefinicionCategoriaRespaldo(id))
            : []
    );

    return CATEGORIAS_RESPALDO_LUMINA
        .filter(categoria => explicitas.has(categoria.id) || categoria.claves.some(clave => mapa.has(clave)))
        .map(categoria => categoria.id);
}

function abrirBasePerfilLumina(nombre) {
    return new Promise((resolve, reject) => {
        const solicitud = indexedDB.open(nombre, VERSION_BD_PERSISTENCIA_LUMINA);
        solicitud.onupgradeneeded = () => {
            const db = solicitud.result;
            if (!db.objectStoreNames.contains(STORE_BD_PERSISTENCIA_LUMINA)) {
                db.createObjectStore(STORE_BD_PERSISTENCIA_LUMINA, { keyPath: 'key' });
            }
        };
        solicitud.onsuccess = () => resolve(solicitud.result);
        solicitud.onerror = () => reject(solicitud.error || new Error('No se pudo abrir IndexedDB'));
    });
}

let promesaBasePerfilLumina = null;
async function abrirBasePersistenciaLumina() {
    if (persistenciaLuminaUsaFallbackLocal || !('indexedDB' in window)) {
        throw new Error('IndexedDB no está disponible para este perfil');
    }
    if (basePersistenciaLumina) return basePersistenciaLumina;
    if (!promesaBasePerfilLumina) {
        promesaBasePerfilLumina = abrirBasePerfilLumina(nombreBasePerfilLumina())
            .then(db => { basePersistenciaLumina = db; return db; })
            .finally(() => { promesaBasePerfilLumina = null; });
    }
    return promesaBasePerfilLumina;
}

// La vinculación del perfil legado se resuelve dentro de una transacción
// readwrite: dos pestañas nunca pueden reclamarlo para distintos UIDs.
function propietarioEnBaseLumina(db, reclamarUid = null) {
    return new Promise((resolve,reject) => {
        const tx = db.transaction(STORE_BD_PERSISTENCIA_LUMINA, reclamarUid ? 'readwrite' : 'readonly');
        const store = tx.objectStore(STORE_BD_PERSISTENCIA_LUMINA);
        const req = store.get(CLAVE_PROPIETARIO_PERFIL_LUMINA);
        let propietario = null;
        req.onsuccess = () => {
            propietario = req.result?.value || null;
            if (!propietario && reclamarUid) {
                propietario = reclamarUid;
                store.put({key:CLAVE_PROPIETARIO_PERFIL_LUMINA,value:propietario});
            }
        };
        tx.oncomplete = () => resolve(propietario);
        tx.onerror = tx.onabort = () => reject(tx.error || new Error('No se pudo verificar el propietario local'));
    });
}

async function destinoPerfilCuentaLumina(uid) {
    if (perfilLocalLumina === 'legado') return 'cuenta:' + uid;
    const db = await abrirBasePerfilLumina(NOMBRE_BD_PERSISTENCIA_LUMINA);
    try {
        return await propietarioEnBaseLumina(db) === uid ? 'legado' : 'cuenta:' + uid;
    } finally { db.close(); }
}

async function comprobarPerfilLegadoPendienteLumina() {
    if (perfilLocalLumina === 'legado') return false;
    const db = await abrirBasePerfilLumina(NOMBRE_BD_PERSISTENCIA_LUMINA);
    try {
        if (await propietarioEnBaseLumina(db)) return false;
        return await new Promise((resolve,reject) => {
            const tx = db.transaction(STORE_BD_PERSISTENCIA_LUMINA,'readonly');
            const req = tx.objectStore(STORE_BD_PERSISTENCIA_LUMINA).count();
            req.onsuccess = () => resolve(req.result > 0);
            req.onerror = () => reject(req.error);
        });
    } finally { db.close(); }
}

async function abrirPerfilLocalAnteriorLumina() {
    if (perfilLocalLumina === 'legado') return;
    try {
        // Comprobar de nuevo: otra pestaña pudo haber vinculado el legado.
        if (!await comprobarPerfilLegadoPendienteLumina()) return;
        const aceptar = await confirmarLumina('Abrir datos locales anteriores',
            'Lumina cerrará la sesión de la cuenta actual y abrirá los datos locales que quedaron sin vincular. No se borrarán ni transferirán datos de ninguna cuenta.',
            {textoConfirmar:'Abrir datos locales',textoCancelar:'Cancelar'});
        if (!aceptar || !await comprobarPerfilLegadoPendienteLumina()) return;
        invalidarSesionPerfilLumina();
        if (firebaseLumina?.auth?.currentUser) await firebaseLumina.signOutGoogle();
        while (operacionesPerfilLumina.size) await Promise.allSettled([...operacionesPerfilLumina]);
        if (persistenciaLuminaUsaFallbackLocal) throw new Error('No se pudo confirmar el almacenamiento local');
        localStorage.setItem(CLAVE_PERFIL_ACTIVO_LUMINA,'legado');
        guardarPreferenciaRestaurarNubeLumina(null);
        window.location.reload();
    } catch (error) {
        console.warn('No se pudo abrir el perfil local anterior:',error);
        lanzarToast('No se cambió de perfil. Tus datos siguen guardados.');
    }
}

function seguirOperacionPerfilLumina(promesa) {
    operacionesPerfilLumina.add(promesa);
    promesa.then(() => operacionesPerfilLumina.delete(promesa), () => operacionesPerfilLumina.delete(promesa));
    return promesa;
}

async function obtenerEntradasPersistenciaLuminaDB() {
    const db = await abrirBasePersistenciaLumina();

    return new Promise((resolve, reject) => {
        const transaccion = db.transaction(STORE_BD_PERSISTENCIA_LUMINA, 'readonly');
        const store = transaccion.objectStore(STORE_BD_PERSISTENCIA_LUMINA);
        const solicitud = store.getAll();

        solicitud.onsuccess = () => {
            resolve(Array.isArray(solicitud.result) ? solicitud.result : []);
        };
        solicitud.onerror = () => reject(solicitud.error || new Error('No se pudieron leer los datos persistidos'));
        transaccion.onerror = () => reject(transaccion.error || solicitud.error || new Error('La lectura de IndexedDB falló'));
        transaccion.onabort = () => reject(transaccion.error || new Error('La lectura de IndexedDB fue cancelada'));
    });
}

function guardarEntradasPersistenciaLuminaDB(registros) {
    return seguirOperacionPerfilLumina(guardarEntradasPerfilLuminaDB(registros));
}

async function guardarEntradasPerfilLuminaDB(registros) {
    if (!Array.isArray(registros) || registros.length === 0) return;

    const db = await abrirBasePersistenciaLumina();

    return new Promise((resolve, reject) => {
        const transaccion = db.transaction(STORE_BD_PERSISTENCIA_LUMINA, 'readwrite');
        const store = transaccion.objectStore(STORE_BD_PERSISTENCIA_LUMINA);

        registros.forEach(({ key, value, updatedAt, deleted = false }) => {
            store.put({
                key,
                value: deleted ? null : normalizarValorPersistencia(value),
                deleted: Boolean(deleted),
                updatedAt: updatedAt || new Date().toISOString()
            });
        });

        transaccion.oncomplete = () => resolve(true);
        transaccion.onerror = () => reject(transaccion.error || new Error('No se pudieron guardar los datos en IndexedDB'));
        transaccion.onabort = () => reject(transaccion.error || new Error('La escritura en IndexedDB fue cancelada'));
    });
}

function eliminarClavesPersistenciaLuminaDB(claves) {
    return seguirOperacionPerfilLumina(eliminarClavesPerfilLuminaDB(claves));
}

async function eliminarClavesPerfilLuminaDB(claves) {
    if (!Array.isArray(claves) || claves.length === 0) return;

    const db = await abrirBasePersistenciaLumina();

    return new Promise((resolve, reject) => {
        const transaccion = db.transaction(STORE_BD_PERSISTENCIA_LUMINA, 'readwrite');
        const store = transaccion.objectStore(STORE_BD_PERSISTENCIA_LUMINA);

        claves.forEach(clave => store.delete(clave));

        transaccion.oncomplete = () => resolve(true);
        transaccion.onerror = () => reject(transaccion.error || new Error('No se pudieron eliminar datos de IndexedDB'));
        transaccion.onabort = () => reject(transaccion.error || new Error('La eliminación en IndexedDB fue cancelada'));
    });
}

async function vaciarPersistenciaLuminaDB() {
    const db = await abrirBasePersistenciaLumina();

    return new Promise((resolve, reject) => {
        const transaccion = db.transaction(STORE_BD_PERSISTENCIA_LUMINA, 'readwrite');
        const store = transaccion.objectStore(STORE_BD_PERSISTENCIA_LUMINA);
        const propietario = store.get(CLAVE_PROPIETARIO_PERFIL_LUMINA);
        propietario.onsuccess = () => {
            store.clear();
            // Restablecer un perfil no permite atribuirlo después a otra cuenta.
            if (propietario.result?.value) store.put(propietario.result);
        };

        transaccion.oncomplete = () => resolve(true);
        transaccion.onerror = () => reject(transaccion.error || new Error('No se pudo vaciar IndexedDB'));
        transaccion.onabort = () => reject(transaccion.error || new Error('El vaciado de IndexedDB fue cancelado'));
    });
}

async function inicializarPersistenciaLumina() {
    if (persistenciaLuminaInicializada) return;

    const entradasLegadas = obtenerEntradasLuminaLegadasLocalStorage();

    try {
        const registrosPersistidos = await obtenerEntradasPersistenciaLuminaDB();
        propietarioPerfilLumina = registrosPersistidos.find(e=>e.key===CLAVE_PROPIETARIO_PERFIL_LUMINA)?.value || null;

        const migradasAlDispositivo = [];
        registrosPersistidos.forEach(({ key, value, updatedAt, deleted }) => {
            // Recuperar preferencias que versiones anteriores migraron indebidamente.
            if (CLAVES_LOCALSTORAGE_DISPOSITIVO_LUMINA.has(key)) {
                try {
                    if (key !== CLAVE_RESTAURAR_SESION_NUBE && key !== CLAVE_PERFIL_ACTIVO_LUMINA && value != null && !deleted && localStorage.getItem(key) === null) {
                        localStorage.setItem(key, String(value));
                    }
                    migradasAlDispositivo.push(key);
                } catch (_) {}
                return;
            }
            if (!esClaveLuminaPersistible(key)) return;
            if (deleted) {
                actualizarMetaPersistencia(key, updatedAt || obtenerMarcaTiempoPersistencia());
            } else if (value !== null && typeof value !== 'undefined') {
                persistenciaLuminaCache.set(key, normalizarValorPersistencia(value));
                actualizarMetaPersistencia(key, updatedAt || obtenerMarcaTiempoPersistencia());
            }
        });
        if (migradasAlDispositivo.length) await eliminarClavesPersistenciaLuminaDB(migradasAlDispositivo);
        try {
            descargaTraduccionesSolicitada = localStorage.getItem(CLAVE_DESCARGA_TRADUCCIONES_OFFLINE) === 'true';
        } catch (_) {}

        const faltantesLegados = entradasLegadas.filter(([clave]) => !persistenciaLuminaMeta.has(clave));
        if (faltantesLegados.length > 0) {
            faltantesLegados.forEach(([clave, valor]) => {
                persistenciaLuminaCache.set(clave, valor);
                actualizarMetaPersistencia(clave);
            });

            await guardarEntradasPersistenciaLuminaDB(
                faltantesLegados.map(([key, value]) => ({
                    key,
                    value,
                    updatedAt: obtenerUpdatedAtPersistencia(key)
                }))
            );
        }

        limpiarEntradasLocalStorageLumina();
    } catch (error) {
        console.warn('Lumina no pudo inicializar IndexedDB; seguimos con localStorage como compatibilidad.', error);
        persistenciaLuminaUsaFallbackLocal = true;

        entradasLegadas.forEach(([clave, valor]) => {
            persistenciaLuminaCache.set(clave, valor);
            actualizarMetaPersistencia(clave);
        });
    }

    persistenciaLuminaInicializada = true;
    if (perfilLocalLumina !== 'legado') void comprobarPerfilLegadoPendienteLumina().then(existe => {
        hayPerfilLegadoSinVincularLumina = existe;
        actualizarUINubeLumina();
    }).catch(() => {});
}

function leerPersistencia(clave, fallback = null) {
    return persistenciaLuminaCache.has(clave) ? persistenciaLuminaCache.get(clave) : fallback;
}

// Registro de cambios por identidad estable. Las ausencias sin una acción
// explícita no significan borrado. Un agregado posterior puede rehabilitar
// un favorito o versículo eliminado previamente.
function idsElementosSincronizablesLumina(clave, valor) {
    const items = parsearJSONPersistencia(valor || '[]', []);
    const ids = new Set();
    if (!Array.isArray(items)) return ids;
    if (clave === CLAVE_FAVORITOS) {
        items.forEach(id => { if (typeof id === 'string') ids.add(id); });
    } else if (clave === CLAVE_COLECCIONES_VERSICULOS) {
        for (const item of items) {
            if (!item || typeof item.id !== 'string' || !item.id) continue;
            ids.add('c:' + item.id);
            for (const v of Array.isArray(item.versiculos) ? item.versiculos : []) {
                if (!v || !v.libro || !Number.isFinite(Number(v.capitulo)) || !Number.isFinite(Number(v.versiculo))) continue;
                ids.add('v:' + JSON.stringify([item.id, v.libro, Number(v.capitulo), Number(v.versiculo)]));
            }
        }
    }
    return ids;
}

function fusionarEventosElementosLumina(...valores) {
    const mapa = new Map();
    for (const valor of valores) {
        const eventos = parsearJSONPersistencia(valor || '[]', []);
        if (!Array.isArray(eventos)) continue;
        for (const e of eventos) {
            if (!e || ![CLAVE_FAVORITOS, CLAVE_COLECCIONES_VERSICULOS].includes(e.clave)
                || typeof e.id !== 'string' || !e.id || typeof e.eliminado !== 'boolean'
                || !Number.isFinite(Date.parse(e.fecha))) continue;
            const key = JSON.stringify([e.clave, e.id]);
            const previo = mapa.get(key);
            const fecha = new Date(e.fecha).toISOString();
            const comparacion = previo ? compararFechasPersistencia(fecha, previo.fecha) : 1;
            if (comparacion > 0 || (comparacion === 0 && e.eliminado && !previo.eliminado)) {
                mapa.set(key, {clave:e.clave,id:e.id,fecha,eliminado:e.eliminado});
            }
        }
    }
    return [...mapa.entries()].sort((a,b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0).map(([,e])=>e);
}

function calcularCambiosElementosLumina(clave, anterior, nuevo, fecha, valorPrevio) {
    if (![CLAVE_FAVORITOS, CLAVE_COLECCIONES_VERSICULOS].includes(clave)) return null;
    const antes = idsElementosSincronizablesLumina(clave, anterior);
    const despues = idsElementosSincronizablesLumina(clave, nuevo);
    const mapa = new Map(fusionarEventosElementosLumina(valorPrevio).map(e => [JSON.stringify([e.clave,e.id]),e]));
    const eventos = [];
    const registrar = (id, eliminado) => {
        const previo = mapa.get(JSON.stringify([clave,id]));
        const ms = Math.max(Date.parse(fecha) || Date.now(), previo ? Date.parse(previo.fecha) + 1 : 0);
        eventos.push({clave,id,fecha:new Date(ms).toISOString(),eliminado});
    };
    for (const id of antes) if (!despues.has(id)) registrar(id,true);
    for (const id of despues) if (!antes.has(id)) registrar(id,false);
    if (!eventos.length) return null;
    const valor = JSON.stringify(fusionarEventosElementosLumina(valorPrevio,JSON.stringify(eventos)));
    return valor;
}

function registrarCambiosElementosLumina(clave, anterior, nuevo, fecha) {
    const valor = calcularCambiosElementosLumina(clave, anterior, nuevo, fecha,
        leerPersistencia(CLAVE_EVENTOS_ELEMENTOS_NUBE, '[]'));
    if (!valor) return null;
    const updatedAt = actualizarMetaPersistencia(CLAVE_EVENTOS_ELEMENTOS_NUBE, fecha);
    persistenciaLuminaCache.set(CLAVE_EVENTOS_ELEMENTOS_NUBE, valor);
    encolarCambioNubeLumina({key:CLAVE_EVENTOS_ELEMENTOS_NUBE,value:valor,updatedAtLocal:updatedAt,deleted:false});
    return {key:CLAVE_EVENTOS_ELEMENTOS_NUBE,value:valor,updatedAt};
}

function filtrarElementosEliminadosLumina(entrada, eventos) {
    if (!entrada || entrada.deleted || ![CLAVE_FAVORITOS, CLAVE_COLECCIONES_VERSICULOS].includes(entrada.key)) return entrada;
    const eliminados = new Set(eventos.filter(e=>e.clave===entrada.key && e.eliminado).map(e=>e.id));
    if (!eliminados.size) return entrada;
    const items = parsearJSONPersistencia(entrada.value || '[]', []);
    if (!Array.isArray(items)) return entrada;
    const filtrados = entrada.key === CLAVE_FAVORITOS
        ? items.filter(id=>!eliminados.has(id))
        : items.filter(c=>!eliminados.has('c:'+c?.id)).map(c=>{
            if (!c || !Array.isArray(c.versiculos)) return c;
            const versiculos = c.versiculos.filter(v=>v && !eliminados.has('v:'+JSON.stringify([c.id,v.libro,Number(v.capitulo),Number(v.versiculo)])));
            return {...c,versiculos};
        });
    const value = JSON.stringify(filtrados);
    return value === entrada.value ? entrada : {...entrada,value};
}

function escribirPersistencia(clave, valor, updatedAt) {
    if (!esClaveLuminaPersistible(clave)) return Promise.resolve();

    const valorNormalizado = normalizarValorPersistencia(valor);
    if (updatedAt === undefined && persistenciaLuminaCache.get(clave) === valorNormalizado) return Promise.resolve();
    const updatedAtFinal = actualizarMetaPersistencia(clave, updatedAt || obtenerMarcaTiempoPersistencia());
    const marcaElementos = registrarCambiosElementosLumina(clave, persistenciaLuminaCache.get(clave), valorNormalizado, updatedAtFinal);
    persistenciaLuminaCache.set(clave, valorNormalizado);
    encolarCambioNubeLumina({ key: clave, value: valorNormalizado, updatedAtLocal: updatedAtFinal, deleted: false });

    if (persistenciaLuminaUsaFallbackLocal) {
        try {
            localStorage.setItem(claveFallbackPerfilLumina(clave), valorNormalizado);
            if (marcaElementos) localStorage.setItem(claveFallbackPerfilLumina(marcaElementos.key), marcaElementos.value);
        } catch (error) {
            console.error(`Lumina no pudo guardar ${clave} en localStorage:`, error);
        }
        return Promise.resolve();
    }

    limpiarEntradasLocalStorageLumina([clave]);
    return guardarEntradasPersistenciaLuminaDB([{ key: clave, value: valorNormalizado, updatedAt: updatedAtFinal }, ...(marcaElementos ? [marcaElementos] : [])]).catch(error => {
        console.error(`Lumina no pudo guardar ${clave} en IndexedDB. Volvemos a localStorage para no perder el dato.`, error);
        persistenciaLuminaUsaFallbackLocal = true;

        try {
            localStorage.setItem(claveFallbackPerfilLumina(clave), valorNormalizado);
            if (marcaElementos) localStorage.setItem(claveFallbackPerfilLumina(marcaElementos.key), marcaElementos.value);
        } catch (fallbackError) {
            console.error(`Lumina tampoco pudo guardar ${clave} en localStorage:`, fallbackError);
        }
    });
}

function eliminarPersistencia(clave, updatedAt = obtenerMarcaTiempoPersistencia()) {
    if (!esClaveLuminaPersistible(clave)) return Promise.resolve();

    const updatedAtFinal = actualizarMetaPersistencia(clave, updatedAt);
    const marcaElementos = registrarCambiosElementosLumina(clave, persistenciaLuminaCache.get(clave), null, updatedAtFinal);
    persistenciaLuminaCache.delete(clave);
    encolarCambioNubeLumina({ key: clave, value: null, updatedAtLocal: updatedAtFinal, deleted: true });

    if (persistenciaLuminaUsaFallbackLocal) {
        try {
            localStorage.removeItem(claveFallbackPerfilLumina(clave));
            if (marcaElementos) localStorage.setItem(claveFallbackPerfilLumina(marcaElementos.key), marcaElementos.value);
        } catch (error) {
            console.error(`Lumina no pudo eliminar ${clave} de localStorage:`, error);
        }
        return Promise.resolve();
    }

    limpiarEntradasLocalStorageLumina([clave]);
    return guardarEntradasPersistenciaLuminaDB([{key: clave, value: null, deleted: true, updatedAt: updatedAtFinal}, ...(marcaElementos ? [marcaElementos] : [])]).catch(error => {
        console.error(`Lumina no pudo eliminar ${clave} de IndexedDB. Intentamos retirarlo de localStorage.`, error);
        persistenciaLuminaUsaFallbackLocal = true;

        try {
            localStorage.removeItem(claveFallbackPerfilLumina(clave));
            if (marcaElementos) localStorage.setItem(claveFallbackPerfilLumina(marcaElementos.key), marcaElementos.value);
        } catch (fallbackError) {
            console.error(`Lumina tampoco pudo eliminar ${clave} de localStorage:`, fallbackError);
        }
    });
}

function obtenerMapaPersistenciaLuminaActual() {
    return new Map(
        [...persistenciaLuminaCache.entries()]
            .filter(([clave]) => esClaveLuminaPersistible(clave))
    );
}

// Preparar el lote completo, incluidas las marcas de borrado, sin cambiar la
// vista ni la cola remota hasta que la transacción del perfil haya terminado.
async function guardarLotePerfilLumina(cambios) {
    if (!cambios.length) return;
    if (cambiandoPerfilLumina) throw new Error('Cambio de perfil en curso');
    const updatedAt = obtenerMarcaTiempoPersistencia();
    const anterior = leerPersistencia(CLAVE_EVENTOS_ELEMENTOS_NUBE, '[]');
    let eventos = anterior;
    const registros = cambios.map(([key, value]) => {
        eventos = calcularCambiosElementosLumina(key, persistenciaLuminaCache.get(key), value, updatedAt, eventos) || eventos;
        return {key, value, updatedAt, deleted: value === null};
    });
    if (eventos !== anterior) registros.push({key: CLAVE_EVENTOS_ELEMENTOS_NUBE, value: eventos, updatedAt});

    if (persistenciaLuminaUsaFallbackLocal) {
        const previos = new Map();
        try {
            for (const {key,value,deleted} of registros) {
                const destino = claveFallbackPerfilLumina(key);
                previos.set(destino, localStorage.getItem(destino));
                if (deleted) localStorage.removeItem(destino);
                else localStorage.setItem(destino, value);
            }
        } catch (error) {
            for (const [key,value] of [...previos].reverse()) {
                if (localStorage.getItem(key) === value) continue;
                if (value === null) localStorage.removeItem(key);
                else localStorage.setItem(key, value);
            }
            throw error;
        }
    } else {
        await guardarEntradasPersistenciaLuminaDB(registros);
        limpiarEntradasLocalStorageLumina(registros.map(r => r.key));
    }
    for (const {key,value,deleted = false} of registros) {
        if (deleted) persistenciaLuminaCache.delete(key);
        else persistenciaLuminaCache.set(key, value);
        actualizarMetaPersistencia(key, updatedAt);
        encolarCambioNubeLumina({key, value, deleted, updatedAtLocal: updatedAt});
    }
}

async function reemplazarPersistenciaPorCategorias(mapaEntradas, categoriasSeleccionadas) {
    const claves = obtenerClavesCategoriasRespaldo(categoriasSeleccionadas);
    await guardarLotePerfilLumina(claves.map(key => [key, mapaEntradas.get(key) ?? null]));
}

async function fusionarPersistenciaPorCategorias(mapaEntradas, categoriasSeleccionadas) {
    const clavesSeleccionadas = obtenerClavesCategoriasRespaldo(categoriasSeleccionadas);
    const cambios = [];

    clavesSeleccionadas.forEach(clave => {
        if (!mapaEntradas.has(clave)) return;

        const valorImportado = normalizarValorPersistencia(mapaEntradas.get(clave));
        const existeLocal = persistenciaLuminaCache.has(clave);
        const valorLocal = existeLocal ? persistenciaLuminaCache.get(clave) : null;
        let valorFinal = null;

        if (clavePersistenciaUsaFusion(clave)) {
            valorFinal = fusionarValorPersistenciaLumina(clave, valorLocal, valorImportado);
        } else if (!existeLocal) {
            valorFinal = valorImportado;
        }

        if (valorFinal === null || typeof valorFinal === 'undefined') return;

        const valorNormalizado = normalizarValorPersistencia(valorFinal);
        if (existeLocal && String(valorLocal ?? '') === valorNormalizado) return;

        cambios.push([clave, valorNormalizado]);
    });

    await guardarLotePerfilLumina(cambios);
    return cambios.length;
}

async function vaciarPersistenciaLuminaCompleta() {
    revisionSesionNubeLumina++;
    perfilLuminaVerificado = false;
    usuarioFirebaseLumina = null;
    clearTimeout(temporizadorSincronizacionNubeLumina);
    if (firebaseLumina?.signOutGoogle) await firebaseLumina.signOutGoogle();
    usuarioFirebaseLumina = null;
    guardarPreferenciaRestaurarNubeLumina(null);
    persistenciaLuminaCache.clear();
    persistenciaLuminaMeta.clear();
    cambiosPendientesNubeLumina.clear();
    limpiarEntradasLocalStorageLumina();
    for (const clave of CLAVES_LOCALSTORAGE_DISPOSITIVO_LUMINA) {
        if (clave === CLAVE_RESTAURAR_SESION_NUBE || clave === CLAVE_PERFIL_ACTIVO_LUMINA) continue;
        try { localStorage.removeItem(clave); } catch (_) {}
    }

    if (persistenciaLuminaUsaFallbackLocal) {
        return;
    }

    await vaciarPersistenciaLuminaDB();
}

function cargarNotasPersonales() {
    try {
        const datos = JSON.parse(leerPersistencia(CLAVE_NOTAS, '{}'));
        notasPersonales = datos && typeof datos === 'object' && !Array.isArray(datos) ? datos : {};
    } catch (error) {
        console.warn('Lumina: las notas almacenadas no se pudieron interpretar.', error);
        notasPersonales = {};
    }
}

function cargarLeidos() {
    try {
        const datos = JSON.parse(leerPersistencia(CLAVE_LEIDOS, '[]'));
        leidos = new Set(Array.isArray(datos) ? datos.filter(item => typeof item === 'string') : []);
    } catch (error) {
        console.warn('Lumina: el progreso almacenado no se pudo interpretar.', error);
        leidos = new Set();
    }
    limpiarMarcasLeidoNoLeibles();
}

function guardarLeidos() {
    escribirPersistencia(CLAVE_LEIDOS, JSON.stringify(Array.from(leidos)));
}

function normalizarVersiculoInicio(data) {
    if (!data || typeof data !== 'object') return null;

    const libro = resolverNombreLibroBiblico(data.libro);
    const capitulo = Number(data.capitulo);
    const versiculo = Number(data.versiculo);
    const texto = String(data.texto || '').trim();

    if (!libro || !Number.isFinite(capitulo) || capitulo <= 0 || !Number.isFinite(versiculo) || versiculo <= 0 || !texto) {
        return null;
    }

    return {
        libro,
        capitulo,
        versiculo,
        texto
    };
}

function cargarVersiculoInicioGuardado() {
    try {
        versiculoInicioGuardado = normalizarVersiculoInicio(JSON.parse(leerPersistencia(CLAVE_VERSICULO_INICIO, 'null')));
    } catch (_) {
        versiculoInicioGuardado = null;
    }
}

function guardarVersiculoInicioGuardado() {
    if (!versiculoInicioGuardado) {
        eliminarPersistencia(CLAVE_VERSICULO_INICIO);
        return;
    }

    escribirPersistencia(CLAVE_VERSICULO_INICIO, JSON.stringify(versiculoInicioGuardado));
}

function normalizarConfiguracionVersiculoInicio(data) {
    if (!data || typeof data !== 'object') {
        return {
            modo: versiculoInicioGuardado ? MODO_VERSICULO_INICIO_FIJO : MODO_VERSICULO_INICIO_NINGUNO,
            coleccionId: ''
        };
    }

    const modo = MODOS_VERSICULO_INICIO_VALIDOS.has(data.modo)
        ? data.modo
        : (versiculoInicioGuardado ? MODO_VERSICULO_INICIO_FIJO : MODO_VERSICULO_INICIO_NINGUNO);
    const coleccionId = String(data.coleccionId || '').trim();

    return {
        modo,
        coleccionId
    };
}

function cargarConfiguracionVersiculoInicio() {
    try {
        configuracionVersiculoInicio = normalizarConfiguracionVersiculoInicio(
            JSON.parse(leerPersistencia(CLAVE_CONFIG_VERSICULO_INICIO, 'null'))
        );
    } catch (_) {
        configuracionVersiculoInicio = normalizarConfiguracionVersiculoInicio(null);
    }
}

function guardarConfiguracionVersiculoInicio() {
    escribirPersistencia(CLAVE_CONFIG_VERSICULO_INICIO, JSON.stringify(configuracionVersiculoInicio));
}

function obtenerClaveRotacionVersiculoInicio(item) {
    if (!item) return '';
    return obtenerClaveVersiculoColeccion(item.libro, item.capitulo, item.versiculo);
}

function leerEstadoRotacionVersiculoInicio() {
    try {
        const estado = JSON.parse(leerPersistencia(CLAVE_ROTACION_VERSICULO_INICIO, '{}'));
        return estado && typeof estado === 'object' ? estado : {};
    } catch (_) {
        return {};
    }
}

function elegirEntradaRotativaVersiculoInicio(entradas, fuenteId) {
    if (!Array.isArray(entradas) || entradas.length === 0) return null;

    const entradasOrdenadas = ordenarVersiculosColeccionSegunBiblia(entradas);
    const estadoRotacion = leerEstadoRotacionVersiculoInicio();
    const ultimaClave = estadoRotacion[fuenteId] || '';
    const ultimoIndice = entradasOrdenadas.findIndex(item => obtenerClaveRotacionVersiculoInicio(item) === ultimaClave);
    const siguienteIndice = ultimoIndice >= 0 ? (ultimoIndice + 1) % entradasOrdenadas.length : 0;
    const elegida = entradasOrdenadas[siguienteIndice];

    estadoRotacion[fuenteId] = obtenerClaveRotacionVersiculoInicio(elegida);
    escribirPersistencia(CLAVE_ROTACION_VERSICULO_INICIO, JSON.stringify(estadoRotacion));

    return elegida;
}

function crearEntradaVersiculoInicio(libro, capitulo, versiculo, texto = '') {
    const textoFuente = obtenerTextoReferenciaBiblica(libro, capitulo, versiculo)
        || bibleContent?.[libro]?.[String(capitulo)]?.[String(versiculo)]
        || bibleContent?.[libro]?.[capitulo]?.[versiculo]
        || texto;
    const textoLimpio = String(textoFuente || '').trim();
    const entrada = normalizarVersiculoInicio({ libro, capitulo, versiculo, texto: textoLimpio });
    return entrada;
}

function contarFavoritosDeVersiculos() {
    let total = 0;

    for (const key of favoritos) {
        if (parsearClaveFavoritoVersiculo(key)) total++;
    }

    return total;
}

function obtenerVersiculosFavoritosParaInicio() {
    const entradas = [];

    for (const key of favoritos) {
        const favoritoVersiculo = parsearClaveFavoritoVersiculo(key);
        if (!favoritoVersiculo) continue;

        const texto = obtenerTextoFavoritoVersiculo(
            favoritoVersiculo.libro,
            favoritoVersiculo.capitulo,
            favoritoVersiculo.versiculo
        );
        const entrada = crearEntradaVersiculoInicio(
            favoritoVersiculo.libro,
            favoritoVersiculo.capitulo,
            favoritoVersiculo.versiculo,
            texto
        );

        if (entrada) entradas.push(entrada);
    }

    return ordenarVersiculosColeccionSegunBiblia(entradas);
}

function contarVersiculosColeccionParaInicio(coleccionId) {
    const coleccion = obtenerColeccionVersiculosPorId(coleccionId);
    return Array.isArray(coleccion?.versiculos) ? coleccion.versiculos.length : 0;
}

function hayCandidatosPotencialesVersiculoInicio() {
    const modo = configuracionVersiculoInicio.modo;

    if (modo === MODO_VERSICULO_INICIO_NINGUNO) return false;
    if (modo === MODO_VERSICULO_INICIO_FIJO) return !!versiculoInicioGuardado;
    if (modo === MODO_VERSICULO_INICIO_FAVORITOS) return contarFavoritosDeVersiculos() > 0;
    if (modo === MODO_VERSICULO_INICIO_COLECCION) {
        return contarVersiculosColeccionParaInicio(configuracionVersiculoInicio.coleccionId) > 0;
    }

    return false;
}

function versiculoInicioNecesitaBibliaCargada() {
    if (datosBibliaCargados) return false;

    const modo = configuracionVersiculoInicio.modo;

    if (modo === MODO_VERSICULO_INICIO_FAVORITOS) {
        return contarFavoritosDeVersiculos() > 0;
    }

    if (modo === MODO_VERSICULO_INICIO_COLECCION) {
        const coleccion = obtenerColeccionVersiculosPorId(configuracionVersiculoInicio.coleccionId);
        return Array.isArray(coleccion?.versiculos)
            && coleccion.versiculos.some(item => !String(item?.texto || '').trim());
    }

    return false;
}

async function prepararContenidoVersiculoInicio({ mostrar = false } = {}) {
    if (!versiculoInicioNecesitaBibliaCargada()) return true;

    if (!promesaPrepararVersiculoInicio) {
        promesaPrepararVersiculoInicio = asegurarBibliaCargada({
            mostrar,
            mensaje: 'Cargando tu Palabra de bienvenida...'
        })
            .then(ok => {
                if (ok) {
                    versiculoInicioActual = null;
                    versiculoInicioMostradoEnModal = null;
                }
                return ok;
            })
            .finally(() => {
                promesaPrepararVersiculoInicio = null;
            });
    }

    const ok = await promesaPrepararVersiculoInicio;
    actualizarControlesVersiculoInicio();
    return ok;
}

function obtenerVersiculosColeccionParaInicio(coleccionId) {
    const coleccion = obtenerColeccionVersiculosPorId(coleccionId);
    if (!coleccion) return [];

    return obtenerVersiculosColeccionOrdenados(coleccion)
        .map(item => crearEntradaVersiculoInicio(item.libro, item.capitulo, item.versiculo, item.texto))
        .filter(Boolean);
}

function obtenerCandidatosVersiculoInicio() {
    const modo = configuracionVersiculoInicio.modo;

    if (modo === MODO_VERSICULO_INICIO_NINGUNO) return [];
    if (modo === MODO_VERSICULO_INICIO_FIJO) return versiculoInicioGuardado ? [versiculoInicioGuardado] : [];
    if (modo === MODO_VERSICULO_INICIO_FAVORITOS) return obtenerVersiculosFavoritosParaInicio();
    if (modo === MODO_VERSICULO_INICIO_COLECCION) {
        return obtenerVersiculosColeccionParaInicio(configuracionVersiculoInicio.coleccionId);
    }

    return [];
}

function prepararVersiculoInicioActual() {
    const modo = configuracionVersiculoInicio.modo;
    const candidatos = obtenerCandidatosVersiculoInicio();

    if (candidatos.length === 0) {
        versiculoInicioActual = null;
        versiculoInicioMostradoEnModal = null;
        return null;
    }

    if (modo === MODO_VERSICULO_INICIO_FAVORITOS) {
        versiculoInicioActual = elegirEntradaRotativaVersiculoInicio(candidatos, 'favoritos');
        return versiculoInicioActual;
    }

    if (modo === MODO_VERSICULO_INICIO_COLECCION) {
        versiculoInicioActual = elegirEntradaRotativaVersiculoInicio(candidatos, `coleccion:${configuracionVersiculoInicio.coleccionId}`);
        return versiculoInicioActual;
    }

    versiculoInicioActual = candidatos[0];
    return versiculoInicioActual;
}

function obtenerVersiculoInicioActivo() {
    return versiculoInicioActual || prepararVersiculoInicioActual();
}

function fijarVersiculoInicioMostradoEnModal(versiculoInicio) {
    versiculoInicioMostradoEnModal = normalizarVersiculoInicio(versiculoInicio);
    return versiculoInicioMostradoEnModal;
}

function obtenerVersiculoInicioMostradoEnModal() {
    return versiculoInicioMostradoEnModal || obtenerVersiculoInicioActivo();
}

function esVersiculoInicio(libro, capitulo, versiculo) {
    if (configuracionVersiculoInicio.modo !== MODO_VERSICULO_INICIO_FIJO || !versiculoInicioGuardado) return false;

    return versiculoInicioGuardado.libro === libro
        && Number(versiculoInicioGuardado.capitulo) === Number(capitulo)
        && Number(versiculoInicioGuardado.versiculo) === Number(versiculo);
}

function obtenerNodosVersiculoInicio(libro, capitulo, versiculo) {
    const identificador = `${libro}_${capitulo}_${versiculo}`;
    return Array.from(document.querySelectorAll(`[data-versiculo-inicio="${identificador}"]`));
}

function actualizarBotonVersiculoInicioUI(libro, capitulo, versiculo) {
    const activo = esVersiculoInicio(libro, capitulo, versiculo);
    const titulo = activo ? 'Quitar versículo de bienvenida' : 'Usar como versículo de bienvenida';
    const label = activo
        ? `Quitar ${formatearReferenciaCompartida(libro, capitulo, versiculo)} como versículo de bienvenida`
        : `Usar ${formatearReferenciaCompartida(libro, capitulo, versiculo)} como versículo de bienvenida`;

    obtenerNodosVersiculoInicio(libro, capitulo, versiculo).forEach(btn => {
        btn.classList.toggle('activa', activo);
        btn.setAttribute('title', titulo);
        btn.setAttribute('aria-label', label);
        btn.setAttribute('aria-pressed', activo ? 'true' : 'false');
    });
}

function refrescarBotonesVersiculoInicio() {
    document.querySelectorAll('[data-versiculo-inicio]').forEach(btn => {
        const { libroVersiculoInicio, capituloVersiculoInicio, versiculoVersiculoInicio } = btn.dataset;
        if (!libroVersiculoInicio) return;
        actualizarBotonVersiculoInicioUI(
            libroVersiculoInicio,
            Number(capituloVersiculoInicio),
            Number(versiculoVersiculoInicio)
        );
    });
}
// Fuera del prefijo sincronizable y de las copias. Cada perfil y versículo
// conserva su propia edición, incluso después de cerrar la pestaña.
function borradorLocalLumina(id, datos) {
    const key = 'pwa:lumina:borrador:1:' + JSON.stringify([perfilLocalLumina,id]);
    try {
        if (datos === undefined) return JSON.parse(localStorage.getItem(key));
        if (datos === null) localStorage.removeItem(key);
        else localStorage.setItem(key,JSON.stringify(datos));
    } catch {
        lanzarToast('No se pudo acceder al borrador local. Conservá esta pantalla abierta.');
    }
}

async function guardarNota(libro, capitulo, versiculo, texto) {
    const key = obtenerClaveNotaPersonal(libro, capitulo, versiculo);
    const copia = {...notasPersonales, [key]: [...(notasPersonales[key] || []),
        { id: generarIdNotaPersonal(), texto, fecha: new Date().toLocaleString() }]};
    try {
        await guardarLotePerfilLumina([[CLAVE_NOTAS, JSON.stringify(copia)]]);
    } catch {
        lanzarToast('No se pudo guardar la nota. Se conserva el texto.');
        return false;
    }
    notasPersonales = copia;
    if (notaEnEdicion?.key === key) notaEnEdicion = null;
    // --- EFECTO DE SONIDO ---
    const sonido = document.getElementById('sonido-guardar');
    if (sonido) {
        sonido.currentTime = 0;
        sonido.play().catch(error => console.log("El navegador bloqueó el audio inicial:", error));
    }

    // --- NOTIFICACIÓN VISUAL (TOAST) ---
    lanzarToast("Nota guardada en el pergamino");

    mostrarNotasPersonales(libro, capitulo, versiculo);
    return true;
}

function detenerAudioCelebracion(audio) {
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
}

function detenerAudiosCelebracion() {
    detenerAudioCelebracion(document.getElementById('audio-celebracion-biblia'));
    detenerAudioCelebracion(document.getElementById('audio-celebracion-libro'));
}

function reproducirAudioCelebracion(audioId) {
    detenerAudiosCelebracion();
    const audio = document.getElementById(audioId);
    if (!audio) return;
    audio.currentTime = 0;
    audio.play().catch(error => console.log("El navegador bloqueó el audio de celebración:", error));
}

// Función auxiliar para el Toast
function lanzarToast(mensaje) {
    const toast = document.getElementById('toast-confirmacion');
    toast.querySelector('span').textContent = mensaje;
    toast.classList.remove('hidden', 'opacity-0');

    setTimeout(() => {
        toast.classList.add('opacity-0');
        setTimeout(() => toast.classList.add('hidden'), 500);
    }, 2500);
}

let dialogoLuminaActual = null;

function asegurarDialogoLumina() {
    let modal = document.getElementById('modal-dialogo-lumina');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'modal-dialogo-lumina';
    modal.className = 'modal-dialogo-lumina hidden';
    modal.innerHTML = `
        <div class="dialogo-lumina-card" role="dialog" aria-modal="true" aria-labelledby="dialogo-lumina-titulo" aria-describedby="dialogo-lumina-mensaje" onclick="event.stopPropagation()">
            <p class="dialogo-lumina-eyebrow">Lumina</p>
            <h3 id="dialogo-lumina-titulo" class="dialogo-lumina-titulo"></h3>
            <p id="dialogo-lumina-mensaje" class="dialogo-lumina-mensaje"></p>
            <label class="dialogo-lumina-campo hidden">
                <span class="dialogo-lumina-label"></span>
                <input type="text" class="dialogo-lumina-input">
                <textarea class="dialogo-lumina-textarea" rows="4"></textarea>
            </label>
            <div class="dialogo-lumina-acciones">
                <button type="button" class="dialogo-lumina-btn dialogo-lumina-cancelar">Cancelar</button>
                <button type="button" class="dialogo-lumina-btn dialogo-lumina-confirmar">Aceptar</button>
            </div>
        </div>
    `;

    modal.addEventListener('click', () => cerrarDialogoLumina(null));
    modal.querySelector('.dialogo-lumina-cancelar')?.addEventListener('click', () => cerrarDialogoLumina(null));
    modal.querySelector('.dialogo-lumina-confirmar')?.addEventListener('click', () => confirmarDialogoLumina());
    modal.querySelector('.dialogo-lumina-input')?.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            confirmarDialogoLumina();
        }
    });

    document.addEventListener('keydown', (event) => {
        const dialogo = document.getElementById('modal-dialogo-lumina');
        if (!dialogo || dialogo.classList.contains('hidden')) return;

        if (event.key === 'Escape') {
            event.preventDefault();
            cerrarDialogoLumina(null);
        }
    });

    document.body.appendChild(modal);
    return modal;
}

function cerrarDialogoLumina(valor) {
    const modal = document.getElementById('modal-dialogo-lumina');
    if (modal) modal.classList.add('hidden');
    document.body.classList.remove('dialogo-lumina-abierto');

    const estado = dialogoLuminaActual;
    dialogoLuminaActual = null;

    if (estado?.focoPrevio?.focus) {
        requestAnimationFrame(() => estado.focoPrevio.focus());
    }

    estado?.resolver?.(valor);
}

function confirmarDialogoLumina() {
    if (!dialogoLuminaActual) return;

    const modal = document.getElementById('modal-dialogo-lumina');
    if (dialogoLuminaActual.tipo === 'prompt') {
        const campo = dialogoLuminaActual.multilinea
            ? modal?.querySelector('.dialogo-lumina-textarea')
            : modal?.querySelector('.dialogo-lumina-input');
        cerrarDialogoLumina(String(campo?.value || ''));
        return;
    }

    cerrarDialogoLumina(true);
}

function mostrarDialogoLumina(opciones = {}) {
    const modal = asegurarDialogoLumina();
    if (dialogoLuminaActual?.resolver) {
        dialogoLuminaActual.resolver(null);
    }

    const tipo = opciones.tipo || 'alerta';
    const esPrompt = tipo === 'prompt';
    const esConfirmacion = tipo === 'confirmar';
    const multilinea = opciones.multilinea === true;
    const titulo = opciones.titulo || 'Lumina';
    const mensaje = opciones.mensaje || '';
    const etiqueta = opciones.etiqueta || 'Mensaje';
    const textoConfirmar = opciones.textoConfirmar || (esConfirmacion ? 'Aceptar' : 'Entendido');
    const textoCancelar = opciones.textoCancelar || 'Cancelar';

    const tituloNodo = modal.querySelector('.dialogo-lumina-titulo');
    const mensajeNodo = modal.querySelector('.dialogo-lumina-mensaje');
    const campoWrap = modal.querySelector('.dialogo-lumina-campo');
    const labelNodo = modal.querySelector('.dialogo-lumina-label');
    const input = modal.querySelector('.dialogo-lumina-input');
    const textarea = modal.querySelector('.dialogo-lumina-textarea');
    const cancelar = modal.querySelector('.dialogo-lumina-cancelar');
    const confirmar = modal.querySelector('.dialogo-lumina-confirmar');

    tituloNodo.textContent = titulo;
    mensajeNodo.textContent = mensaje;
    campoWrap.classList.toggle('hidden', !esPrompt);
    labelNodo.textContent = etiqueta;
    input.classList.toggle('hidden', !esPrompt || multilinea);
    textarea.classList.toggle('hidden', !esPrompt || !multilinea);
    cancelar.hidden = !esConfirmacion && !esPrompt;
    cancelar.textContent = textoCancelar;
    confirmar.textContent = textoConfirmar;
    confirmar.classList.toggle('dialogo-lumina-confirmar-peligro', opciones.peligro === true);

    const campoActivo = multilinea ? textarea : input;
    input.value = '';
    textarea.value = '';
    input.removeAttribute('maxlength');
    textarea.removeAttribute('maxlength');
    input.placeholder = '';
    textarea.placeholder = '';

    if (esPrompt) {
        campoActivo.value = opciones.valorInicial || '';
        campoActivo.placeholder = opciones.placeholder || '';
        if (opciones.maxLength) campoActivo.setAttribute('maxlength', String(opciones.maxLength));
    }

    modal.classList.remove('hidden');
    document.body.classList.add('dialogo-lumina-abierto');

    return new Promise(resolve => {
        dialogoLuminaActual = {
            resolver: resolve,
            tipo,
            multilinea,
            focoPrevio: document.activeElement
        };

        requestAnimationFrame(() => {
            if (esPrompt) campoActivo.focus();
            else confirmar.focus();
        });
    });
}

function mostrarAlertaLumina(titulo, mensaje, opciones = {}) {
    return mostrarDialogoLumina({
        ...opciones,
        tipo: 'alerta',
        titulo,
        mensaje,
        textoConfirmar: opciones.textoConfirmar || 'Entendido'
    });
}

async function confirmarLumina(titulo, mensaje, opciones = {}) {
    const resultado = await mostrarDialogoLumina({
        ...opciones,
        tipo: 'confirmar',
        titulo,
        mensaje,
        textoConfirmar: opciones.textoConfirmar || 'Aceptar',
        textoCancelar: opciones.textoCancelar || 'Cancelar'
    });
    return resultado === true;
}

function pedirTextoLumina(titulo, mensaje, opciones = {}) {
    return mostrarDialogoLumina({
        ...opciones,
        tipo: 'prompt',
        titulo,
        mensaje,
        textoConfirmar: opciones.textoConfirmar || 'Aceptar',
        textoCancelar: opciones.textoCancelar || 'Cancelar'
    });
}

function avisarLecturaVozAltaNoDisponible() {
    mostrarAlertaLumina('Lectura en voz alta', 'Tu navegador no admite lectura en voz alta.');
}

function obtenerSaludoVersiculoInicio(fecha = new Date()) {
    const hora = fecha.getHours();

    if (hora >= 5 && hora < 11) {
        return {
            titulo: '¡Muy bendecida mañana!',
            detalle: 'Que la Palabra encienda con suavidad el primer tramo del día.'
        };
    }

    if (hora >= 11 && hora < 14) {
        return {
            titulo: '¡Muy bendecido mediodía!',
            detalle: 'Que esta pausa vuelva a ordenar el corazón en torno a lo esencial.'
        };
    }

    if (hora >= 14 && hora < 19) {
        return {
            titulo: '¡Muy bendecida tarde!',
            detalle: 'Que la luz de esta Palabra acompañe lo que todavía queda por entregar.'
        };
    }

    if (hora >= 19) {
        return {
            titulo: '¡Muy bendecida noche!',
            detalle: 'Que el día descanse en manos de Dios y esta Palabra te regale paz.'
        };
    }

    return {
        titulo: '¡Muy bendecida madrugada!',
        detalle: 'Que en el silencio también encuentres una lámpara encendida.'
    };
}

function renderizarModalVersiculoInicio(versiculoInicioPreparado = null) {
    const referencia = document.getElementById('versiculo-inicio-referencia');
    const texto = document.getElementById('versiculo-inicio-texto');
    const saludo = document.getElementById('versiculo-inicio-saludo');
    const detalleSaludo = document.getElementById('versiculo-inicio-saludo-detalle');
    const versiculoInicio = fijarVersiculoInicioMostradoEnModal(versiculoInicioPreparado || obtenerVersiculoInicioActivo());
    if (!referencia || !texto || !versiculoInicio) return;

    const saludoInicio = obtenerSaludoVersiculoInicio();
    if (saludo) saludo.textContent = saludoInicio.titulo;
    if (detalleSaludo) detalleSaludo.textContent = saludoInicio.detalle;

    referencia.textContent = formatearReferenciaCompartida(
        versiculoInicio.libro,
        versiculoInicio.capitulo,
        versiculoInicio.versiculo
    );
    texto.textContent = versiculoInicio.texto;
}

async function abrirModalVersiculoInicio() {
    if (versiculoInicioMostradoEnSesion) return;

    const modal = document.getElementById('modal-versiculo-inicio');
    if (!modal) return;

    const contenidoListo = await prepararContenidoVersiculoInicio({ mostrar: false });
    if (!contenidoListo) return;

    const versiculoInicio = prepararVersiculoInicioActual();
    if (!versiculoInicio) return;
    renderizarModalVersiculoInicio(versiculoInicio);
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    versiculoInicioMostradoEnSesion = true;
    versiculoInicioPendienteTrasBienvenida = false;
}

function cerrarModalVersiculoInicio() {
    const modal = document.getElementById('modal-versiculo-inicio');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

async function intentarMostrarVersiculoInicio() {
    if (versiculoInicioMostradoEnSesion || !hayCandidatosPotencialesVersiculoInicio()) return;

    const contenidoListo = await prepararContenidoVersiculoInicio({ mostrar: false });
    if (!contenidoListo || versiculoInicioMostradoEnSesion || obtenerCandidatosVersiculoInicio().length === 0) return;

    const modalBienvenida = document.getElementById('modal-bienvenida');
    const bienvenidaVisible = modalBienvenida && !modalBienvenida.classList.contains('hidden');

    if (bienvenidaVisible) {
        versiculoInicioPendienteTrasBienvenida = true;
        return;
    }

    abrirModalVersiculoInicio();
}

function elegirVersiculoComoInicio(libro, capitulo, versiculo, texto) {
    const textoFuente = bibleContent?.[libro]?.[capitulo]?.[versiculo] ?? texto;
    const textoLimpio = String(textoFuente || '').trim();
    if (!textoLimpio) return;

    versiculoInicioGuardado = normalizarVersiculoInicio({ libro, capitulo, versiculo, texto: textoLimpio });
    configuracionVersiculoInicio = {
        modo: MODO_VERSICULO_INICIO_FIJO,
        coleccionId: configuracionVersiculoInicio.coleccionId || ''
    };
    versiculoInicioActual = versiculoInicioGuardado;
    versiculoInicioMostradoEnModal = null;
    guardarVersiculoInicioGuardado();
    guardarConfiguracionVersiculoInicio();
    refrescarBotonesVersiculoInicio();
    actualizarControlesVersiculoInicio();
    renderizarModalVersiculoInicio();
    lanzarToast('Te estará esperando cuando regreses');
}

function toggleVersiculoInicio(libro, capitulo, versiculo, texto) {
    if (esVersiculoInicio(libro, capitulo, versiculo)) {
        desactivarVersiculoInicio();
        return;
    }

    elegirVersiculoComoInicio(libro, capitulo, versiculo, texto);
}

function desactivarVersiculoInicio() {
    const modoAnterior = configuracionVersiculoInicio.modo;
    if (modoAnterior === MODO_VERSICULO_INICIO_NINGUNO && !versiculoInicioGuardado) return;

    if (modoAnterior === MODO_VERSICULO_INICIO_FIJO) {
        versiculoInicioGuardado = null;
        guardarVersiculoInicioGuardado();
    }

    configuracionVersiculoInicio = {
        modo: MODO_VERSICULO_INICIO_NINGUNO,
        coleccionId: configuracionVersiculoInicio.coleccionId || ''
    };
    versiculoInicioActual = null;
    versiculoInicioMostradoEnModal = null;
    guardarConfiguracionVersiculoInicio();
    refrescarBotonesVersiculoInicio();
    actualizarControlesVersiculoInicio();
    cerrarModalVersiculoInicio();
    lanzarToast('Versículo de bienvenida desactivado');
}

async function abrirVersiculoInicioGuardado() {
    const versiculoInicio = obtenerVersiculoInicioMostradoEnModal();
    if (!versiculoInicio) return;

    cerrarModalVersiculoInicio();
    cerrarPanelLumina();
    cerrarPanelActivoLateral();

    libroActual = versiculoInicio.libro;
    const selectorCapitulos = document.getElementById('selector-rapido-capitulos');
    const selectorLectura = document.getElementById('selector-rapido-lectura');
    if (selectorCapitulos) selectorCapitulos.value = versiculoInicio.libro;
    if (selectorLectura) selectorLectura.value = versiculoInicio.libro;

    await abrirLectura(versiculoInicio.capitulo);

    requestAnimationFrame(() => {
        resaltarVersiculo(
            versiculoInicio.libro,
            versiculoInicio.capitulo,
            versiculoInicio.versiculo
        );
    });
}

function escucharVersiculoInicioGuardado() {
    const versiculoInicio = obtenerVersiculoInicioMostradoEnModal();
    if (!versiculoInicio) return;

    escucharVersiculo(
        versiculoInicio.libro,
        versiculoInicio.capitulo,
        versiculoInicio.versiculo,
        versiculoInicio.texto
    );
}

function obtenerResumenConfiguracionVersiculoInicio() {
    const modo = configuracionVersiculoInicio.modo;

    if (modo === MODO_VERSICULO_INICIO_NINGUNO) {
        return 'No se mostrará una Palabra de entrada al abrir Lumina.';
    }

    if (modo === MODO_VERSICULO_INICIO_FIJO) {
        if (!versiculoInicioGuardado) {
            return 'Elegí cualquier versículo desde su menú para dejarlo fijo como bienvenida.';
        }

        return `Versículo fijo: ${formatearReferenciaCompartida(
            versiculoInicioGuardado.libro,
            versiculoInicioGuardado.capitulo,
            versiculoInicioGuardado.versiculo
        )}.`;
    }

    if (modo === MODO_VERSICULO_INICIO_FAVORITOS) {
        const cantidad = contarFavoritosDeVersiculos();
        if (cantidad === 0) return 'No hay versículos favoritos todavía. Cuando marques alguno, podrá rotar acá.';
        return `Rotará entre ${cantidad} versículo${cantidad === 1 ? '' : 's'} favorito${cantidad === 1 ? '' : 's'}.`;
    }

    if (modo === MODO_VERSICULO_INICIO_COLECCION) {
        const coleccion = obtenerColeccionVersiculosPorId(configuracionVersiculoInicio.coleccionId);
        if (!coleccion) return 'Elegí una colección para que Lumina tome de ahí la Palabra de entrada.';

        const cantidad = contarVersiculosColeccionParaInicio(coleccion.id);
        if (cantidad === 0) return `La colección "${coleccion.nombre}" está vacía.`;
        return `Rotará entre ${cantidad} versículo${cantidad === 1 ? '' : 's'} de "${coleccion.nombre}".`;
    }

    return '';
}

function poblarSelectorColeccionVersiculoInicio() {
    const selector = document.getElementById('selector-versiculo-inicio-coleccion');
    if (!selector) return;

    const colecciones = obtenerColeccionesVersiculosOrdenadas();
    const valorActual = configuracionVersiculoInicio.coleccionId;
    selector.innerHTML = '';

    if (colecciones.length === 0) {
        const opcion = document.createElement('option');
        opcion.value = '';
        opcion.textContent = 'Sin colecciones disponibles';
        selector.appendChild(opcion);
        selector.value = '';
        selector.disabled = true;
        return;
    }

    const opcionBase = document.createElement('option');
    opcionBase.value = '';
    opcionBase.textContent = 'Elegir colección';
    selector.appendChild(opcionBase);

    colecciones.forEach(coleccion => {
        const opcion = document.createElement('option');
        opcion.value = coleccion.id;
        opcion.textContent = `${coleccion.nombre} (${coleccion.versiculos.length})`;
        selector.appendChild(opcion);
    });

    selector.disabled = configuracionVersiculoInicio.modo !== MODO_VERSICULO_INICIO_COLECCION;
    selector.value = colecciones.some(coleccion => coleccion.id === valorActual) ? valorActual : '';
}

function actualizarControlesVersiculoInicio() {
    const selectorModo = document.getElementById('selector-versiculo-inicio-modo');
    const selectorColeccion = document.getElementById('selector-versiculo-inicio-coleccion');
    const filaColeccion = document.getElementById('versiculo-inicio-coleccion-row');
    const estado = document.getElementById('versiculo-inicio-config-estado');
    const botonProbar = document.getElementById('btn-probar-versiculo-inicio');
    const modo = configuracionVersiculoInicio.modo;

    if (selectorModo && selectorModo.value !== modo) {
        selectorModo.value = modo;
    }

    poblarSelectorColeccionVersiculoInicio();

    if (filaColeccion) {
        filaColeccion.hidden = modo !== MODO_VERSICULO_INICIO_COLECCION;
    }

    if (selectorColeccion) {
        selectorColeccion.disabled = modo !== MODO_VERSICULO_INICIO_COLECCION || selectorColeccion.options.length <= 1;
    }

    if (estado) {
        estado.textContent = obtenerResumenConfiguracionVersiculoInicio();
    }

    if (botonProbar) {
        botonProbar.disabled = !hayCandidatosPotencialesVersiculoInicio();
    }
}

function cambiarModoVersiculoInicio(modo) {
    const modoNormalizado = MODOS_VERSICULO_INICIO_VALIDOS.has(modo) ? modo : MODO_VERSICULO_INICIO_NINGUNO;
    const colecciones = obtenerColeccionesVersiculosOrdenadas();

    configuracionVersiculoInicio.modo = modoNormalizado;

    if (modoNormalizado === MODO_VERSICULO_INICIO_COLECCION && !obtenerColeccionVersiculosPorId(configuracionVersiculoInicio.coleccionId)) {
        configuracionVersiculoInicio.coleccionId = colecciones[0]?.id || '';
    }

    versiculoInicioActual = null;
    versiculoInicioMostradoEnModal = null;
    guardarConfiguracionVersiculoInicio();
    refrescarBotonesVersiculoInicio();
    actualizarControlesVersiculoInicio();
}

function cambiarColeccionVersiculoInicio(coleccionId) {
    configuracionVersiculoInicio = {
        modo: MODO_VERSICULO_INICIO_COLECCION,
        coleccionId: String(coleccionId || '').trim()
    };
    versiculoInicioActual = null;
    versiculoInicioMostradoEnModal = null;
    guardarConfiguracionVersiculoInicio();
    refrescarBotonesVersiculoInicio();
    actualizarControlesVersiculoInicio();
}

async function probarVersiculoInicio() {
    const contenidoListo = await prepararContenidoVersiculoInicio({ mostrar: false });

    if (!contenidoListo || obtenerCandidatosVersiculoInicio().length === 0) {
        lanzarToast('No hay versículos disponibles para esta bienvenida');
        actualizarControlesVersiculoInicio();
        return;
    }

    versiculoInicioMostradoEnSesion = false;
    versiculoInicioActual = null;
    versiculoInicioMostradoEnModal = null;
    await abrirModalVersiculoInicio();
}

function inicializarControlesVersiculoInicio() {
    const selectorModo = document.getElementById('selector-versiculo-inicio-modo');
    const selectorColeccion = document.getElementById('selector-versiculo-inicio-coleccion');
    const botonProbar = document.getElementById('btn-probar-versiculo-inicio');

    selectorModo?.addEventListener('change', event => cambiarModoVersiculoInicio(event.target.value));
    selectorColeccion?.addEventListener('change', event => cambiarColeccionVersiculoInicio(event.target.value));
    botonProbar?.addEventListener('click', () => probarVersiculoInicio());

    actualizarControlesVersiculoInicio();
}
// Variable temporal para guardar qué nota estamos por borrar
let notaAPuntoDeBorrar = null;
let notaEnEdicion = null;

function obtenerClaveNotaPersonal(libro, capitulo, versiculo) {
    return `${libro}_${capitulo}_${versiculo}`;
}

function generarIdNotaPersonal() {
    return `nota_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function crearIdNotaPersonalLegacy(clave, index, nota = {}) {
    return `legacy_${clave}_${index}_${String(nota?.fecha || '').trim()}`;
}

function obtenerTextoNotaPersonal(nota) {
    if (typeof nota === 'string') return nota;
    return String(nota?.texto || '');
}

function obtenerMetaNotaPersonal(nota) {
    const fecha = String(nota?.fecha || '').trim();
    const fechaEditada = String(nota?.fechaEditada || '').trim();

    if (fecha && fechaEditada) return `${fecha} - Editada ${fechaEditada}`;
    if (fechaEditada) return `Editada ${fechaEditada}`;
    return fecha;
}

function obtenerTerminoBusquedaNotasPanel() {
    return document.getElementById('lista-notas-personales')?.dataset.terminoBusqueda || '';
}

function esNotaEnEdicion(libro, capitulo, versiculo, index) {
    return notaEnEdicion?.key === obtenerClaveNotaPersonal(libro, capitulo, versiculo)
        && notaEnEdicion?.index === index;
}

function refrescarResultadosBusquedaSiVisible() {
    const panel = document.getElementById('panel-busqueda');
    const contenedor = document.getElementById('contenido-busqueda');
    if (!panel || !contenedor || panel.classList.contains('translate-x-full')) return;
    if (!contenedor.classList.contains('busqueda-con-resultados')) return;

    filtroLibroBusquedaActual = normalizarFiltroLibroBusqueda(
        document.getElementById('busqueda-filtro-libro')?.value || filtroLibroBusquedaActual
    );
    const terminoNormalizado = normalizarTerminoBusqueda(terminoBusquedaActual);
    const resultados = buscarResultadosBusqueda(terminoNormalizado, filtroLibroBusquedaActual);
    const contador = document.getElementById('contador-busqueda');

    if (contador) {
        contador.textContent = obtenerTextoContadorBusqueda(
            terminoNormalizado,
            resultados.total,
            filtroLibroBusquedaActual,
            {
                modoNotasSinTermino: resultados.modoNotasSinTermino,
                totalCampoSemantico: resultados.totalCampoSemantico,
                totalTextual: resultados.totalTextual
            }
        );
    }

    if (!terminoNormalizado || resultados.total > 0) {
        renderizarResultadosBusqueda(contenedor, resultados, terminoNormalizado, filtroLibroBusquedaActual);
    } else {
        actualizarVistaBusquedaSinResultados(terminoNormalizado, filtroLibroBusquedaActual);
    }

    actualizarEstadoControlesBusqueda();
}

// Los identificadores de notas eliminadas viajan con las notas, incluso al exportar
// y fusionar respaldos. No contienen texto personal.
function registrarNotasEliminadasLumina(clave, notas) {
    const marcas = notasPersonales[META_NOTAS_ELIMINADAS] || {};
    const ids = new Set(Array.isArray(marcas[clave]) ? marcas[clave] : []);
    notas.forEach((nota, index) => {
        const normalizada = normalizarNotaFusionLumina(nota, clave, index);
        if (normalizada?.id) ids.add(normalizada.id);
    });
    notasPersonales[META_NOTAS_ELIMINADAS] = { ...marcas, [clave]: [...ids] };
}

async function eliminarTodasNotasVersiculo(libro, capitulo, versiculo) {
    const key = obtenerClaveNotaPersonal(libro, capitulo, versiculo);
    const notas = obtenerNotasPersonales(libro, capitulo, versiculo);
    if (!notas.length) return false;
    // Confirmar una instantánea: si cambia la lista mientras el diálogo está
    // abierto, no borrar notas que el usuario no vio al confirmar.
    const instantanea = JSON.stringify(notas);
    const cantidad = notas.length;
    const referencia = formatearReferenciaCompartida(libro, capitulo, versiculo);
    const mensaje = cantidad === 1
        ? '¿Querés eliminar la única nota personal de ' + referencia + '?'
        : '¿Querés eliminar las ' + cantidad + ' notas personales de ' + referencia + '?';
    const confirmado = await confirmarLumina('Eliminar todas las notas', mensaje +
        '\n\nEsta acción no se puede deshacer. Las notas de otros versículos no se borrarán.', {
        textoConfirmar: 'Eliminar ' + (cantidad === 1 ? 'nota' : 'todas'),
        textoCancelar: 'Cancelar',
        peligro: true
    });
    if (!confirmado) return false;
    const actuales = obtenerNotasPersonales(libro, capitulo, versiculo);
    if (JSON.stringify(actuales) !== instantanea) {
        lanzarToast('Las notas cambiaron. Revisalas y volvé a confirmar el borrado.');
        return false;
    }
    registrarNotasEliminadasLumina(key, actuales);
    delete notasPersonales[key];
    const prefijo = 'comentario:' + key + '_personal_';
    const favoritosRestantes = new Set([...favoritos].filter(id => !id.startsWith(prefijo)));
    if (favoritosRestantes.size !== favoritos.size) {
        favoritos = favoritosRestantes;
        guardarFavoritos();
    }
    if (notaEnEdicion?.key === key) notaEnEdicion = null;
    await escribirPersistencia(CLAVE_NOTAS, JSON.stringify(notasPersonales));
    const lista = document.getElementById('lista-notas-personales');
    if (lista?.dataset.libro === libro && Number(lista.dataset.capitulo) === Number(capitulo)
        && Number(lista.dataset.versiculo) === Number(versiculo)) {
        mostrarNotasPersonales(libro, capitulo, versiculo, obtenerTerminoBusquedaNotasPanel());
    }
    refrescarPanelGuardadosSiVisible();
    refrescarResultadosBusquedaSiVisible();
    lanzarToast(cantidad === 1 ? 'Nota eliminada' : cantidad + ' notas eliminadas');
    return true;
}

function eliminarNota(libro, capitulo, versiculo, index) {
    // 1. Guardamos los datos de la nota
    notaAPuntoDeBorrar = { libro, capitulo, versiculo, index };

    // 2. Mostramos el modal
    const modal = document.getElementById('modal-confirmacion');
    modal.classList.remove('hidden');

    // 3. Obtenemos el botón y le damos el "sacudón" de advertencia
    const btnConfirmar = document.getElementById('btn-confirmar-borrado');

    btnConfirmar.classList.add('animacion-alerta');

    // Quitamos la clase después de 500ms para que está lista para la próxima
    setTimeout(() => {
        btnConfirmar.classList.remove('animacion-alerta');
    }, 500);

    // 4. Configuramos el click
    btnConfirmar.onclick = ejecutarEliminacion;
}

function reconciliarFavoritosNotasTrasEliminacion(libro, capitulo, versiculo, index) {
    const prefijo = `comentario:${libro}_${capitulo}_${versiculo}_personal_`;
    const favoritosActualizados = new Set();
    let huboCambios = false;

    favoritos.forEach(key => {
        if (!key.startsWith(prefijo)) {
            favoritosActualizados.add(key);
            return;
        }

        const idxFavorito = Number.parseInt(key.slice(prefijo.length), 10);
        if (!Number.isInteger(idxFavorito)) {
            favoritosActualizados.add(key);
            return;
        }

        if (idxFavorito === index) {
            huboCambios = true;
            return;
        }

        if (idxFavorito > index) {
            favoritosActualizados.add(`${prefijo}${idxFavorito - 1}`);
            huboCambios = true;
            return;
        }

        favoritosActualizados.add(key);
    });

    if (!huboCambios) return;
    favoritos = favoritosActualizados;
    guardarFavoritos();
}

function ejecutarEliminacion() {
    if (!notaAPuntoDeBorrar) return;

    const { libro, capitulo, versiculo, index } = notaAPuntoDeBorrar;
    const key = obtenerClaveNotaPersonal(libro, capitulo, versiculo);
    if (!Array.isArray(notasPersonales[key])) {
        cerrarModalConfirmacion();
        notaAPuntoDeBorrar = null;
        return;
    }

    if (!notasPersonales[key][index]) { cerrarModalConfirmacion(); return; }
    // Fijar los IDs legados antes de que cambien los índices de las notas.
    notasPersonales[key] = notasPersonales[key].map((nota, idx) =>
        normalizarNotaFusionLumina(nota, key, idx) || nota);
    registrarNotasEliminadasLumina(key, [notasPersonales[key][index]]);
    notasPersonales[key].splice(index, 1);
    if (notasPersonales[key].length === 0) delete notasPersonales[key];

    reconciliarFavoritosNotasTrasEliminacion(libro, capitulo, versiculo, index);
    escribirPersistencia(CLAVE_NOTAS, JSON.stringify(notasPersonales));
    if (notaEnEdicion?.key === key) notaEnEdicion = null;

    // Feedback visual y cierre
    cerrarModalConfirmacion();
    mostrarNotasPersonales(libro, capitulo, versiculo);
    refrescarPanelGuardadosSiVisible();
    refrescarResultadosBusquedaSiVisible();
    lanzarToast('Nota eliminada');

    // Opcional: podrías disparar un console.log o un toast de "éxito" aqué
    notaAPuntoDeBorrar = null;
}

function cerrarModalConfirmacion() {
    document.getElementById('modal-confirmacion').classList.add('hidden');
    notaAPuntoDeBorrar = null;
}
function obtenerNotasPersonales(libro, capitulo, versiculo) {
    const key = obtenerClaveNotaPersonal(libro, capitulo, versiculo);
    return notasPersonales[key] || [];
}

function iniciarEdicionNota(libro, capitulo, versiculo, index) {
    const notas = obtenerNotasPersonales(libro, capitulo, versiculo);
    if (!Array.isArray(notas) || !notas[index]) {
        lanzarToast('No se encontró la nota para editar');
        return;
    }

    notaEnEdicion = {
        key: obtenerClaveNotaPersonal(libro, capitulo, versiculo),
        index
    };
    mostrarNotasPersonales(libro, capitulo, versiculo, obtenerTerminoBusquedaNotasPanel());

    requestAnimationFrame(() => {
        const textarea = document.querySelector(`#lista-notas-personales [data-edicion-nota-textarea="${index}"]`);
        if (!textarea) return;
        textarea.focus();
        textarea.setSelectionRange(textarea.value.length, textarea.value.length);
        textarea.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
}

function cancelarEdicionNota(libro, capitulo, versiculo, index) {
    if (esNotaEnEdicion(libro, capitulo, versiculo, index)) {
        notaEnEdicion = null;
    }
    mostrarNotasPersonales(libro, capitulo, versiculo, obtenerTerminoBusquedaNotasPanel());
}

function guardarEdicionNota(libro, capitulo, versiculo, index, texto) {
    const key = obtenerClaveNotaPersonal(libro, capitulo, versiculo);
    const notas = notasPersonales[key];
    if (!Array.isArray(notas) || !notas[index]) {
        lanzarToast('No se encontró la nota para editar');
        return;
    }

    const textoLimpio = String(texto || '').trim();
    if (!textoLimpio) {
        lanzarToast('Escribí algo para guardar la nota');
        return;
    }

    const notaAnterior = notas[index];
    const textoAnterior = obtenerTextoNotaPersonal(notaAnterior).trim();
    if (textoAnterior === textoLimpio) {
        notaEnEdicion = null;
        mostrarNotasPersonales(libro, capitulo, versiculo, obtenerTerminoBusquedaNotasPanel());
        return;
    }

    const notaBase = notaAnterior && typeof notaAnterior === 'object' ? notaAnterior : {};
    notas[index] = {
        ...notaBase,
        id: String(notaBase.id || '').trim() || crearIdNotaPersonalLegacy(key, index, notaBase),
        texto: textoLimpio,
        fecha: String(notaBase.fecha || '').trim(),
        fechaEditada: new Date().toLocaleString()
    };
    escribirPersistencia(CLAVE_NOTAS, JSON.stringify(notasPersonales));
    notaEnEdicion = null;

    mostrarNotasPersonales(libro, capitulo, versiculo, obtenerTerminoBusquedaNotasPanel());
    refrescarPanelGuardadosSiVisible();
    refrescarResultadosBusquedaSiVisible();
    lanzarToast('Nota actualizada');
}

function mostrarNotasPersonales(libro, capitulo, versiculo, terminoBusqueda = '') {
    const container = document.getElementById('lista-notas-personales');
    if (!container) return;

    const key = obtenerClaveNotaPersonal(libro, capitulo, versiculo);
    container.dataset.libro = libro;
    container.dataset.capitulo = capitulo;
    container.dataset.versiculo = versiculo;
    container.dataset.terminoBusqueda = terminoBusqueda || '';

    const notas = obtenerNotasPersonales(libro, capitulo, versiculo);
    const encabezado = document.getElementById('encabezado-notas-personales');
    const btnTodas = document.getElementById('btn-eliminar-todas-notas');
    if (encabezado && btnTodas) {
        encabezado.classList.toggle('hidden', notas.length === 0);
        document.getElementById('cantidad-notas-personales').textContent = notas.length === 1 ? '1 nota personal' : notas.length + ' notas personales';
        btnTodas.onclick = () => eliminarTodasNotasVersiculo(libro, capitulo, versiculo);
    }
    if (notaEnEdicion?.key === key && !notas[notaEnEdicion.index]) {
        notaEnEdicion = null;
    }

    if (notas.length === 0) {
        container.innerHTML = '<div class="text-gray-500 dark:text-gray-400 italic text-center py-4">No hay notas personales para este versículo.</div>';
        return;
    }
    container.innerHTML = notas.map((nota, idx) => {
        const esFav = esFavoritoComentario(libro, capitulo, versiculo, 'personal', idx);
        const accionFavorito = esFav ? 'Quitar de favoritos' : 'Agregar a favoritos';
        const identificadorFavorito = obtenerIdentificadorFavoritoComentario(libro, capitulo, versiculo, 'personal', idx);
        const metaNota = obtenerMetaNotaPersonal(nota);
        const estaEditando = esNotaEnEdicion(libro, capitulo, versiculo, idx);
        const textoNota = obtenerTextoNotaPersonal(nota);

        if (estaEditando) {
            return `
        <div class="nota-panel-item nota-panel-item-editando border-l-4 border-oro/30 pl-4 py-3 bg-white dark:bg-gray-800/40 border border-gray-200 dark:border-gray-700 rounded-lg mb-3 shadow-sm" data-panel-nota-idx="${idx}">
            ${metaNota ? `<p class="nota-panel-meta">${escapeHtml(metaNota)}</p>` : ''}
            <textarea class="nota-edicion-area" rows="5" data-edicion-nota-textarea="${idx}">${escapeHtml(textoNota)}</textarea>
            <div class="nota-edicion-acciones">
                <button type="button" class="nota-edicion-guardar" data-guardar-edicion-nota="${idx}">
                    <i class="fas fa-check" aria-hidden="true"></i>
                    <span>Guardar</span>
                </button>
                <button type="button" class="nota-edicion-cancelar" data-cancelar-edicion-nota="${idx}">
                    <i class="fas fa-times" aria-hidden="true"></i>
                    <span>Cancelar</span>
                </button>
            </div>
        </div>
    `;
        }

        return `
        <div class="nota-panel-item border-l-4 border-oro/30 pl-4 py-3 bg-white dark:bg-gray-800/40 border border-gray-200 dark:border-gray-700 rounded-lg mb-3 shadow-sm" data-panel-nota-idx="${idx}">
            <p class="text-gray-800 dark:text-gray-200 text-sm mb-2 font-medium">${renderizarTextoBusquedaResaltadoHtml(textoNota, terminoBusqueda, { preservarSaltos: true })}</p>
            <div class="flex justify-between items-center mt-2 border-t border-gray-200 dark:border-gray-700 pt-2">
                <span class="text-[10px] text-gray-600 dark:text-gray-400 uppercase font-sans font-bold">${escapeHtml(metaNota)}</span>
                <div class="flex gap-2">
                    <button id="audio_nota_${idx}" data-texto="${escapeHtml(textoNota).replace(/"/g, '&quot;')}"
                            class="btn-audio-nota text-gray-500 dark:text-gray-400 hover:text-oro transition p-1"
                            title="Escuchar nota">
                        <i class="fas fa-volume-up text-sm"></i>
                    </button>
                    <button class="btn-compartir-nota text-gray-500 dark:text-gray-400 hover:text-oro transition p-1"
                            data-libro="${libro.replace(/"/g, '&quot;')}"
                            data-capitulo="${capitulo}"
                            data-versiculo="${versiculo}"
                            data-texto="${escapeHtml(textoNota).replace(/"/g, '&quot;')}"
                            title="Compartir nota"
                            aria-label="Compartir nota">
                        <i class="fas fa-share-alt text-sm"></i>
                    </button>
                    <button id="star_com_${libro}_${capitulo}_${versiculo}_personal_${idx}" 
                            data-favorito-comentario="${identificadorFavorito}"
                            onclick="toggleFavoritoComentario('${libro}', ${capitulo}, ${versiculo}, 'personal', ${idx})" 
                            class="estrella-fav-comentario ${esFav ? 'activa' : ''} transition-all"
                            title="${accionFavorito}"
                            aria-label="${accionFavorito} nota de ${escapeHtml(formatearReferenciaCompartida(libro, capitulo, versiculo))}"
                            aria-pressed="${esFav ? 'true' : 'false'}">
                        <i class="fas fa-star"></i>
                    </button>
                    <button type="button"
                            class="btn-editar-nota nota-panel-action text-gray-500 dark:text-gray-400 hover:text-oro transition p-1"
                            data-editar-nota="${idx}"
                            title="Editar nota"
                            aria-label="Editar nota">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button onclick="eliminarNota('${libro}', ${capitulo}, ${versiculo}, ${idx})"
                            class="text-red-400 hover:text-red-600 dark:text-red-500 dark:hover:text-red-400 transition-colors text-xs">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            </div>
        </div>
    `}).join('');

    container.querySelectorAll('.btn-audio-nota').forEach(btn => {
        btn.onclick = function (e) {
            e.preventDefault();
            escucharNota(this.dataset.texto || '', this);
        };
    });

    container.querySelectorAll('.btn-compartir-nota').forEach(btn => {
        btn.onclick = function (e) {
            e.preventDefault();
            compartirNota(
                this.dataset.libro,
                parseInt(this.dataset.capitulo),
                parseFloat(this.dataset.versiculo),
                this.dataset.texto || ''
            );
        };
    });

    container.querySelectorAll('[data-editar-nota]').forEach(btn => {
        btn.onclick = function (e) {
            e.preventDefault();
            const index = Number.parseInt(this.dataset.editarNota, 10);
            iniciarEdicionNota(libro, capitulo, versiculo, index);
        };
    });

    container.querySelectorAll('[data-guardar-edicion-nota]').forEach(btn => {
        btn.onclick = function (e) {
            e.preventDefault();
            const index = Number.parseInt(this.dataset.guardarEdicionNota, 10);
            const textarea = container.querySelector(`[data-edicion-nota-textarea="${index}"]`);
            guardarEdicionNota(libro, capitulo, versiculo, index, textarea?.value || '');
        };
    });

    container.querySelectorAll('[data-cancelar-edicion-nota]').forEach(btn => {
        btn.onclick = function (e) {
            e.preventDefault();
            const index = Number.parseInt(this.dataset.cancelarEdicionNota, 10);
            cancelarEdicionNota(libro, capitulo, versiculo, index);
        };
    });

    container.querySelectorAll('[data-edicion-nota-textarea]').forEach(textarea => {
        textarea.onkeydown = function (e) {
            const index = Number.parseInt(this.dataset.edicionNotaTextarea, 10);
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                guardarEdicionNota(libro, capitulo, versiculo, index, this.value);
            } else if (e.key === 'Escape') {
                e.preventDefault();
                cancelarEdicionNota(libro, capitulo, versiculo, index);
            }
        };
    });
}

function cargarFavoritos() {
    try {
        const datos = JSON.parse(leerPersistencia(CLAVE_FAVORITOS, '[]'));
        favoritos = new Set(Array.isArray(datos) ? datos.filter(item => typeof item === 'string') : []);
    } catch (error) {
        console.warn('Lumina: los favoritos almacenados no se pudieron interpretar.', error);
        favoritos = new Set();
    }
}
function guardarFavoritos() {
    escribirPersistencia(CLAVE_FAVORITOS, JSON.stringify(Array.from(favoritos)));
    actualizarControlesVersiculoInicio();
}

function cargarColeccionesVersiculos() {
    try {
        const stored = JSON.parse(leerPersistencia(CLAVE_COLECCIONES_VERSICULOS, '[]'));
        coleccionesVersiculos = Array.isArray(stored)
            ? stored.map(normalizarColeccionVersiculos).filter(Boolean)
            : [];
    } catch (_) {
        coleccionesVersiculos = [];
    }

    const ultimaId = String(leerPersistencia(CLAVE_ULTIMA_COLECCION_VERSICULOS, '') || '').trim();
    ultimaColeccionVersiculosId = coleccionesVersiculos.some(coleccion => coleccion.id === ultimaId) ? ultimaId : null;
}

function guardarColeccionesVersiculos() {
    escribirPersistencia(CLAVE_COLECCIONES_VERSICULOS, JSON.stringify(coleccionesVersiculos));

    if (ultimaColeccionVersiculosId) {
        escribirPersistencia(CLAVE_ULTIMA_COLECCION_VERSICULOS, ultimaColeccionVersiculosId);
    } else {
        eliminarPersistencia(CLAVE_ULTIMA_COLECCION_VERSICULOS);
    }

    actualizarControlesVersiculoInicio();
}

function normalizarBusquedaReciente(item) {
    const termino = normalizarTerminoBusqueda(item?.termino || item?.texto || item?.query || '');
    if (!termino) return null;

    const filtro = normalizarFiltroLibroBusqueda(item?.filtro || item?.libro || FILTRO_BUSQUEDA_TODOS);
    const fecha = typeof item?.updatedAt === 'string' && item.updatedAt ? item.updatedAt : new Date().toISOString();

    return {
        termino,
        filtro,
        updatedAt: fecha
    };
}

function ordenarBusquedasRecientes(items = []) {
    return [...items].sort((a, b) => {
        const fechaA = Date.parse(a?.updatedAt || 0) || 0;
        const fechaB = Date.parse(b?.updatedAt || 0) || 0;
        return fechaB - fechaA;
    });
}

function cargarBusquedasRecientes() {
    try {
        const stored = JSON.parse(leerPersistencia(CLAVE_BUSQUEDAS_RECIENTES, '[]'));
        busquedasRecientes = Array.isArray(stored)
            ? ordenarBusquedasRecientes(stored.map(normalizarBusquedaReciente).filter(Boolean)).slice(0, LIMITE_BUSQUEDAS_RECIENTES)
            : [];
    } catch (_) {
        busquedasRecientes = [];
    }
}

function guardarBusquedasRecientes() {
    if (busquedasRecientes.length > 0) {
        escribirPersistencia(CLAVE_BUSQUEDAS_RECIENTES, JSON.stringify(busquedasRecientes));
    } else {
        eliminarPersistencia(CLAVE_BUSQUEDAS_RECIENTES);
    }
}

function registrarBusquedaReciente(termino, filtro = filtroLibroBusquedaActual) {
    const terminoNormalizado = normalizarTerminoBusqueda(termino);
    if (!terminoNormalizado) return;

    const filtroNormalizado = normalizarFiltroLibroBusqueda(filtro);
    const nuevaBusqueda = {
        termino: terminoNormalizado,
        filtro: filtroNormalizado,
        updatedAt: new Date().toISOString()
    };

    busquedasRecientes = [
        nuevaBusqueda,
        ...busquedasRecientes.filter(item => !(item.termino === terminoNormalizado && item.filtro === filtroNormalizado))
    ].slice(0, LIMITE_BUSQUEDAS_RECIENTES);

    guardarBusquedasRecientes();
}

function limpiarHistorialBusquedasRecientes() {
    busquedasRecientes = [];
    eliminarPersistencia(CLAVE_BUSQUEDAS_RECIENTES);
    actualizarVistaBusquedaSinResultados(terminoBusquedaActual, filtroLibroBusquedaActual);
    lanzarToast('Historial de búsquedas limpiado');
}

function eliminarBusquedaReciente(termino, filtro = FILTRO_BUSQUEDA_TODOS) {
    const terminoNormalizado = normalizarTerminoBusqueda(termino);
    if (!terminoNormalizado) return;

    const filtroNormalizado = normalizarFiltroLibroBusqueda(filtro);
    const cantidadAnterior = busquedasRecientes.length;

    busquedasRecientes = busquedasRecientes.filter(item => !(
        item.termino === terminoNormalizado &&
        normalizarFiltroLibroBusqueda(item.filtro) === filtroNormalizado
    ));

    if (busquedasRecientes.length === cantidadAnterior) return;

    guardarBusquedasRecientes();
    actualizarVistaBusquedaSinResultados(terminoBusquedaActual, filtroLibroBusquedaActual);
    lanzarToast('Búsqueda eliminada del historial');
}

function generarIdLectioDivina() {
    return `lectio_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function obtenerPrefijoRespuestaLectio(tipo) {
    switch (tipo) {
        case 'leer':
            return '📖';
        case 'meditar':
            return '💭';
        case 'orar':
            return '🙏';
        default:
            return '•';
    }
}

function normalizarRespuestaLectio(tipo, texto) {
    const limpio = String(texto || '').trim();
    if (!limpio) return '';

    const sinPrefijo = limpio.replace(/^(?:•|-|\*|📖|💭|🙏)\s*/u, '').trim();
    return `${obtenerPrefijoRespuestaLectio(tipo)} ${sinPrefijo}`;
}

function normalizarRegistroLectioDivina(item) {
    if (!item || typeof item !== 'object') return null;

    const libro = String(item.libro || '').trim();
    const capitulo = Number(item.capitulo);
    const desde = Number(item.desde);
    const hasta = Number(item.hasta);

    if (!libro || !Number.isFinite(capitulo) || capitulo <= 0 || !Number.isFinite(desde) || !Number.isFinite(hasta) || desde <= 0 || hasta < desde) {
        return null;
    }

    return {
        id: String(item.id || generarIdLectioDivina()),
        libro,
        capitulo,
        desde,
        hasta,
        leer: normalizarRespuestaLectio('leer', item.leer),
        meditar: normalizarRespuestaLectio('meditar', item.meditar),
        orar: normalizarRespuestaLectio('orar', item.orar),
        createdAt: typeof item.createdAt === 'string' && item.createdAt ? item.createdAt : new Date().toISOString(),
        updatedAt: typeof item.updatedAt === 'string' && item.updatedAt ? item.updatedAt : new Date().toISOString()
    };
}

function cargarLectioDivinaRegistros() {
    try {
        const stored = JSON.parse(leerPersistencia(CLAVE_LECTIO_DIVINA, '[]'));
        lectioDivinaRegistros = Array.isArray(stored)
            ? stored.map(normalizarRegistroLectioDivina).filter(Boolean)
            : [];
    } catch (_) {
        lectioDivinaRegistros = [];
    }
}

function guardarLectioDivinaRegistros() {
    escribirPersistencia(CLAVE_LECTIO_DIVINA, JSON.stringify(lectioDivinaRegistros));
}

function generarIdPasajeGuardado() {
    return `pasaje_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function obtenerClavePasajeGuardado(libro, capitulo, desde, hasta) {
    return `${String(libro || '').trim()}_${Number(capitulo)}_${Number(desde)}-${Number(hasta)}`;
}

function normalizarTituloPasajeGuardado(titulo) {
    return String(titulo || '').trim().replace(/\s+/g, ' ').slice(0, 80);
}

function normalizarPasajeGuardado(item) {
    if (!item || typeof item !== 'object') return null;

    const libro = resolverNombreLibroBiblico(item.libro);
    const capitulo = Number(item.capitulo);
    const desde = Number(item.desde);
    const hasta = Number(item.hasta);

    if (!libro || !Number.isFinite(capitulo) || capitulo <= 0 || !esVersiculoLeible(desde) || !esVersiculoLeible(hasta)) {
        return null;
    }

    const inicio = Math.min(desde, hasta);
    const fin = Math.max(desde, hasta);
    const createdAt = typeof item.createdAt === 'string' && item.createdAt ? item.createdAt : new Date().toISOString();
    const updatedAt = typeof item.updatedAt === 'string' && item.updatedAt ? item.updatedAt : createdAt;

    return {
        id: String(item.id || generarIdPasajeGuardado()),
        libro,
        capitulo,
        desde: inicio,
        hasta: fin,
        titulo: normalizarTituloPasajeGuardado(item.titulo),
        createdAt,
        updatedAt
    };
}

function ordenarPasajesGuardados(items = pasajesGuardados) {
    return [...items].sort((a, b) => {
        const fechaA = Date.parse(a.updatedAt || a.createdAt || 0) || 0;
        const fechaB = Date.parse(b.updatedAt || b.createdAt || 0) || 0;
        return fechaB - fechaA || formatearReferenciaPasajeGuardado(a).localeCompare(formatearReferenciaPasajeGuardado(b), 'es');
    });
}

function cargarPasajesGuardados() {
    try {
        const stored = JSON.parse(leerPersistencia(CLAVE_PASAJES_GUARDADOS, '[]'));
        pasajesGuardados = Array.isArray(stored)
            ? ordenarPasajesGuardados(stored.map(normalizarPasajeGuardado).filter(Boolean))
            : [];
    } catch (_) {
        pasajesGuardados = [];
    }
}

function guardarPasajesGuardados() {
    escribirPersistencia(CLAVE_PASAJES_GUARDADOS, JSON.stringify(pasajesGuardados));
}

function obtenerPasajeGuardadoPorId(pasajeId) {
    return pasajesGuardados.find(pasaje => pasaje.id === pasajeId) || null;
}

function obtenerPasajeGuardadoPorRango(libro, capitulo, desde, hasta) {
    const clave = obtenerClavePasajeGuardado(libro, capitulo, desde, hasta);
    return pasajesGuardados.find(
        pasaje => obtenerClavePasajeGuardado(pasaje.libro, pasaje.capitulo, pasaje.desde, pasaje.hasta) === clave
    ) || null;
}

function obtenerRangoCapituloCompleto(libro, capitulo) {
    const versiculos = obtenerVersiculosLeiblesCapitulo(libro, capitulo);
    if (versiculos.length === 0) return null;

    return {
        desde: versiculos[0],
        hasta: versiculos[versiculos.length - 1]
    };
}

function esCapituloGuardadoComoPasaje(libro, capitulo) {
    return !!obtenerPasajeGuardadoDeCapituloCompleto(libro, capitulo);
}

function obtenerPasajeGuardadoDeCapituloCompleto(libro, capitulo) {
    const rango = obtenerRangoCapituloCompleto(libro, capitulo);
    if (!rango) return null;
    return obtenerPasajeGuardadoPorRango(libro, capitulo, rango.desde, rango.hasta);
}

function esPasajeCapituloCompleto(pasaje) {
    const rango = obtenerRangoCapituloCompleto(pasaje?.libro, pasaje?.capitulo);
    return !!rango && Number(pasaje.desde) === rango.desde && Number(pasaje.hasta) === rango.hasta;
}

function formatearReferenciaPasajeGuardado(pasaje) {
    if (!pasaje) return '';
    if (esPasajeCapituloCompleto(pasaje)) return `${pasaje.libro} ${pasaje.capitulo}`;
    if (Number(pasaje.desde) === Number(pasaje.hasta)) {
        return formatearReferenciaCompartida(pasaje.libro, pasaje.capitulo, pasaje.desde);
    }
    return `${pasaje.libro} ${pasaje.capitulo}, ${pasaje.desde}-${pasaje.hasta}`;
}

function obtenerVersiculosPasajeGuardado(pasaje) {
    if (!pasaje) return [];
    const versiculos = bibleContent?.[pasaje.libro]?.[pasaje.capitulo] || {};
    return Object.keys(versiculos)
        .map(Number)
        .filter(versiculo => esVersiculoLeible(versiculo) && versiculo >= pasaje.desde && versiculo <= pasaje.hasta)
        .sort((a, b) => a - b)
        .map(versiculo => ({
            libro: pasaje.libro,
            capitulo: pasaje.capitulo,
            versiculo,
            texto: String(versiculos[versiculo] || '').trim()
        }));
}

function obtenerTextoPasajeGuardado(pasaje) {
    return obtenerVersiculosPasajeGuardado(pasaje)
        .map(item => `${item.versiculo}. ${item.texto}`)
        .join('\n');
}

function guardarPasajeGuardado(libro, capitulo, desde, hasta, titulo = '') {
    const pasajeNormalizado = normalizarPasajeGuardado({ libro, capitulo, desde, hasta, titulo });
    if (!pasajeNormalizado) {
        return { ok: false, duplicado: false, mensaje: 'No pudimos reconocer ese pasaje' };
    }

    const versiculosDisponibles = obtenerVersiculosLeiblesCapitulo(pasajeNormalizado.libro, pasajeNormalizado.capitulo);
    const dentroDeCapitulo = versiculosDisponibles.includes(pasajeNormalizado.desde)
        && versiculosDisponibles.includes(pasajeNormalizado.hasta);

    if (!dentroDeCapitulo) {
        return { ok: false, duplicado: false, mensaje: 'Ese rango no existe en el capítulo actual' };
    }

    const existente = obtenerPasajeGuardadoPorRango(
        pasajeNormalizado.libro,
        pasajeNormalizado.capitulo,
        pasajeNormalizado.desde,
        pasajeNormalizado.hasta
    );

    if (existente) {
        return { ok: true, duplicado: true, pasaje: existente, mensaje: 'Ese pasaje ya estaba guardado' };
    }

    const ahora = new Date().toISOString();
    const pasaje = {
        ...pasajeNormalizado,
        id: generarIdPasajeGuardado(),
        createdAt: ahora,
        updatedAt: ahora
    };

    pasajesGuardados = ordenarPasajesGuardados([pasaje, ...pasajesGuardados]);
    guardarPasajesGuardados();
    return { ok: true, duplicado: false, pasaje, mensaje: `Pasaje guardado: ${formatearReferenciaPasajeGuardado(pasaje)}` };
}

function actualizarBotonGuardarCapituloPasajeUI(libro, capitulo) {
    const boton = document.getElementById('btn-guardar-capitulo-pasaje');
    if (!boton) return;

    const guardado = esCapituloGuardadoComoPasaje(libro, capitulo);
    boton.classList.toggle('activo', guardado);
    boton.setAttribute('aria-pressed', guardado ? 'true' : 'false');
    boton.title = guardado ? 'Quitar capítulo de pasajes guardados' : 'Guardar capítulo como pasaje';
    boton.setAttribute('aria-label', guardado ? 'Quitar capítulo de pasajes guardados' : 'Guardar capítulo como pasaje');
    const texto = boton.querySelector('[data-pasaje-capitulo-texto]');
    if (texto) texto.textContent = guardado ? 'CAPÍTULO GUARDADO' : 'GUARDAR CAPÍTULO';
}

function toggleCapituloActualComoPasaje(libro = libroActual, capitulo = capituloActual) {
    const rango = obtenerRangoCapituloCompleto(libro, capitulo);
    if (!rango) {
        lanzarToast('No hay versículos para guardar en este capítulo');
        return;
    }

    const pasajeExistente = obtenerPasajeGuardadoDeCapituloCompleto(libro, capitulo);
    if (pasajeExistente) {
        pasajesGuardados = pasajesGuardados.filter(item => item.id !== pasajeExistente.id);
        guardarPasajesGuardados();
        lanzarToast(`Capítulo quitado de pasajes guardados: ${formatearReferenciaPasajeGuardado(pasajeExistente)}`);
        actualizarBotonGuardarCapituloPasajeUI(libro, capitulo);
        refrescarPanelGuardadosSiVisible();
        return;
    }

    const resultado = guardarPasajeGuardado(libro, capitulo, rango.desde, rango.hasta);
    lanzarToast(resultado.mensaje);
    actualizarBotonGuardarCapituloPasajeUI(libro, capitulo);
    refrescarPanelGuardadosSiVisible();
}

function guardarCapituloActualComoPasaje(libro = libroActual, capitulo = capituloActual) {
    toggleCapituloActualComoPasaje(libro, capitulo);
}

async function guardarPasajeDesdeVersiculo(libro, capitulo, desde) {
    const versiculos = obtenerVersiculosLeiblesCapitulo(libro, capitulo).filter(versiculo => versiculo >= desde);
    if (versiculos.length === 0) {
        lanzarToast('No encontramos versículos para armar ese pasaje');
        return;
    }

    const ultimoVersiculo = versiculos[versiculos.length - 1];
    const referenciaInicio = formatearReferenciaCompartida(libro, capitulo, desde);
    const respuesta = await pedirTextoLumina(
        'Guardar pasaje',
        `El pasaje empieza en ${referenciaInicio}. Escribí el versículo final, entre ${desde} y ${ultimoVersiculo}.`,
        {
            etiqueta: 'Versículo final',
            valorInicial: String(desde),
            placeholder: String(ultimoVersiculo),
            maxLength: 4,
            textoConfirmar: 'Guardar'
        }
    );
    if (respuesta === null) return;

    const hasta = Number.parseInt(String(respuesta).trim(), 10);
    if (!Number.isInteger(hasta) || hasta < desde || hasta > ultimoVersiculo) {
        lanzarToast(`Usá un número entre ${desde} y ${ultimoVersiculo}`);
        return;
    }

    const resultado = guardarPasajeGuardado(libro, capitulo, desde, hasta);
    lanzarToast(resultado.mensaje);
    actualizarBotonGuardarCapituloPasajeUI(libro, capitulo);
    refrescarPanelGuardadosSiVisible();
}

async function renombrarPasajeGuardado(pasajeId) {
    const pasaje = obtenerPasajeGuardadoPorId(pasajeId);
    if (!pasaje) return;

    const nuevoTitulo = await pedirTextoLumina(
        'Nombrar pasaje',
        'Podés darle un título breve para reconocerlo más rápido.',
        {
            etiqueta: 'Título',
            valorInicial: pasaje.titulo || formatearReferenciaPasajeGuardado(pasaje),
            placeholder: 'Ej.: Camino de Emaús',
            maxLength: 80,
            textoConfirmar: 'Guardar'
        }
    );
    if (nuevoTitulo === null) return;

    pasaje.titulo = normalizarTituloPasajeGuardado(nuevoTitulo);
    pasaje.updatedAt = new Date().toISOString();
    pasajesGuardados = ordenarPasajesGuardados(pasajesGuardados);
    guardarPasajesGuardados();
    lanzarToast('Pasaje actualizado');
    refrescarPanelGuardadosSiVisible();
}

async function eliminarPasajeGuardado(pasajeId) {
    const pasaje = obtenerPasajeGuardadoPorId(pasajeId);
    if (!pasaje) return;

    const confirmar = await confirmarLumina(
        'Eliminar pasaje',
        `¿Eliminar "${pasaje.titulo || formatearReferenciaPasajeGuardado(pasaje)}" de tus pasajes guardados?`,
        {
            textoConfirmar: 'Eliminar',
            peligro: true
        }
    );
    if (!confirmar) return;

    pasajesGuardados = pasajesGuardados.filter(item => item.id !== pasajeId);
    guardarPasajesGuardados();
    lanzarToast('Pasaje eliminado');
    actualizarBotonGuardarCapituloPasajeUI(libroActual, capituloActual);
    refrescarPanelGuardadosSiVisible();
}

async function copiarPasajeGuardadoComoTexto(pasajeId) {
    const pasaje = obtenerPasajeGuardadoPorId(pasajeId);
    if (!pasaje) return;

    const cuerpo = obtenerTextoPasajeGuardado(pasaje);
    if (!cuerpo) {
        lanzarToast('No pudimos preparar el texto del pasaje');
        return;
    }

    const titulo = pasaje.titulo || formatearReferenciaPasajeGuardado(pasaje);
    const contenido = `${titulo}\n${formatearReferenciaPasajeGuardado(pasaje)}\n\n${cuerpo}\n\n- Compartido desde Lumina`;

    try {
        await navigator.clipboard.writeText(contenido);
        lanzarToast('Pasaje copiado como texto');
    } catch (error) {
        console.warn('No se pudo copiar el pasaje. Usamos compartir nativo.', error);
        await compartirTexto(contenido, titulo);
    }
}

function resaltarPasajeGuardadoEnLectura(pasaje) {
    if (!pasaje) return;
    document.querySelectorAll('.pasaje-guardado-resaltado').forEach(elemento => {
        elemento.classList.remove('pasaje-guardado-resaltado');
    });

    for (let versiculo = pasaje.desde; versiculo <= pasaje.hasta; versiculo++) {
        const tarjeta = document.getElementById(`verse_${pasaje.libro}_${pasaje.capitulo}_${versiculo}`);
        tarjeta?.classList.add('pasaje-guardado-resaltado');
    }

    setTimeout(() => {
        document.querySelectorAll('.pasaje-guardado-resaltado').forEach(elemento => {
            elemento.classList.remove('pasaje-guardado-resaltado');
        });
    }, 3600);
}

async function abrirPasajeGuardado(pasajeId) {
    const pasaje = obtenerPasajeGuardadoPorId(pasajeId);
    if (!pasaje) return;

    cerrarPanel('panel-favoritos');
    await irAVersiculo(pasaje.libro, pasaje.capitulo, pasaje.desde);

    resaltarPasajeGuardadoEnLectura(pasaje);
}

function generarIdColeccionVersiculos() {
    return `coleccion_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

const COLECCION_FAVORITOS_VIRTUAL_ID = '__lumina_favoritos__';
const LIMITE_NOMBRE_COLECCION = 60;

function esColeccionFavoritosVirtualId(coleccionId) {
    return String(coleccionId || '') === COLECCION_FAVORITOS_VIRTUAL_ID;
}

function esColeccionFavoritosVirtual(coleccion) {
    return esColeccionFavoritosVirtualId(coleccion?.id);
}

function normalizarNombreColeccionVersiculos(nombre) {
    return String(nombre || '').trim().replace(/\s+/g, ' ');
}

function limitarNombreColeccionVersiculos(nombre, limite = LIMITE_NOMBRE_COLECCION) {
    const normalizado = normalizarNombreColeccionVersiculos(nombre);
    if (normalizado.length <= limite) return normalizado;
    return normalizarNombreColeccionVersiculos(normalizado.slice(0, limite));
}

function obtenerClaveVersiculoColeccion(libro, capitulo, versiculo) {
    return `${String(libro || '').trim()}_${Number(capitulo)}_${Number(versiculo)}`;
}

function normalizarModoOrdenColeccion(modo) {
    return modo === 'manual' ? 'manual' : 'biblico';
}

function compararEntradasColeccionSegunBiblia(a, b) {
    const ordenLibroA = ORDEN_LIBROS_BIBLICOS.get(a.libro);
    const ordenLibroB = ORDEN_LIBROS_BIBLICOS.get(b.libro);

    if (ordenLibroA !== ordenLibroB) {
        if (Number.isFinite(ordenLibroA) && Number.isFinite(ordenLibroB)) {
            return ordenLibroA - ordenLibroB;
        }
        if (Number.isFinite(ordenLibroA)) return -1;
        if (Number.isFinite(ordenLibroB)) return 1;
        return String(a.libro || '').localeCompare(String(b.libro || ''), 'es');
    }

    if (Number(a.capitulo) !== Number(b.capitulo)) {
        return Number(a.capitulo) - Number(b.capitulo);
    }

    if (Number(a.versiculo) !== Number(b.versiculo)) {
        return Number(a.versiculo) - Number(b.versiculo);
    }

    return String(a.texto || '').localeCompare(String(b.texto || ''), 'es');
}

function ordenarVersiculosColeccionSegunBiblia(versiculos) {
    return [...versiculos].sort(compararEntradasColeccionSegunBiblia);
}

function obtenerVersiculosColeccionOrdenados(coleccion) {
    if (!coleccion) return [];
    if (coleccion.modoOrden === 'manual') return [...coleccion.versiculos];
    return ordenarVersiculosColeccionSegunBiblia(coleccion.versiculos);
}

function obtenerVersiculosFavoritosComoColeccion() {
    const entradas = [];

    for (const key of favoritos) {
        const favoritoVersiculo = parsearClaveFavoritoVersiculo(key);
        if (!favoritoVersiculo) continue;

        const { libro, capitulo, versiculo } = favoritoVersiculo;
        const texto = obtenerTextoFavoritoVersiculo(libro, capitulo, versiculo);

        entradas.push({
            libro,
            capitulo,
            versiculo,
            texto: String(texto || '').trim(),
            agregadoEn: ''
        });
    }

    return ordenarVersiculosColeccionSegunBiblia(entradas);
}

function obtenerColeccionFavoritosVirtual() {
    return {
        id: COLECCION_FAVORITOS_VIRTUAL_ID,
        nombre: 'Favoritos',
        createdAt: '',
        updatedAt: '',
        modoOrden: 'biblico',
        virtual: true,
        versiculos: obtenerVersiculosFavoritosComoColeccion()
    };
}

function coleccionUsaOrdenManual(coleccion) {
    return normalizarModoOrdenColeccion(coleccion?.modoOrden) === 'manual';
}

function normalizarEntradaColeccionVersiculos(item) {
    if (!item || typeof item !== 'object') return null;

    const libro = resolverNombreLibroBiblico(item.libro);
    const capitulo = Number(item.capitulo);
    const versiculo = Number(item.versiculo);
    const texto = String(item.texto || '').trim();

    if (!libro || !Number.isFinite(capitulo) || capitulo <= 0 || !Number.isFinite(versiculo) || versiculo <= 0) {
        return null;
    }

    return {
        libro,
        capitulo,
        versiculo,
        texto,
        agregadoEn: typeof item.agregadoEn === 'string' && item.agregadoEn ? item.agregadoEn : new Date().toISOString()
    };
}

function normalizarColeccionVersiculos(item) {
    if (!item || typeof item !== 'object') return null;

    const nombre = normalizarNombreColeccionVersiculos(item.nombre);
    if (!nombre) return null;
    const modoOrden = normalizarModoOrdenColeccion(item.modoOrden);

    const entradasNormalizadas = Array.isArray(item.versiculos)
        ? item.versiculos.map(normalizarEntradaColeccionVersiculos).filter(Boolean)
        : [];
    const vistas = new Set();
    const versiculos = entradasNormalizadas.filter(entrada => {
        const clave = obtenerClaveVersiculoColeccion(entrada.libro, entrada.capitulo, entrada.versiculo);
        if (vistas.has(clave)) return false;
        vistas.add(clave);
        return true;
    });
    const createdAt = typeof item.createdAt === 'string' && item.createdAt ? item.createdAt : new Date().toISOString();
    const updatedAt = typeof item.updatedAt === 'string' && item.updatedAt ? item.updatedAt : createdAt;

    return {
        id: String(item.id || generarIdColeccionVersiculos()),
        nombre,
        createdAt,
        updatedAt,
        modoOrden,
        versiculos: modoOrden === 'manual' ? versiculos : ordenarVersiculosColeccionSegunBiblia(versiculos)
    };
}

function obtenerColeccionVersiculosPorId(coleccionId) {
    if (esColeccionFavoritosVirtualId(coleccionId)) {
        return obtenerColeccionFavoritosVirtual();
    }

    return coleccionesVersiculos.find(coleccion => coleccion.id === coleccionId) || null;
}

function obtenerColeccionesVersiculosOrdenadas() {
    return [...coleccionesVersiculos].sort((a, b) => {
        const fechaA = Date.parse(a.updatedAt || a.createdAt || 0) || 0;
        const fechaB = Date.parse(b.updatedAt || b.createdAt || 0) || 0;
        return fechaB - fechaA || a.nombre.localeCompare(b.nombre, 'es');
    });
}

function obtenerColeccionesPanelGuardados() {
    return [
        obtenerColeccionFavoritosVirtual(),
        ...obtenerColeccionesVersiculosOrdenadas()
    ];
}

function buscarColeccionVersiculosPorNombre(nombre) {
    const nombreNormalizado = normalizarNombreColeccionVersiculos(nombre).toLocaleLowerCase('es');
    if (!nombreNormalizado) return null;
    if (nombreNormalizado === 'favoritos') return obtenerColeccionFavoritosVirtual();

    return coleccionesVersiculos.find(
        coleccion => normalizarNombreColeccionVersiculos(coleccion.nombre).toLocaleLowerCase('es') === nombreNormalizado
    ) || null;
}

function crearColeccionVersiculos(nombre) {
    const nombreNormalizado = limitarNombreColeccionVersiculos(nombre);
    if (!nombreNormalizado) {
        return { coleccion: null, creada: false, mensaje: 'Poné un nombre para la colección' };
    }

    const existente = buscarColeccionVersiculosPorNombre(nombreNormalizado);
    if (existente) {
        return {
            coleccion: existente,
            creada: false,
            mensaje: esColeccionFavoritosVirtual(existente)
                ? 'Favoritos ya existe como colección automática'
                : 'Ya existe una colección con ese nombre'
        };
    }

    const ahora = new Date().toISOString();
    const nuevaColeccion = {
        id: generarIdColeccionVersiculos(),
        nombre: nombreNormalizado,
        createdAt: ahora,
        updatedAt: ahora,
        modoOrden: 'biblico',
        versiculos: []
    };

    coleccionesVersiculos = [nuevaColeccion, ...coleccionesVersiculos];
    ultimaColeccionVersiculosId = nuevaColeccion.id;
    guardarColeccionesVersiculos();
    return { coleccion: nuevaColeccion, creada: true, mensaje: `Colección "${nombreNormalizado}" creada` };
}

function obtenerNombreCopiaColeccionVersiculos(nombreBase) {
    const base = limitarNombreColeccionVersiculos(nombreBase) || 'Colección';

    for (let contador = 1; contador < 1000; contador++) {
        const sufijo = contador === 1 ? '(copia)' : `(copia ${contador})`;
        const limiteBase = Math.max(1, LIMITE_NOMBRE_COLECCION - sufijo.length - 1);
        const baseRecortada = limitarNombreColeccionVersiculos(base, limiteBase) || 'Colección';
        const candidato = limitarNombreColeccionVersiculos(`${baseRecortada} ${sufijo}`);

        if (!buscarColeccionVersiculosPorNombre(candidato)) {
            return candidato;
        }
    }

    return limitarNombreColeccionVersiculos(`Copia ${Date.now()}`);
}

function duplicarColeccionVersiculos(coleccionId, nuevoNombre) {
    const coleccionOrigen = obtenerColeccionVersiculosPorId(coleccionId);
    if (!coleccionOrigen) {
        return { ok: false, mensaje: 'No encontramos esa colección' };
    }

    const nombreNormalizado = limitarNombreColeccionVersiculos(nuevoNombre);
    if (!nombreNormalizado) {
        return { ok: false, mensaje: 'Poné un nombre para la copia' };
    }

    if (buscarColeccionVersiculosPorNombre(nombreNormalizado)) {
        return { ok: false, mensaje: 'Ya existe una colección con ese nombre' };
    }

    const ahora = new Date().toISOString();
    const versiculos = obtenerVersiculosColeccionOrdenados(coleccionOrigen).map(item => ({
        libro: item.libro,
        capitulo: item.capitulo,
        versiculo: item.versiculo,
        texto: String(item.texto || '').trim(),
        agregadoEn: ahora
    }));

    const copia = {
        id: generarIdColeccionVersiculos(),
        nombre: nombreNormalizado,
        createdAt: ahora,
        updatedAt: ahora,
        modoOrden: normalizarModoOrdenColeccion(coleccionOrigen.modoOrden),
        versiculos
    };

    coleccionesVersiculos = [copia, ...coleccionesVersiculos];
    ultimaColeccionVersiculosId = copia.id;
    guardarColeccionesVersiculos();

    return {
        ok: true,
        mensaje: `Colección "${nombreNormalizado}" creada como copia`,
        coleccion: copia
    };
}

function coleccionTieneVersiculo(coleccion, libro, capitulo, versiculo) {
    if (!coleccion) return false;
    const claveBuscada = obtenerClaveVersiculoColeccion(libro, capitulo, versiculo);
    return coleccion.versiculos.some(item => obtenerClaveVersiculoColeccion(item.libro, item.capitulo, item.versiculo) === claveBuscada);
}

function agregarVersiculoAColeccion(coleccionId, libro, capitulo, versiculo, texto) {
    if (esColeccionFavoritosVirtualId(coleccionId)) {
        const key = obtenerClaveFavoritoVersiculo(libro, capitulo, versiculo);
        if (favoritos.has(key)) {
            return {
                agregado: false,
                duplicado: true,
                coleccion: obtenerColeccionFavoritosVirtual(),
                mensaje: 'Ese versículo ya está en Favoritos'
            };
        }

        favoritos.add(key);
        guardarFavoritos();
        actualizarEstrella(libro, capitulo, versiculo);
        return {
            agregado: true,
            duplicado: false,
            coleccion: obtenerColeccionFavoritosVirtual(),
            mensaje: 'Versículo agregado a Favoritos'
        };
    }

    const coleccion = obtenerColeccionVersiculosPorId(coleccionId);
    if (!coleccion) {
        return { agregado: false, duplicado: false, coleccion: null, mensaje: 'No encontramos esa colección' };
    }

    if (coleccionTieneVersiculo(coleccion, libro, capitulo, versiculo)) {
        ultimaColeccionVersiculosId = coleccion.id;
        guardarColeccionesVersiculos();
        return { agregado: false, duplicado: true, coleccion, mensaje: `Ese versículo ya está en "${coleccion.nombre}"` };
    }

    const nuevaEntrada = {
        libro,
        capitulo,
        versiculo,
        texto: String(texto || '').trim(),
        agregadoEn: new Date().toISOString()
    };

    coleccion.versiculos = coleccionUsaOrdenManual(coleccion)
        ? [...coleccion.versiculos, nuevaEntrada]
        : ordenarVersiculosColeccionSegunBiblia([...coleccion.versiculos, nuevaEntrada]);
    coleccion.updatedAt = new Date().toISOString();
    ultimaColeccionVersiculosId = coleccion.id;
    guardarColeccionesVersiculos();

    return { agregado: true, duplicado: false, coleccion, mensaje: `Versículo agregado a "${coleccion.nombre}"` };
}

function quitarVersiculoDeColeccion(coleccionId, libro, capitulo, versiculo) {
    if (esColeccionFavoritosVirtualId(coleccionId)) {
        const key = obtenerClaveFavoritoVersiculo(libro, capitulo, versiculo);
        if (!favoritos.has(key)) return false;

        favoritos.delete(key);
        guardarFavoritos();
        actualizarEstrella(libro, capitulo, versiculo);
        return true;
    }

    const coleccion = obtenerColeccionVersiculosPorId(coleccionId);
    if (!coleccion) return false;

    const longitudAnterior = coleccion.versiculos.length;
    coleccion.versiculos = coleccion.versiculos.filter(
        item => obtenerClaveVersiculoColeccion(item.libro, item.capitulo, item.versiculo) !== obtenerClaveVersiculoColeccion(libro, capitulo, versiculo)
    );

    if (coleccion.versiculos.length === longitudAnterior) return false;

    coleccion.updatedAt = new Date().toISOString();
    guardarColeccionesVersiculos();
    return true;
}

function eliminarColeccionVersiculos(coleccionId) {
    if (esColeccionFavoritosVirtualId(coleccionId)) return false;

    const longitudAnterior = coleccionesVersiculos.length;
    coleccionesVersiculos = coleccionesVersiculos.filter(coleccion => coleccion.id !== coleccionId);

    if (coleccionesVersiculos.length === longitudAnterior) return false;

    if (ultimaColeccionVersiculosId === coleccionId) {
        ultimaColeccionVersiculosId = coleccionesVersiculos[0]?.id || null;
    }

    guardarColeccionesVersiculos();
    return true;
}

function renombrarColeccionVersiculos(coleccionId, nuevoNombre) {
    if (esColeccionFavoritosVirtualId(coleccionId)) {
        return { ok: false, mensaje: 'Favoritos es una colección automática' };
    }

    const coleccion = obtenerColeccionVersiculosPorId(coleccionId);
    if (!coleccion) {
        return { ok: false, mensaje: 'No encontramos esa colección' };
    }

    const nombreNormalizado = limitarNombreColeccionVersiculos(nuevoNombre);
    if (!nombreNormalizado) {
        return { ok: false, mensaje: 'Poné un nombre para la colección' };
    }

    const duplicada = coleccionesVersiculos.find(
        item => item.id !== coleccionId
            && normalizarNombreColeccionVersiculos(item.nombre).toLocaleLowerCase('es') === nombreNormalizado.toLocaleLowerCase('es')
    );
    if (duplicada) {
        return { ok: false, mensaje: 'Ya existe otra colección con ese nombre' };
    }

    coleccion.nombre = nombreNormalizado;
    coleccion.updatedAt = new Date().toISOString();
    guardarColeccionesVersiculos();
    return { ok: true, mensaje: `Colección renombrada a "${nombreNormalizado}"`, coleccion };
}

function moverVersiculoEnColeccion(coleccionId, libro, capitulo, versiculo, direccion) {
    if (esColeccionFavoritosVirtualId(coleccionId)) {
        return { ok: false, coleccion: obtenerColeccionFavoritosVirtual() };
    }

    const coleccion = obtenerColeccionVersiculosPorId(coleccionId);
    if (!coleccion) return { ok: false, coleccion: null };

    const desplazamiento = direccion === 'arriba'
        ? -1
        : direccion === 'abajo'
            ? 1
            : 0;
    if (!desplazamiento) return { ok: false, coleccion };

    const versiculosOrdenados = obtenerVersiculosColeccionOrdenados(coleccion);
    const claveBuscada = obtenerClaveVersiculoColeccion(libro, capitulo, versiculo);
    const indiceActual = versiculosOrdenados.findIndex(
        item => obtenerClaveVersiculoColeccion(item.libro, item.capitulo, item.versiculo) === claveBuscada
    );
    if (indiceActual === -1) return { ok: false, coleccion };

    const nuevoIndice = indiceActual + desplazamiento;
    if (nuevoIndice < 0 || nuevoIndice >= versiculosOrdenados.length) {
        return { ok: false, coleccion };
    }

    [versiculosOrdenados[indiceActual], versiculosOrdenados[nuevoIndice]] = [versiculosOrdenados[nuevoIndice], versiculosOrdenados[indiceActual]];

    coleccion.versiculos = versiculosOrdenados;
    coleccion.modoOrden = 'manual';
    coleccion.updatedAt = new Date().toISOString();
    ultimaColeccionVersiculosId = coleccion.id;
    guardarColeccionesVersiculos();
    return { ok: true, coleccion };
}

function restablecerOrdenBiblicoColeccion(coleccionId) {
    if (esColeccionFavoritosVirtualId(coleccionId)) {
        return { ok: false, mensaje: 'Favoritos ya se ordena automáticamente' };
    }

    const coleccion = obtenerColeccionVersiculosPorId(coleccionId);
    if (!coleccion) {
        return { ok: false, mensaje: 'No encontramos esa colección' };
    }

    coleccion.versiculos = ordenarVersiculosColeccionSegunBiblia(coleccion.versiculos);
    coleccion.modoOrden = 'biblico';
    coleccion.updatedAt = new Date().toISOString();
    ultimaColeccionVersiculosId = coleccion.id;
    guardarColeccionesVersiculos();
    return { ok: true, mensaje: `Orden bíblico restaurado en "${coleccion.nombre}"`, coleccion };
}

function formatearFechaColeccion(fechaIso) {
    if (!fechaIso) return '';
    const fecha = new Date(fechaIso);
    if (Number.isNaN(fecha.getTime())) return '';
    return fecha.toLocaleDateString('es-AR', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    });
}

function obtenerClaveFavoritoVersiculo(libro, capitulo, versiculo) {
    return `versiculo:${libro}_${capitulo}_${versiculo}`;
}

function normalizarClaveNombreLibroBiblico(nombre) {
    return String(nombre || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[()]/g, ' ')
        .replace(/\s+/g, ' ')
        .toUpperCase()
        .trim();
}

function repararMojibakeUtf8(texto) {
    const valor = String(texto || '');
    if (!/[ÃÂ]/.test(valor) || typeof TextDecoder === 'undefined') return valor;

    try {
        const bytes = Uint8Array.from([...valor].map(caracter => caracter.charCodeAt(0) & 0xff));
        return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    } catch (_) {
        return valor;
    }
}

function resolverNombreLibroBiblico(nombre) {
    const valor = String(nombre || '').trim();
    if (!valor) return '';

    const reparado = repararMojibakeUtf8(valor);
    const candidatos = reparado === valor ? [valor] : [valor, reparado];

    for (const candidato of candidatos) {
        if (ORDEN_LIBROS_BIBLICOS.has(candidato)) return candidato;

        const nombreCanonico = mapaNombres[normalizarClaveNombreLibroBiblico(candidato)];
        if (nombreCanonico) return nombreCanonico;
    }

    return valor;
}

function parsearClaveFavoritoVersiculo(key) {
    if (!String(key || '').startsWith('versiculo:')) return null;

    const partes = String(key).slice('versiculo:'.length).split('_');
    if (partes.length < 3) return null;

    const versiculo = Number(partes.pop());
    const capitulo = Number(partes.pop());
    const libro = resolverNombreLibroBiblico(partes.join('_'));

    if (!libro || !Number.isFinite(capitulo) || capitulo <= 0 || !Number.isFinite(versiculo) || versiculo <= 0) {
        return null;
    }

    return { libro, capitulo, versiculo };
}

function obtenerTextoFavoritoVersiculo(libro, capitulo, versiculo) {
    return String(
        obtenerTextoReferenciaBiblica(libro, capitulo, versiculo)
        || bibleContent?.[libro]?.[String(capitulo)]?.[String(versiculo)]
        || bibleContent?.[libro]?.[capitulo]?.[versiculo]
        || ''
    ).trim();
}

function hayFavoritosDeVersiculos() {
    for (const key of favoritos) {
        if (parsearClaveFavoritoVersiculo(key)) return true;
    }

    return false;
}

function obtenerIdentificadorFavoritoVersiculo(libro, capitulo, versiculo) {
    return `${libro}_${capitulo}_${versiculo}`;
}

function obtenerNodosFavoritoVersiculo(libro, capitulo, versiculo) {
    const identificador = obtenerIdentificadorFavoritoVersiculo(libro, capitulo, versiculo);
    return Array.from(document.querySelectorAll('[data-favorito-versiculo]'))
        .filter(nodo => nodo.dataset.favoritoVersiculo === identificador);
}

function obtenerClaveFavoritoComentario(libro, capitulo, versiculo, tipo, idx) {
    return `comentario:${libro}_${capitulo}_${versiculo}_${tipo}_${idx}`;
}

function obtenerIdentificadorFavoritoComentario(libro, capitulo, versiculo, tipo, idx) {
    return `${libro}_${capitulo}_${versiculo}_${tipo}_${idx}`;
}

function obtenerNodosFavoritoComentario(libro, capitulo, versiculo, tipo, idx) {
    const identificador = obtenerIdentificadorFavoritoComentario(libro, capitulo, versiculo, tipo, idx);
    return Array.from(document.querySelectorAll('[data-favorito-comentario]'))
        .filter(nodo => nodo.dataset.favoritoComentario === identificador);
}

function toggleFavoritoVersiculo(libro, capitulo, versiculo) {
    const key = obtenerClaveFavoritoVersiculo(libro, capitulo, versiculo);
    if (favoritos.has(key)) favoritos.delete(key);
    else favoritos.add(key);
    guardarFavoritos();
    actualizarEstrella(libro, capitulo, versiculo);

    const stars = obtenerNodosFavoritoVersiculo(libro, capitulo, versiculo);

    if (stars.length > 0) {
        if (favoritos.has(obtenerClaveFavoritoVersiculo(libro, capitulo, versiculo))) {
            stars.forEach(star => star.classList.add('animacion-fav'));
            lanzarToast("Versículo guardado");
        } else {
            lanzarToast("Versículo quitado");
        }

        setTimeout(() => {
            stars.forEach(star => star.classList.remove('animacion-fav'));
        }, 300);
    }
    refrescarPanelGuardadosSiVisible();
}
function toggleFavoritoComentario(libro, capitulo, versiculo, tipo, idx) {
    const key = obtenerClaveFavoritoComentario(libro, capitulo, versiculo, tipo, idx);
    const seAgrega = !favoritos.has(key);

    if (seAgrega) favoritos.add(key);
    else favoritos.delete(key);

    guardarFavoritos();
    actualizarFavoritoComentarioUI(libro, capitulo, versiculo, tipo, idx);

    const stars = obtenerNodosFavoritoComentario(libro, capitulo, versiculo, tipo, idx);

    if (stars.length > 0) {
        if (seAgrega) {
            stars.forEach(star => star.classList.add('animacion-fav'));
            lanzarToast(tipo === 'personal' ? 'Nota guardada en favoritos' : 'Comentario guardado en favoritos');
        } else {
            lanzarToast(tipo === 'personal' ? 'Nota quitada de favoritos' : 'Comentario quitado de favoritos');
        }

        setTimeout(() => {
            stars.forEach(star => star.classList.remove('animacion-fav'));
        }, 300);
    }
    refrescarPanelGuardadosSiVisible();
}
function esFavoritoVersiculo(libro, capitulo, versiculo) {
    return favoritos.has(obtenerClaveFavoritoVersiculo(libro, capitulo, versiculo));
}
function esFavoritoComentario(libro, capitulo, versiculo, tipo, idx) {
    return favoritos.has(obtenerClaveFavoritoComentario(libro, capitulo, versiculo, tipo, idx));
}
function actualizarEstrella(libro, capitulo, versiculo) {
    const esFavorito = esFavoritoVersiculo(libro, capitulo, versiculo);
    const textoAccion = esFavorito ? 'Quitar de favoritos' : 'Agregar a favoritos';
    const label = `${textoAccion} ${libro} ${capitulo}, ${versiculo}`;

    obtenerNodosFavoritoVersiculo(libro, capitulo, versiculo).forEach(starSpan => {
        starSpan.classList.toggle("activa", esFavorito);
        starSpan.textContent = esFavorito ? "\u2605" : "\u2606";
        starSpan.setAttribute('title', textoAccion);
        starSpan.setAttribute('aria-label', label);
        starSpan.setAttribute('aria-pressed', esFavorito ? 'true' : 'false');
    });
}

function actualizarFavoritoComentarioUI(libro, capitulo, versiculo, tipo, idx) {
    const esFavorito = esFavoritoComentario(libro, capitulo, versiculo, tipo, idx);
    const textoAccion = esFavorito ? 'Quitar de favoritos' : 'Agregar a favoritos';
    const descripcion = tipo === 'personal' ? 'nota' : 'comentario';
    const referencia = esReferenciaPrefacioTradicion(capitulo, versiculo)
        ? formatearReferenciaPrefacio(libro, capitulo)
        : formatearReferenciaCompartida(libro, capitulo, versiculo);
    const label = referencia
        ? `${textoAccion} ${descripcion} de ${referencia}`
        : `${textoAccion} ${descripcion}`;

    obtenerNodosFavoritoComentario(libro, capitulo, versiculo, tipo, idx).forEach(star => {
        star.classList.toggle('activa', esFavorito);
        star.setAttribute('title', textoAccion);
        star.setAttribute('aria-label', label);
        star.setAttribute('aria-pressed', esFavorito ? 'true' : 'false');
    });
}

function obtenerOrdenLibroBiblico(libro) {
    return ORDEN_LIBROS_BIBLICOS.get(libro) ?? Number.MAX_SAFE_INTEGER;
}

function truncarTextoFavorito(texto, maximo = 120) {
    const limpio = String(texto || '').trim();
    if (limpio.length <= maximo) return limpio;
    return `${limpio.slice(0, maximo).trimEnd()}…`;
}

function compararFavoritosPorOrdenBiblico(a, b) {
    return obtenerOrdenLibroBiblico(a.libro) - obtenerOrdenLibroBiblico(b.libro)
        || a.capitulo - b.capitulo
        || a.versiculo - b.versiculo
        || (a.idx ?? 0) - (b.idx ?? 0);
}

function obtenerFavoritosClasificados() {
    const grupos = {
        versiculos: [],
        comentarios: [],
        notas: []
    };

    for (const key of favoritos) {
        const favoritoVersiculo = parsearClaveFavoritoVersiculo(key);

        if (favoritoVersiculo) {
            const { libro, capitulo, versiculo } = favoritoVersiculo;
            const texto = obtenerTextoFavoritoVersiculo(libro, capitulo, versiculo);

            grupos.versiculos.push({
                libro,
                capitulo,
                versiculo,
                texto: texto || 'Texto bíblico pendiente de cargar.'
            });
            continue;
        }

        if (!key.startsWith('comentario:')) continue;

        const parts = key.substring(11).split('_');
        const libro = parts[0];
        const capitulo = parseInt(parts[1], 10);
        const versiculo = parseFloat(parts[2]);
        const tipo = parts[3];
        const idx = parseInt(parts[4], 10);

        if (!Number.isInteger(idx)) continue;

        if (tipo === 'tradicion') {
            const comentarios = esReferenciaPrefacioTradicion(capitulo, versiculo)
                ? obtenerComentariosPrefacio(libro, capitulo)
                : obtenerComentarios(libro, capitulo, versiculo);
            const comentario = comentarios[idx];
            if (!comentario) continue;

            grupos.comentarios.push({
                libro,
                capitulo,
                versiculo,
                idx,
                prefacio: esReferenciaPrefacioTradicion(capitulo, versiculo),
                autor: comentario.autor || 'Tradición',
                texto: comentario.texto || ''
            });
            continue;
        }

        if (tipo === 'personal') {
            const notas = obtenerNotasPersonales(libro, capitulo, versiculo);
            const nota = notas[idx];
            if (!nota) continue;

            grupos.notas.push({
                libro,
                capitulo,
                versiculo,
                idx,
                fecha: nota?.fecha || '',
                fechaEditada: nota?.fechaEditada || '',
                texto: obtenerTextoNotaPersonal(nota)
            });
        }
    }

    grupos.versiculos.sort(compararFavoritosPorOrdenBiblico);
    grupos.comentarios.sort(compararFavoritosPorOrdenBiblico);
    grupos.notas.sort(compararFavoritosPorOrdenBiblico);

    return grupos;
}

function configurarEntradaPanelFavoritos(entrada, onOpen) {
    entrada.setAttribute('role', 'button');
    entrada.tabIndex = 0;
    entrada.addEventListener('click', onOpen);
    entrada.addEventListener('keydown', (event) => {
        if (event.target !== entrada) return;
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onOpen();
        }
    });
}

function crearBotonFavoritoVersiculo(item) {
    const entrada = document.createElement('div');
    const referencia = formatearReferenciaCompartida(item.libro, item.capitulo, item.versiculo);
    const favorito = esFavoritoVersiculo(item.libro, item.capitulo, item.versiculo);
    const accionFavorito = favorito ? 'Quitar de favoritos' : 'Agregar a favoritos';
    const identificadorFavorito = obtenerIdentificadorFavoritoVersiculo(item.libro, item.capitulo, item.versiculo);

    entrada.className = 'favorito-entrada favorito-item favorito-item-versiculo';
    entrada.innerHTML = `
        <div class="favorito-entrada-superior">
            <div class="favorito-entrada-contenido">
                <div class="favorito-entrada-cabecera">
                    <i class="fas fa-bible favorito-entrada-icono" aria-hidden="true"></i>
                    <span class="favorito-entrada-ref">${escapeHtml(referencia)}</span>
                </div>
                <p class="favorito-entrada-texto">${escapeHtml(item.texto)}</p>
            </div>
            <button
                type="button"
                data-favorito-versiculo="${identificadorFavorito}"
                class="favorito-entrada-fav estrella-fav ${favorito ? 'activa' : ''}"
                title="${accionFavorito}"
                aria-label="${accionFavorito} ${escapeHtml(referencia)}"
                aria-pressed="${favorito ? 'true' : 'false'}">${favorito ? '★' : '☆'}</button>
        </div>
    `;
    configurarEntradaPanelFavoritos(entrada, () => {
        cerrarPanel('panel-favoritos');
        irAVersiculo(item.libro, item.capitulo, item.versiculo);
    });

    const botonFavorito = entrada.querySelector('[data-favorito-versiculo]');
    botonFavorito?.addEventListener('click', (event) => {
        event.stopPropagation();
        toggleFavoritoVersiculo(item.libro, item.capitulo, item.versiculo);
    });

    return entrada;
}

async function abrirFavoritoAnotacion(libro, capitulo, versiculo, tipo, idx, opciones = {}) {
    cerrarPanel('panel-busqueda');
    cerrarPanel('panel-favoritos');

    if (tipo === 'tradicion' && esReferenciaPrefacioTradicion(capitulo, versiculo)) {
        abrirPrefacio(libro, capitulo, opciones);
        return;
    }

    const esBusqueda = opciones?.origen === 'busqueda';
    await irAVersiculo(
        libro,
        capitulo,
        versiculo,
        esBusqueda ? 'busqueda' : '',
        opciones?.terminoBusqueda || ''
    );
    abrirPanel(
        libro,
        capitulo,
        versiculo,
        bibleContent[libro]?.[capitulo]?.[versiculo] || "",
        {
            tipoLlegada: tipo,
            idxLlegada: idx,
            terminoBusqueda: opciones?.terminoBusqueda || '',
            editarNota: opciones?.editarNota === true && tipo === 'personal'
        }
    );
}

function crearBotonFavoritoComentario(item) {
    const referencia = item.prefacio
        ? formatearReferenciaPrefacio(item.libro, item.capitulo)
        : formatearReferenciaComentarioTradicion(item.libro, item.capitulo, item.versiculo);
    const favorito = esFavoritoComentario(item.libro, item.capitulo, item.versiculo, 'tradicion', item.idx);
    const accionFavorito = favorito ? 'Quitar de favoritos' : 'Agregar a favoritos';
    const identificadorFavorito = obtenerIdentificadorFavoritoComentario(item.libro, item.capitulo, item.versiculo, 'tradicion', item.idx);
    const entrada = document.createElement('div');

    entrada.className = 'favorito-entrada favorito-item';
    entrada.innerHTML = `
        <div class="favorito-entrada-superior">
            <div class="favorito-entrada-contenido">
                <div class="favorito-entrada-cabecera">
                    <i class="fas fa-comment-dots favorito-entrada-icono" aria-hidden="true"></i>
                    <span class="favorito-entrada-ref">${escapeHtml(referencia)}</span>
                </div>
                <p class="favorito-entrada-meta">${escapeHtml(item.autor)}</p>
                <p class="favorito-entrada-texto">"${escapeHtml(truncarTextoFavorito(item.texto))}"</p>
            </div>
            <button
                type="button"
                data-favorito-comentario="${identificadorFavorito}"
                class="favorito-entrada-fav estrella-fav-comentario ${favorito ? 'activa' : ''}"
                title="${accionFavorito}"
                aria-label="${accionFavorito} comentario de ${escapeHtml(referencia)}"
                aria-pressed="${favorito ? 'true' : 'false'}"><i class="fas fa-star"></i></button>
        </div>
    `;
    configurarEntradaPanelFavoritos(entrada, () => abrirFavoritoAnotacion(item.libro, item.capitulo, item.versiculo, 'tradicion', item.idx));

    const botonFavorito = entrada.querySelector('[data-favorito-comentario]');
    botonFavorito?.addEventListener('click', (event) => {
        event.stopPropagation();
        toggleFavoritoComentario(item.libro, item.capitulo, item.versiculo, 'tradicion', item.idx);
    });

    return entrada;
}

function crearBotonFavoritoNota(item) {
    const referencia = formatearReferenciaCompartida(item.libro, item.capitulo, item.versiculo);
    const favorito = esFavoritoComentario(item.libro, item.capitulo, item.versiculo, 'personal', item.idx);
    const accionFavorito = favorito ? 'Quitar de favoritos' : 'Agregar a favoritos';
    const identificadorFavorito = obtenerIdentificadorFavoritoComentario(item.libro, item.capitulo, item.versiculo, 'personal', item.idx);
    const metaNota = obtenerMetaNotaPersonal(item);
    const entrada = document.createElement('div');

    entrada.className = 'favorito-entrada favorito-item';
    entrada.innerHTML = `
        <div class="favorito-entrada-superior">
            <div class="favorito-entrada-contenido">
                <div class="favorito-entrada-cabecera">
                    <i class="fas fa-pen favorito-entrada-icono" aria-hidden="true"></i>
                    <span class="favorito-entrada-ref">${escapeHtml(referencia)}</span>
                </div>
                ${metaNota ? `<p class="favorito-entrada-meta">${escapeHtml(metaNota)}</p>` : ''}
                <p class="favorito-entrada-texto">${escapeHtml(truncarTextoFavorito(item.texto))}</p>
            </div>
            <div class="favorito-entrada-acciones">
                <button
                    type="button"
                    data-favorito-comentario="${identificadorFavorito}"
                    class="favorito-entrada-fav estrella-fav-comentario ${favorito ? 'activa' : ''}"
                    title="${accionFavorito}"
                    aria-label="${accionFavorito} nota de ${escapeHtml(referencia)}"
                    aria-pressed="${favorito ? 'true' : 'false'}"><i class="fas fa-star"></i></button>
                <button
                    type="button"
                    data-editar-nota-favorita="${identificadorFavorito}"
                    class="favorito-entrada-edit"
                    title="Editar nota"
                    aria-label="Editar nota de ${escapeHtml(referencia)}"><i class="fas fa-edit" aria-hidden="true"></i></button>
                <button
                    type="button"
                    data-eliminar-nota-favorita="${identificadorFavorito}"
                    class="favorito-entrada-delete"
                    title="Eliminar nota"
                    aria-label="Eliminar nota de ${escapeHtml(referencia)}"><i class="fas fa-trash-alt" aria-hidden="true"></i></button>
            </div>
        </div>
    `;
    configurarEntradaPanelFavoritos(entrada, () => abrirFavoritoAnotacion(item.libro, item.capitulo, item.versiculo, 'personal', item.idx));

    const botonFavorito = entrada.querySelector('[data-favorito-comentario]');
    botonFavorito?.addEventListener('click', (event) => {
        event.stopPropagation();
        toggleFavoritoComentario(item.libro, item.capitulo, item.versiculo, 'personal', item.idx);
    });

    const botonEditar = entrada.querySelector('[data-editar-nota-favorita]');
    botonEditar?.addEventListener('click', (event) => {
        event.stopPropagation();
        abrirFavoritoAnotacion(item.libro, item.capitulo, item.versiculo, 'personal', item.idx, { editarNota: true });
    });

    const botonEliminar = entrada.querySelector('[data-eliminar-nota-favorita]');
    botonEliminar?.addEventListener('click', (event) => {
        event.stopPropagation();
        eliminarNota(item.libro, item.capitulo, item.versiculo, item.idx);
    });

    return entrada;
}

function crearSeccionPanel(claseBase, estadoStore, clave, titulo, icono, items, crearItem, mensajeVacio) {
    const usaScrollDePanel = claseBase === 'favoritos' || claseBase === 'busqueda';
    const seccion = document.createElement('section');
    seccion.className = `${claseBase}-seccion`;

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = `${claseBase}-seccion-toggle`;

    const contenido = document.createElement('div');
    contenido.className = `${claseBase}-seccion-contenido`;

    // Botón para ir al inicio del scroll de la sección
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.type = 'button';
    scrollTopBtn.className = `${claseBase}-seccion-scrolltop favoritos-scroll-top`;
    scrollTopBtn.title = 'Ir al inicio';
    scrollTopBtn.setAttribute('aria-label', 'Ir al inicio de la sección');
    scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up" aria-hidden="true"></i>';

    const obtenerContenedorScrollSeccion = () => {
        if (!usaScrollDePanel) return contenido;
        const selectorPanel = claseBase === 'favoritos' ? '.panel-guardados-body' : '.panel-busqueda-body';
        return seccion.closest(selectorPanel) || contenido;
    };

    const actualizarBotonScrollTop = () => {
        if (contenido.hidden) {
            scrollTopBtn.classList.remove('visible');
            return;
        }

        const contenedorScroll = obtenerContenedorScrollSeccion();
        if (contenedorScroll === contenido) {
            scrollTopBtn.classList.toggle('visible', contenido.scrollTop > 40);
            return;
        }

        const contenedorRect = contenedorScroll.getBoundingClientRect();
        const toggleRect = toggle.getBoundingClientRect();
        scrollTopBtn.classList.toggle('visible', toggleRect.top < contenedorRect.top - 24);
    };

    // Función que sincroniza estado (expandida/collapsada) y visibilidad del botón
    const sincronizar = () => {
        const expandida = estadoStore[clave] !== false;
        toggle.setAttribute('aria-expanded', expandida ? 'true' : 'false');
        contenido.hidden = !expandida;
        seccion.classList.toggle('seccion-expandida', expandida);
        actualizarBotonScrollTop();
    };

    toggle.innerHTML = `
        <span class="${claseBase}-seccion-etiqueta">
            <span class="${claseBase}-seccion-icono" aria-hidden="true"><i class="fas ${icono}"></i></span>
            <span>${titulo}</span>
        </span>
        <span class="${claseBase}-seccion-meta">
            <span class="${claseBase}-seccion-count">${items.length}</span>
            <i class="fas fa-chevron-down ${claseBase}-seccion-chevron" aria-hidden="true"></i>
        </span>
    `;
    toggle.onclick = () => {
        const seVaAExpandir = !(estadoStore[clave] !== false);

        estadoStore[clave] = seVaAExpandir;
        sincronizar();
        requestAnimationFrame(actualizarBotonScrollTop);
    };

    if (items.length === 0) {
        contenido.innerHTML = `<div class="${claseBase}-seccion-vacio">${mensajeVacio}</div>`;
    } else {
        const lista = document.createElement('div');
        lista.className = `${claseBase}-seccion-lista`;
        items.forEach(item => lista.appendChild(crearItem(item)));
        contenido.appendChild(lista);
    }

    const onScroll = () => actualizarBotonScrollTop();

    contenido.addEventListener('scroll', onScroll, { passive: true });
    requestAnimationFrame(() => {
        const contenedorScroll = obtenerContenedorScrollSeccion();
        if (contenedorScroll !== contenido) {
            contenedorScroll.addEventListener('scroll', onScroll, { passive: true });
        }
        actualizarBotonScrollTop();
    });

    // Acción del botón: ir al inicio del contenedor de la sección
    scrollTopBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const contenedorScroll = obtenerContenedorScrollSeccion();
        if (contenedorScroll === contenido) {
            contenido.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            contenedorScroll.scrollTo({ top: Math.max(0, seccion.offsetTop - 8), behavior: 'smooth' });
        }
    });

    sincronizar();
    seccion.appendChild(toggle);
    seccion.appendChild(contenido);
    seccion.appendChild(scrollTopBtn);
    return seccion;
}

function crearSeccionFavoritos(clave, titulo, icono, items, crearItem, mensajeVacio) {
    return crearSeccionPanel('favoritos', estadoSeccionesFavoritos, clave, titulo, icono, items, crearItem, mensajeVacio);
}

function crearSeccionBusqueda(clave, titulo, icono, items, crearItem, mensajeVacio) {
    return crearSeccionPanel('busqueda', estadoSeccionesBusqueda, clave, titulo, icono, items, crearItem, mensajeVacio);
}

function agregarSeccionPanelSiTieneItems(contenedor, crearSeccion, items) {
    if (!contenedor || !Array.isArray(items) || items.length === 0) return false;
    contenedor.appendChild(crearSeccion());
    return true;
}

function actualizarTabsPanelGuardados() {
    const tabFavoritos = document.getElementById('tab-guardados-favoritos');
    const tabPasajes = document.getElementById('tab-guardados-pasajes');
    const tabColecciones = document.getElementById('tab-guardados-colecciones');
    const contenidoFavoritos = document.getElementById('contenido-favoritos-guardados');
    const contenidoPasajes = document.getElementById('contenido-pasajes-guardados');
    const contenidoColecciones = document.getElementById('contenido-colecciones-guardados');
    const enFavoritos = panelGuardadosTabActiva === 'favoritos';
    const enPasajes = panelGuardadosTabActiva === 'pasajes';
    const enColecciones = panelGuardadosTabActiva === 'colecciones';
    const actualizarTab = (tab, activa) => {
        if (!tab) return;
        tab.classList.toggle('activa', activa);
        tab.setAttribute('aria-selected', activa ? 'true' : 'false');
        tab.tabIndex = activa ? 0 : -1;
    };
    const actualizarPanel = (panel, visible) => {
        if (!panel) return;
        panel.classList.toggle('hidden', !visible);
        panel.hidden = !visible;
    };

    actualizarTab(tabFavoritos, enFavoritos);
    actualizarTab(tabPasajes, enPasajes);
    actualizarTab(tabColecciones, enColecciones);

    actualizarPanel(contenidoFavoritos, enFavoritos);
    actualizarPanel(contenidoPasajes, enPasajes);
    actualizarPanel(contenidoColecciones, enColecciones);
    actualizarEstadoControlesFavoritos();
}

function contarFavoritosClasificados(grupos) {
    return (grupos?.versiculos?.length || 0)
        + (grupos?.comentarios?.length || 0)
        + (grupos?.notas?.length || 0);
}

function filtrarFavoritosClasificados(grupos, filtro = filtroLibroFavoritosActual) {
    const valorFiltro = normalizarFiltroLibroBusqueda(filtro);
    if (valorFiltro === FILTRO_BUSQUEDA_TODOS) return grupos;

    return {
        versiculos: aplicarFiltroLibroBusqueda(grupos.versiculos, valorFiltro),
        comentarios: aplicarFiltroLibroBusqueda(grupos.comentarios, valorFiltro),
        notas: aplicarFiltroLibroBusqueda(grupos.notas, valorFiltro)
    };
}

function obtenerMensajeVacioSeccionFavoritos(tipo, filtro = filtroLibroFavoritosActual) {
    const valorFiltro = normalizarFiltroLibroBusqueda(filtro);
    const etiquetaFiltro = obtenerEtiquetaFiltroLibroBusqueda(valorFiltro);
    const ubicacion = valorFiltro === FILTRO_BUSQUEDA_TODOS
        ? ''
        : ` en ${escapeHtml(etiquetaFiltro)}`;

    if (tipo === 'versiculos') return `Todavía no guardaste versículos${ubicacion} en favoritos.`;
    if (tipo === 'comentarios') return `Todavía no guardaste comentarios${ubicacion} en favoritos.`;
    return `Todavía no guardaste notas${ubicacion} en favoritos.`;
}

function renderizarEstadoFavoritosVacio(totalGlobal, filtro = filtroLibroFavoritosActual) {
    const valorFiltro = normalizarFiltroLibroBusqueda(filtro);
    const etiquetaFiltro = obtenerEtiquetaFiltroLibroBusqueda(valorFiltro);

    if (totalGlobal === 0) {
        return '<div class="favoritos-vacio-global text-gray-400 italic text-center py-8">No tienes favoritos aún.<br>Puedes marcar versículos, comentarios y notas como favoritos.</div>';
    }

    return `
        <div class="favoritos-vacio-global text-gray-400 italic text-center py-8">
            No hay favoritos guardados en ${escapeHtml(etiquetaFiltro)}.<br>
            Cambiá el filtro para ver favoritos de otros libros.
        </div>
    `;
}

function actualizarEstadoControlesFavoritos() {
    const selector = document.getElementById('favoritos-filtro-libro');
    const botonLimpiar = document.getElementById('btn-limpiar-filtro-favoritos');

    filtroLibroFavoritosActual = normalizarFiltroLibroBusqueda(selector?.value || filtroLibroFavoritosActual);
    sincronizarSelectorFiltroLibroFavoritos();

    if (botonLimpiar) {
        botonLimpiar.hidden = filtroLibroFavoritosActual === FILTRO_BUSQUEDA_TODOS;
    }
}

function limpiarFiltroFavoritos() {
    filtroLibroFavoritosActual = FILTRO_BUSQUEDA_TODOS;
    sincronizarSelectorFiltroLibroFavoritos();
    actualizarEstadoControlesFavoritos();
    renderizarPanelFavoritosGuardados();
}

async function prepararBibliaParaFavoritosGuardados(listaDiv) {
    if (datosBibliaCargados || !hayFavoritosDeVersiculos()) return;

    if (listaDiv) {
        listaDiv.innerHTML = `
            <div class="favoritos-vacio-global text-gray-400 italic text-center py-8">
                <i class="fas fa-spinner fa-spin mr-2" aria-hidden="true"></i>
                Cargando tus versículos favoritos...
            </div>
        `;
    }

    await asegurarBibliaCargada({
        mostrar: false,
        mensaje: 'Cargando tus versículos favoritos...'
    });
}

async function renderizarPanelFavoritosGuardados() {
    const listaDiv = document.getElementById('lista-favoritos');
    if (!listaDiv) return;

    filtroLibroFavoritosActual = normalizarFiltroLibroBusqueda(
        document.getElementById('favoritos-filtro-libro')?.value || filtroLibroFavoritosActual
    );
    sincronizarSelectorFiltroLibroFavoritos();
    await prepararBibliaParaFavoritosGuardados(listaDiv);

    if (panelGuardadosTabActiva !== 'favoritos') return;

    const favoritosClasificados = obtenerFavoritosClasificados();
    const totalFavoritos = contarFavoritosClasificados(favoritosClasificados);
    const favoritosVisibles = filtrarFavoritosClasificados(favoritosClasificados, filtroLibroFavoritosActual);
    const totalFavoritosVisibles = contarFavoritosClasificados(favoritosVisibles);

    listaDiv.innerHTML = "";
    actualizarEstadoControlesFavoritos();

    if (totalFavoritos === 0) {
        listaDiv.innerHTML = renderizarEstadoFavoritosVacio(totalFavoritos, filtroLibroFavoritosActual);
        abrirPanelLateral('panel-favoritos');
        return;
    }

    if (totalFavoritosVisibles === 0) {
        listaDiv.innerHTML = renderizarEstadoFavoritosVacio(totalFavoritos, filtroLibroFavoritosActual);
        abrirPanelLateral('panel-favoritos');
        return;
    }

    agregarSeccionPanelSiTieneItems(
        listaDiv,
        () => crearSeccionFavoritos(
            'versiculos',
            'Versículos',
            'fa-bible',
            favoritosVisibles.versiculos,
            crearBotonFavoritoVersiculo,
            obtenerMensajeVacioSeccionFavoritos('versiculos', filtroLibroFavoritosActual)
        ),
        favoritosVisibles.versiculos
    );

    agregarSeccionPanelSiTieneItems(
        listaDiv,
        () => crearSeccionFavoritos(
            'comentarios',
            'Comentarios',
            'fa-comment-dots',
            favoritosVisibles.comentarios,
            crearBotonFavoritoComentario,
            obtenerMensajeVacioSeccionFavoritos('comentarios', filtroLibroFavoritosActual)
        ),
        favoritosVisibles.comentarios
    );

    agregarSeccionPanelSiTieneItems(
        listaDiv,
        () => crearSeccionFavoritos(
            'notas',
            'Notas',
            'fa-pen',
            favoritosVisibles.notas,
            crearBotonFavoritoNota,
            obtenerMensajeVacioSeccionFavoritos('notas', filtroLibroFavoritosActual)
        ),
        favoritosVisibles.notas
    );
}

function obtenerVistaPreviaColeccion(coleccion, limite = 3) {
    return obtenerVersiculosColeccionOrdenados(coleccion)
        .slice(0, limite)
        .map(item => formatearReferenciaCompartida(item.libro, item.capitulo, item.versiculo));
}

function crearBotonAccionColeccion(icono, titulo, detalle, onClick, claseExtra = '') {
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = `coleccion-detalle-toolbar-btn ${claseExtra}`.trim();
    boton.innerHTML = `
        <span class="coleccion-detalle-toolbar-btn-icono" aria-hidden="true">
            <i class="fas ${icono}"></i>
        </span>
        <span class="coleccion-detalle-toolbar-btn-copy">
            <span class="coleccion-detalle-toolbar-btn-titulo">${escapeHtml(titulo)}</span>
            <span class="coleccion-detalle-toolbar-btn-meta">${escapeHtml(detalle)}</span>
        </span>
    `;
    boton.addEventListener('click', onClick);
    return boton;
}

function crearTarjetaColeccion(coleccion) {
    const tarjeta = document.createElement('button');
    tarjeta.type = 'button';
    const esFavoritos = esColeccionFavoritosVirtual(coleccion);
    tarjeta.className = `coleccion-card ${esFavoritos ? 'coleccion-card-favoritos' : ''}`.trim();

    const vistaPrevia = obtenerVistaPreviaColeccion(coleccion);
    const meta = esFavoritos
        ? 'Se actualiza con tus estrellas'
        : `Actualizada ${formatearFechaColeccion(coleccion.updatedAt || coleccion.createdAt) || 'recién'}`;
    const chipVacio = esFavoritos ? 'Sin versículos favoritos' : 'Colección vacía';
    const iconoVacio = esFavoritos ? 'fa-star' : 'fa-feather-alt';
    tarjeta.innerHTML = `
        <div class="coleccion-card-superior">
            <div class="coleccion-card-titulo-wrap">
                <p class="coleccion-card-titulo">${escapeHtml(coleccion.nombre)}</p>
                <p class="coleccion-card-meta">${escapeHtml(meta)}</p>
            </div>
            <span class="coleccion-card-cantidad">${coleccion.versiculos.length}</span>
        </div>
        <div class="coleccion-card-preview">
            ${vistaPrevia.length > 0
            ? vistaPrevia.map(item => `<span class="coleccion-card-chip"><i class="fas ${esFavoritos ? 'fa-star' : 'fa-book-open'}" aria-hidden="true"></i>${escapeHtml(item)}</span>`).join('')
            : `<span class="coleccion-card-chip"><i class="fas ${iconoVacio}" aria-hidden="true"></i>${escapeHtml(chipVacio)}</span>`}
        </div>
    `;

    tarjeta.addEventListener('click', () => mostrarPanelColecciones(coleccion.id));
    return tarjeta;
}

function renderizarDetalleColeccion(coleccion, contenedor) {
    const accionPdfEsCompartir = usarCompartirNativoParaPdf();
    const esFavoritos = esColeccionFavoritosVirtual(coleccion);
    const toolbar = document.createElement('div');
    toolbar.className = 'coleccion-detalle-toolbar';

    const botonVolver = document.createElement('button');
    botonVolver.type = 'button';
    botonVolver.className = 'coleccion-detalle-back';
    botonVolver.innerHTML = '<i class="fas fa-arrow-left" aria-hidden="true"></i><span>Colecciones</span>';
    botonVolver.addEventListener('click', () => mostrarPanelColecciones());
    toolbar.appendChild(botonVolver);
    contenedor.appendChild(toolbar);

    const hero = document.createElement('section');
    hero.className = `coleccion-detalle-hero ${esFavoritos ? 'coleccion-detalle-favoritos' : ''}`.trim();
    const usaOrdenManual = coleccionUsaOrdenManual(coleccion);
    const metaDetalle = esFavoritos
        ? `${coleccion.versiculos.length} versículo${coleccion.versiculos.length === 1 ? '' : 's'} favorito${coleccion.versiculos.length === 1 ? '' : 's'}`
        : `${coleccion.versiculos.length} versículo${coleccion.versiculos.length === 1 ? '' : 's'} guardado${coleccion.versiculos.length === 1 ? '' : 's'} · Actualizada ${escapeHtml(formatearFechaColeccion(coleccion.updatedAt || coleccion.createdAt) || 'recién')}`;
    hero.innerHTML = `
        <p class="coleccion-detalle-eyebrow">${esFavoritos ? 'Colección automática' : 'Colección de versículos'}</p>
        <h3 class="coleccion-detalle-titulo">${escapeHtml(coleccion.nombre)}</h3>
        <p class="coleccion-detalle-meta">${metaDetalle}</p>
        <div class="coleccion-detalle-orden">
            <span class="coleccion-detalle-orden-badge">${esFavoritos ? 'Nace de tus favoritos' : (usaOrdenManual ? 'Orden manual' : 'Orden bíblico automático')}</span>
            <p class="coleccion-detalle-orden-texto">${esFavoritos
            ? 'Cada versículo que marques con estrella aparece acá automáticamente, sin duplicarse en una colección aparte.'
            : (usaOrdenManual
                ? 'Las flechas están marcando la secuencia. Si querés, podés volver al orden bíblico desde la barra superior.'
                : 'Los versículos se acomodan solos según su aparición en la Biblia. Si querés afinar el recorrido, usá las flechas.')}</p>
        </div>
    `;
    contenedor.appendChild(hero);

    const accionesPanel = document.createElement('section');
    accionesPanel.className = 'coleccion-detalle-acciones-panel';
    accionesPanel.innerHTML = `
        <p class="coleccion-detalle-acciones-eyebrow">Herramientas</p>
        <p class="coleccion-detalle-acciones-texto">Organizá, compartí o exportá esta colección desde un solo lugar.</p>
    `;

    const acciones = document.createElement('div');
    acciones.className = 'coleccion-detalle-toolbar-botones';

    if (!esFavoritos) {
        acciones.appendChild(
            crearBotonAccionColeccion(
                'fa-pen',
                'Renombrar',
                'Cambiá el nombre de la colección.',
                () => renombrarColeccionDesdePanel(coleccion.id)
            )
        );
    }

    acciones.appendChild(
        crearBotonAccionColeccion(
            'fa-copy',
            'Duplicar',
            esFavoritos
                ? 'Creá una colección editable desde tus favoritos.'
                : 'Copiá todos sus versículos en una colección nueva.',
            () => duplicarColeccionDesdePanel(coleccion.id)
        )
    );

    acciones.appendChild(
        crearBotonAccionColeccion(
            'fa-align-left',
            'Copiar texto',
            esFavoritos ? 'Copiá tus favoritos en formato simple.' : 'Copiá la colección en formato simple.',
            () => copiarColeccionComoTexto(coleccion.id)
        )
    );

    acciones.appendChild(
        crearBotonAccionColeccion(
            'fa-share-alt',
            'Compartir',
            esFavoritos ? 'Compartí tus versículos favoritos.' : 'Elegí entre QR o enlace importable.',
            () => abrirModalCompartirColeccion(coleccion.id)
        )
    );

    acciones.appendChild(
        crearBotonAccionColeccion(
            'fa-file-pdf',
            accionPdfEsCompartir ? 'Compartir PDF' : 'Descargar PDF',
            accionPdfEsCompartir
                ? (esFavoritos ? 'Compartí un PDF real de tus favoritos.' : 'Compartí un PDF real de esta colección.')
                : (esFavoritos ? 'Descargá un PDF real de tus favoritos.' : 'Descargá un PDF real de esta colección.'),
            () => exportarColeccionComoPDF(coleccion.id)
        )
    );

    if (!esFavoritos && usaOrdenManual) {
        acciones.appendChild(
            crearBotonAccionColeccion(
                'fa-list-ol',
                'Orden bíblico',
                'Volvé al orden automático de la Biblia.',
                () => {
                    const resultado = restablecerOrdenBiblicoColeccion(coleccion.id);
                    lanzarToast(resultado.mensaje);
                    refrescarPanelGuardadosSiVisible();
                }
            )
        );
    }

    accionesPanel.appendChild(acciones);

    if (!esFavoritos) {
        const accionesPeligro = document.createElement('div');
        accionesPeligro.className = 'coleccion-detalle-toolbar-peligro';
        accionesPeligro.appendChild(
            crearBotonAccionColeccion(
                'fa-trash',
                'Eliminar colección',
                'Borrá esta colección completa del dispositivo.',
                () => eliminarColeccionDesdePanel(coleccion.id),
                'coleccion-detalle-toolbar-btn-peligro'
            )
        );
        accionesPanel.appendChild(accionesPeligro);
    }

    contenedor.appendChild(accionesPanel);

    if (coleccion.versiculos.length === 0) {
        const vacio = document.createElement('div');
        vacio.className = 'coleccion-detalle-vacio py-10';
        vacio.innerHTML = esFavoritos
            ? 'Todavía no marcaste versículos como favoritos.<br>Usá la estrella en la lectura para que aparezcan acá.'
            : 'Todavía no hay versículos en esta colección.<br>Podés sumarlos desde el botón <strong>+</strong> en la lectura.';
        contenedor.appendChild(vacio);
        return;
    }

    const lista = document.createElement('div');
    lista.className = 'coleccion-detalle-lista mt-3';

    const versiculosOrdenados = obtenerVersiculosColeccionOrdenados(coleccion);

    versiculosOrdenados.forEach((item, index) => {
        const entrada = document.createElement('article');
        entrada.className = 'coleccion-entrada';

        const botonPrincipal = document.createElement('button');
        botonPrincipal.type = 'button';
        botonPrincipal.className = 'coleccion-entrada-principal';
        botonPrincipal.innerHTML = `
            <p class="coleccion-entrada-ref">${escapeHtml(formatearReferenciaCompartida(item.libro, item.capitulo, item.versiculo))}</p>
            <p class="coleccion-entrada-texto">${escapeHtml(item.texto || '')}</p>
            <p class="coleccion-entrada-meta">${escapeHtml(esFavoritos ? 'Favorito' : (formatearFechaColeccion(item.agregadoEn) || ''))}</p>
        `;
        botonPrincipal.addEventListener('click', () => {
            cerrarPanel('panel-favoritos');
            irAVersiculo(item.libro, item.capitulo, item.versiculo);
        });

        const accionesEntrada = document.createElement('div');
        accionesEntrada.className = 'coleccion-entrada-acciones';

        if (!esFavoritos) {
            const botonSubir = document.createElement('button');
            botonSubir.type = 'button';
            botonSubir.className = 'coleccion-entrada-mover';
            botonSubir.innerHTML = '<i class="fas fa-chevron-up" aria-hidden="true"></i>';
            botonSubir.disabled = index === 0;
            botonSubir.title = 'Mover hacia arriba';
            botonSubir.setAttribute('aria-label', `Mover ${formatearReferenciaCompartida(item.libro, item.capitulo, item.versiculo)} hacia arriba`);
            botonSubir.addEventListener('click', () => {
                const resultado = moverVersiculoEnColeccion(coleccion.id, item.libro, item.capitulo, item.versiculo, 'arriba');
                if (resultado.ok) {
                    refrescarPanelGuardadosSiVisible();
                }
            });

            const botonBajar = document.createElement('button');
            botonBajar.type = 'button';
            botonBajar.className = 'coleccion-entrada-mover';
            botonBajar.innerHTML = '<i class="fas fa-chevron-down" aria-hidden="true"></i>';
            botonBajar.disabled = index === versiculosOrdenados.length - 1;
            botonBajar.title = 'Mover hacia abajo';
            botonBajar.setAttribute('aria-label', `Mover ${formatearReferenciaCompartida(item.libro, item.capitulo, item.versiculo)} hacia abajo`);
            botonBajar.addEventListener('click', () => {
                const resultado = moverVersiculoEnColeccion(coleccion.id, item.libro, item.capitulo, item.versiculo, 'abajo');
                if (resultado.ok) {
                    refrescarPanelGuardadosSiVisible();
                }
            });

            accionesEntrada.appendChild(botonSubir);
            accionesEntrada.appendChild(botonBajar);
        }

        const botonQuitar = document.createElement('button');
        botonQuitar.type = 'button';
        botonQuitar.className = 'coleccion-entrada-remove';
        botonQuitar.innerHTML = `<i class="fas ${esFavoritos ? 'fa-star' : 'fa-times'}" aria-hidden="true"></i>`;
        botonQuitar.setAttribute('aria-label', `Quitar ${formatearReferenciaCompartida(item.libro, item.capitulo, item.versiculo)} de ${coleccion.nombre}`);
        botonQuitar.addEventListener('click', () => {
            if (quitarVersiculoDeColeccion(coleccion.id, item.libro, item.capitulo, item.versiculo)) {
                lanzarToast(esFavoritos ? 'Versículo quitado de favoritos' : `Quitado de "${coleccion.nombre}"`);
                refrescarPanelGuardadosSiVisible();
            }
        });

        entrada.appendChild(botonPrincipal);
        accionesEntrada.appendChild(botonQuitar);
        entrada.appendChild(accionesEntrada);
        lista.appendChild(entrada);
    });

    contenedor.appendChild(lista);
}

function renderizarPanelColeccionesGuardados() {
    const listaDiv = document.getElementById('lista-colecciones');
    if (!listaDiv) return;

    listaDiv.innerHTML = '';

    if (coleccionAbiertaPanelId) {
        const coleccion = obtenerColeccionVersiculosPorId(coleccionAbiertaPanelId);
        if (!coleccion) {
            coleccionAbiertaPanelId = null;
            renderizarPanelColeccionesGuardados();
            return;
        }

        renderizarDetalleColeccion(coleccion, listaDiv);
        return;
    }

    const hero = document.createElement('section');
    hero.className = 'panel-colecciones-hero';
    hero.innerHTML = `
        <div class="panel-colecciones-hero-copy">
            <p class="panel-colecciones-hero-eyebrow">Por tema, curso o retiro</p>
            <h3 class="panel-colecciones-hero-titulo">Armá tus colecciones</h3>
            <p class="panel-colecciones-hero-texto">Guardá versículos por tema. Tus favoritos también aparecen acá como una colección automática.</p>
        </div>
    `;

    const botonNueva = document.createElement('button');
    botonNueva.type = 'button';
    botonNueva.className = 'panel-colecciones-cta';
    botonNueva.innerHTML = '<i class="fas fa-plus" aria-hidden="true"></i><span>Nueva</span>';
    botonNueva.addEventListener('click', abrirModalNuevaColeccion);

    const botonCompartirBiblioteca = document.createElement('button');
    botonCompartirBiblioteca.type = 'button';
    botonCompartirBiblioteca.className = 'panel-colecciones-cta';
    botonCompartirBiblioteca.innerHTML = '<i class="fas fa-share-alt" aria-hidden="true"></i><span>Compartir</span>';
    botonCompartirBiblioteca.addEventListener('click', abrirModalCompartirBibliotecaColecciones);

    const accionesHero = document.createElement('div');
    accionesHero.className = 'panel-colecciones-hero-actions';
    accionesHero.appendChild(botonNueva);
    accionesHero.appendChild(botonCompartirBiblioteca);
    hero.appendChild(accionesHero);
    listaDiv.appendChild(hero);

    const colecciones = obtenerColeccionesPanelGuardados();

    if (colecciones.length === 0) {
        const vacio = document.createElement('div');
        vacio.className = 'colecciones-vacio-global py-10';
        vacio.innerHTML = 'Todavía no creaste colecciones.<br>Usá el botón <strong>+</strong> en un versículo para empezar.';
        listaDiv.appendChild(vacio);
        return;
    }

    colecciones.forEach(coleccion => listaDiv.appendChild(crearTarjetaColeccion(coleccion)));
}

function crearTarjetaPasajeGuardado(pasaje) {
    const tarjeta = document.createElement('article');
    const referencia = formatearReferenciaPasajeGuardado(pasaje);
    const titulo = pasaje.titulo || referencia;
    const versiculos = obtenerVersiculosPasajeGuardado(pasaje);
    const preview = versiculos
        .slice(0, 2)
        .map(item => `${item.versiculo}. ${item.texto}`)
        .join(' ');
    const cantidad = versiculos.length || Math.max(1, pasaje.hasta - pasaje.desde + 1);
    const tituloAtributo = escapeHtml(titulo).replace(/"/g, '&quot;');

    tarjeta.className = 'pasaje-card';
    tarjeta.innerHTML = `
        <button type="button" class="pasaje-card-principal">
            <span class="pasaje-card-eyebrow">${esPasajeCapituloCompleto(pasaje) ? 'Capítulo guardado' : 'Pasaje guardado'}</span>
            <span class="pasaje-card-titulo">${escapeHtml(titulo)}</span>
            <span class="pasaje-card-ref">${escapeHtml(referencia)}</span>
            <span class="pasaje-card-preview">${escapeHtml(preview || 'Texto disponible al abrir la lectura.')}</span>
            <span class="pasaje-card-meta">${cantidad} versículo${cantidad === 1 ? '' : 's'} · Guardado ${escapeHtml(formatearFechaColeccion(pasaje.createdAt) || 'recién')}</span>
        </button>
        <div class="pasaje-card-acciones">
            <button type="button" class="pasaje-card-accion" data-abrir-pasaje="${pasaje.id}" title="Abrir pasaje" aria-label="Abrir ${tituloAtributo}">
                <i class="fas fa-book-open" aria-hidden="true"></i>
            </button>
            <button type="button" class="pasaje-card-accion" data-renombrar-pasaje="${pasaje.id}" title="Nombrar pasaje" aria-label="Nombrar ${tituloAtributo}">
                <i class="fas fa-pen" aria-hidden="true"></i>
            </button>
            <button type="button" class="pasaje-card-accion" data-copiar-pasaje="${pasaje.id}" title="Copiar texto" aria-label="Copiar ${tituloAtributo}">
                <i class="fas fa-align-left" aria-hidden="true"></i>
            </button>
            <button type="button" class="pasaje-card-accion pasaje-card-accion-peligro" data-eliminar-pasaje="${pasaje.id}" title="Eliminar pasaje" aria-label="Eliminar ${tituloAtributo}">
                <i class="fas fa-trash-alt" aria-hidden="true"></i>
            </button>
        </div>
    `;

    tarjeta.querySelector('.pasaje-card-principal')?.addEventListener('click', () => abrirPasajeGuardado(pasaje.id));
    tarjeta.querySelector('[data-abrir-pasaje]')?.addEventListener('click', () => abrirPasajeGuardado(pasaje.id));
    tarjeta.querySelector('[data-renombrar-pasaje]')?.addEventListener('click', () => renombrarPasajeGuardado(pasaje.id));
    tarjeta.querySelector('[data-copiar-pasaje]')?.addEventListener('click', () => copiarPasajeGuardadoComoTexto(pasaje.id));
    tarjeta.querySelector('[data-eliminar-pasaje]')?.addEventListener('click', () => eliminarPasajeGuardado(pasaje.id));

    return tarjeta;
}

function renderizarPanelPasajesGuardados() {
    const listaDiv = document.getElementById('lista-pasajes');
    if (!listaDiv) return;

    listaDiv.innerHTML = '';

    const hero = document.createElement('section');
    hero.className = 'panel-pasajes-hero';
    hero.innerHTML = `
        <div class="panel-pasajes-hero-copy">
            <p class="panel-pasajes-hero-eyebrow">Capítulos y rangos</p>
            <h3 class="panel-pasajes-hero-titulo">Pasajes guardados</h3>
            <p class="panel-pasajes-hero-texto">Guardá capítulos completos o rangos de versículos para volver a ellos sin reconstruir la búsqueda.</p>
        </div>
    `;
    listaDiv.appendChild(hero);

    const pasajes = ordenarPasajesGuardados();
    if (pasajes.length === 0) {
        const vacio = document.createElement('div');
        vacio.className = 'pasajes-vacio-global py-10';
        vacio.innerHTML = 'Todavía no guardaste pasajes.<br>Usá <strong>Guardar capítulo</strong> o <strong>Guardar pasaje</strong> en la lectura.';
        listaDiv.appendChild(vacio);
        return;
    }

    pasajes.forEach(pasaje => listaDiv.appendChild(crearTarjetaPasajeGuardado(pasaje)));
}

function abrirPanelGuardados() {
    switch (panelGuardadosTabActiva) {
        case 'colecciones':
            renderizarPanelColeccionesGuardados();
            break;
        case 'pasajes':
            renderizarPanelPasajesGuardados();
            break;
        default:
            renderizarPanelFavoritosGuardados();
            break;
    }

    actualizarTabsPanelGuardados();
    abrirPanelLateral('panel-favoritos');
}

function mostrarPanelFavoritos() {
    panelGuardadosTabActiva = 'favoritos';
    actualizarTabsPanelGuardados();
    renderizarPanelFavoritosGuardados();
    abrirPanelLateral('panel-favoritos');
}

function mostrarPanelColecciones(coleccionId = null) {
    panelGuardadosTabActiva = 'colecciones';
    coleccionAbiertaPanelId = coleccionId;
    actualizarTabsPanelGuardados();
    renderizarPanelColeccionesGuardados();
    abrirPanelLateral('panel-favoritos');
}

function mostrarPanelPasajes() {
    panelGuardadosTabActiva = 'pasajes';
    actualizarTabsPanelGuardados();
    renderizarPanelPasajesGuardados();
    abrirPanelLateral('panel-favoritos');
}

function obtenerScrollPanelGuardados() {
    return document.querySelector('#panel-favoritos .panel-guardados-body');
}

function capturarScrollPanelGuardados() {
    const contenedor = obtenerScrollPanelGuardados();
    if (!contenedor) return null;
    return {
        top: contenedor.scrollTop,
        left: contenedor.scrollLeft
    };
}

function restaurarScrollPanelGuardados(estadoScroll) {
    if (!estadoScroll) return;

    requestAnimationFrame(() => {
        const contenedor = obtenerScrollPanelGuardados();
        if (!contenedor) return;

        const maxTop = Math.max(0, contenedor.scrollHeight - contenedor.clientHeight);
        const maxLeft = Math.max(0, contenedor.scrollWidth - contenedor.clientWidth);
        contenedor.scrollTo({
            top: Math.min(estadoScroll.top, maxTop),
            left: Math.min(estadoScroll.left, maxLeft),
            behavior: 'auto'
        });
    });
}

function refrescarPanelGuardadosSiVisible() {
    const panel = document.getElementById('panel-favoritos');
    if (!panel || panel.classList.contains('translate-x-full')) return;

    const estadoScroll = capturarScrollPanelGuardados();

    switch (panelGuardadosTabActiva) {
        case 'colecciones':
            renderizarPanelColeccionesGuardados();
            break;
        case 'pasajes':
            renderizarPanelPasajesGuardados();
            break;
        default:
            renderizarPanelFavoritosGuardados();
            break;
    }

    actualizarTabsPanelGuardados();
    restaurarScrollPanelGuardados(estadoScroll);
}

function obtenerColeccionesParaModal() {
    const favoritosVirtual = obtenerColeccionFavoritosVirtual();
    const colecciones = obtenerColeccionesVersiculosOrdenadas();
    if (!ultimaColeccionVersiculosId) return [favoritosVirtual, ...colecciones];

    return [
        favoritosVirtual,
        ...colecciones.sort((a, b) => {
        if (a.id === ultimaColeccionVersiculosId) return -1;
        if (b.id === ultimaColeccionVersiculosId) return 1;
        return 0;
        })
    ];
}

function renderizarModalColecciones() {
    const modal = document.getElementById('modal-colecciones');
    const etiqueta = document.getElementById('coleccion-modal-etiqueta');
    const titulo = document.getElementById('coleccion-modal-titulo');
    const subtitulo = document.getElementById('coleccion-modal-subtitulo');
    const bloqueContexto = document.getElementById('coleccion-modal-contexto');
    const referencia = document.getElementById('coleccion-modal-referencia');
    const texto = document.getElementById('coleccion-modal-texto');
    const bloqueOpciones = document.getElementById('bloque-opciones-colecciones-modal');
    const estado = document.getElementById('estado-colecciones-modal');
    const lista = document.getElementById('lista-colecciones-modal');
    const input = document.getElementById('input-nueva-coleccion');
    const botonCrear = document.getElementById('btn-crear-coleccion-modal');
    if (!modal || !titulo || !subtitulo || !bloqueContexto || !referencia || !texto || !bloqueOpciones || !estado || !lista || !input || !botonCrear) return;

    const esAgregar = contextoModalColecciones?.modo === 'agregar';

    etiqueta.textContent = esAgregar ? 'Colecciones' : 'Nueva colección';
    titulo.textContent = esAgregar ? 'Agregar a colección' : 'Crear colección';
    subtitulo.textContent = esAgregar
        ? 'Elegí una colección existente o creá una nueva para este tema.'
        : 'Creá una colección temática para agrupar versículos.';
    botonCrear.textContent = esAgregar ? 'Crear y agregar' : 'Crear colección';
    input.value = '';
    lista.innerHTML = '';
    estado.classList.add('hidden');
    estado.textContent = '';
    bloqueContexto.classList.toggle('hidden', !esAgregar);
    bloqueOpciones.classList.toggle('hidden', !esAgregar);

    if (esAgregar && contextoModalColecciones?.versiculo) {
        const item = contextoModalColecciones.versiculo;
        referencia.textContent = formatearReferenciaCompartida(item.libro, item.capitulo, item.versiculo);
        texto.textContent = item.texto || '';

        const colecciones = obtenerColeccionesParaModal();
        if (colecciones.length === 0) {
            estado.classList.remove('hidden');
            estado.textContent = 'Todavía no tenés colecciones. Creá una y la usamos enseguida.';
        } else {
            colecciones.forEach(coleccion => {
                const yaExiste = coleccionTieneVersiculo(coleccion, item.libro, item.capitulo, item.versiculo);
                const opcion = document.createElement('button');
                opcion.type = 'button';
                opcion.className = 'coleccion-modal-opcion';
                opcion.disabled = yaExiste;
                opcion.innerHTML = `
                    <span class="coleccion-modal-opcion-principal">
                        <span class="coleccion-modal-opcion-titulo">${escapeHtml(coleccion.nombre)}</span>
                        <span class="coleccion-modal-opcion-meta">${coleccion.versiculos.length} versículo${coleccion.versiculos.length === 1 ? '' : 's'}</span>
                    </span>
                    <span class="coleccion-modal-opcion-estado">${yaExiste ? 'Ya está' : (coleccion.id === ultimaColeccionVersiculosId ? 'Última' : 'Agregar')}</span>
                `;
                opcion.addEventListener('click', () => agregarVersiculoPendienteAColeccion(coleccion.id));
                lista.appendChild(opcion);
            });
        }
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.classList.add('modal-colecciones-abierta');
    requestAnimationFrame(() => input.focus());
}

function abrirModalAgregarVersiculoAColeccion(libro, capitulo, versiculo, texto) {
    contextoModalColecciones = {
        modo: 'agregar',
        versiculo: {
            libro,
            capitulo,
            versiculo,
            texto: String(texto || '').trim()
        }
    };
    renderizarModalColecciones();
}

function abrirModalNuevaColeccion() {
    contextoModalColecciones = { modo: 'crear' };
    renderizarModalColecciones();
}

function cerrarModalColecciones() {
    const modal = document.getElementById('modal-colecciones');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.classList.remove('modal-colecciones-abierta');
    contextoModalColecciones = null;
}

function agregarVersiculoPendienteAColeccion(coleccionId) {
    if (contextoModalColecciones?.modo !== 'agregar' || !contextoModalColecciones.versiculo) return;

    const item = contextoModalColecciones.versiculo;
    const resultado = agregarVersiculoAColeccion(coleccionId, item.libro, item.capitulo, item.versiculo, item.texto);
    lanzarToast(resultado.mensaje);
    refrescarPanelGuardadosSiVisible();

    if (resultado.agregado || resultado.duplicado) {
        cerrarModalColecciones();
        if (resultado.coleccion?.id) {
            mostrarPanelColecciones(resultado.coleccion.id);
        }
    } else {
        renderizarModalColecciones();
    }
}

function crearColeccionDesdeModal() {
    const input = document.getElementById('input-nueva-coleccion');
    if (!input) return;

    const resultado = crearColeccionVersiculos(input.value);

    if (!resultado.coleccion) {
        lanzarToast(resultado.mensaje);
        input.focus();
        return;
    }

    if (contextoModalColecciones?.modo === 'agregar') {
        agregarVersiculoPendienteAColeccion(resultado.coleccion.id);
        return;
    }

    cerrarModalColecciones();
    lanzarToast(resultado.mensaje);
    mostrarPanelColecciones(resultado.coleccion.id);
}

async function renombrarColeccionDesdePanel(coleccionId) {
    const coleccion = obtenerColeccionVersiculosPorId(coleccionId);
    if (!coleccion) return;
    if (esColeccionFavoritosVirtual(coleccion)) {
        lanzarToast('Favoritos es una colección automática');
        return;
    }

    const nuevoNombre = await pedirTextoLumina(
        'Renombrar colección',
        'Elegí un nuevo nombre para esta colección.',
        {
            etiqueta: 'Nombre',
            valorInicial: coleccion.nombre,
            placeholder: 'Ej.: Pascua, Retiro, Sacramentos',
            maxLength: 60,
            textoConfirmar: 'Renombrar'
        }
    );
    if (nuevoNombre === null) return;

    const resultado = renombrarColeccionVersiculos(coleccionId, nuevoNombre);
    lanzarToast(resultado.mensaje);

    if (!resultado.ok) return;

    refrescarPanelGuardadosSiVisible();
    if (panelGuardadosTabActiva === 'colecciones') {
        renderizarPanelColeccionesGuardados();
    }
}

async function duplicarColeccionDesdePanel(coleccionId) {
    const coleccion = obtenerColeccionVersiculosPorId(coleccionId);
    if (!coleccion) return;

    const nombreSugerido = obtenerNombreCopiaColeccionVersiculos(coleccion.nombre);
    const cantidad = coleccion.versiculos.length;
    const nuevoNombre = await pedirTextoLumina(
        'Duplicar colección',
        `Creá una copia editable de "${coleccion.nombre}" con ${cantidad} versículo${cantidad === 1 ? '' : 's'}. Después podés quitar los que no quieras conservar.`,
        {
            etiqueta: 'Nombre de la copia',
            valorInicial: nombreSugerido,
            placeholder: 'Ej.: Misericordia - selección breve',
            maxLength: LIMITE_NOMBRE_COLECCION,
            textoConfirmar: 'Duplicar'
        }
    );
    if (nuevoNombre === null) return;

    const resultado = duplicarColeccionVersiculos(coleccionId, nuevoNombre);
    lanzarToast(resultado.mensaje);

    if (!resultado.ok || !resultado.coleccion) return;

    mostrarPanelColecciones(resultado.coleccion.id);
}

async function eliminarColeccionDesdePanel(coleccionId) {
    const coleccion = obtenerColeccionVersiculosPorId(coleccionId);
    if (!coleccion) return;
    if (esColeccionFavoritosVirtual(coleccion)) {
        lanzarToast('Favoritos no se elimina; se vacía quitando estrellas');
        return;
    }

    const confirmar = await confirmarLumina(
        'Eliminar colección',
        `¿Eliminar la colección "${coleccion.nombre}"? Esta acción no se puede deshacer.`,
        {
            textoConfirmar: 'Eliminar',
            peligro: true
        }
    );
    if (!confirmar) return;

    if (eliminarColeccionVersiculos(coleccionId)) {
        if (coleccionAbiertaPanelId === coleccionId) {
            coleccionAbiertaPanelId = null;
        }
        lanzarToast(`Colección "${coleccion.nombre}" eliminada`);
        refrescarPanelGuardadosSiVisible();
        if (panelGuardadosTabActiva === 'colecciones') {
            renderizarPanelColeccionesGuardados();
        }
    }
}

function esLibroEvangelio(libro) {
    return EVANGELIOS_CELEBRACION.includes(libro);
}

function obtenerLectioDivinaPorId(id) {
    return lectioDivinaRegistros.find(registro => registro.id === id) || null;
}

function obtenerLectioDivinaOrdenadas() {
    return [...lectioDivinaRegistros].sort((a, b) => {
        const fechaA = Date.parse(a.updatedAt || a.createdAt || 0) || 0;
        const fechaB = Date.parse(b.updatedAt || b.createdAt || 0) || 0;
        return fechaB - fechaA;
    });
}

function formatearReferenciaLectio(libro, capitulo, desde, hasta) {
    return Number(desde) === Number(hasta)
        ? `${libro} ${capitulo},${desde}`
        : `${libro} ${capitulo},${desde}-${hasta}`;
}

function formatearFechaLectio(fechaIso) {
    if (!fechaIso) return '';
    const fecha = new Date(fechaIso);
    if (Number.isNaN(fecha.getTime())) return '';
    return fecha.toLocaleString('es-AR', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function obtenerPasajeLectio(libro, capitulo, desde, hasta) {
    const versiculos = obtenerVersiculosLeiblesCapitulo(libro, capitulo)
        .filter(versiculo => versiculo >= desde && versiculo <= hasta);

    return versiculos.map(versiculo => ({
        versiculo,
        texto: String(bibleContent[libro]?.[capitulo]?.[versiculo] || '').trim()
    })).filter(item => item.texto);
}

function obtenerTextoPlanoPasajeLectio(libro, capitulo, desde, hasta) {
    return obtenerPasajeLectio(libro, capitulo, desde, hasta)
        .map(item => item.texto)
        .join(' ');
}

function obtenerContextoInicialLectio() {
    const primerLibro = obtenerTodosLosLibros()[0]?.nombre || 'Génesis';
    const libro = libroActual || primerLibro;
    const capitulos = obtenerListaCapitulos(libro);
    const capitulo = capitulos.includes(capituloActual) ? capituloActual : capitulos[0];
    const versiculos = obtenerVersiculosLeiblesCapitulo(libro, capitulo);
    const desde = versiculos[0] || 1;
    const hasta = versiculos[Math.min(versiculos.length - 1, 4)] || desde;

    return { libro, capitulo, desde, hasta };
}

function poblarSelectorLectioLibro(libroSeleccionado) {
    const selector = document.getElementById('selector-lectio-libro');
    if (!selector) return;

    const opciones = obtenerTodosLosLibros()
        .map(libro => `<option value="${escapeHtml(libro.nombre)}">${escapeHtml(libro.nombre)}</option>`)
        .join('');
    selector.innerHTML = opciones;
    selector.value = libroSeleccionado;
}

function poblarSelectorLectioCapitulo(libro, capituloSeleccionado) {
    const selector = document.getElementById('selector-lectio-capitulo');
    if (!selector) return;

    const capitulos = obtenerListaCapitulos(libro);
    selector.innerHTML = capitulos
        .map(capitulo => `<option value="${capitulo}">${capitulo}</option>`)
        .join('');
    selector.value = String(capitulos.includes(Number(capituloSeleccionado)) ? Number(capituloSeleccionado) : capitulos[0]);
}

function poblarSelectoresLectioVersiculos(libro, capitulo, desdeSeleccionado = null, hastaSeleccionado = null) {
    const selectorDesde = document.getElementById('selector-lectio-desde');
    const selectorHasta = document.getElementById('selector-lectio-hasta');
    if (!selectorDesde || !selectorHasta) return;

    const versiculos = obtenerVersiculosLeiblesCapitulo(libro, capitulo);
    if (versiculos.length === 0) {
        selectorDesde.innerHTML = '';
        selectorHasta.innerHTML = '';
        return;
    }

    const desde = versiculos.includes(Number(desdeSeleccionado)) ? Number(desdeSeleccionado) : versiculos[0];
    selectorDesde.innerHTML = versiculos
        .map(versiculo => `<option value="${versiculo}">${versiculo}</option>`)
        .join('');
    selectorDesde.value = String(desde);

    const versiculosHasta = versiculos.filter(versiculo => versiculo >= desde);
    const indiceDefaultHasta = Math.min(versiculosHasta.length - 1, 4);
    const hasta = versiculosHasta.includes(Number(hastaSeleccionado))
        ? Number(hastaSeleccionado)
        : (versiculosHasta[indiceDefaultHasta] || desde);

    selectorHasta.innerHTML = versiculosHasta
        .map(versiculo => `<option value="${versiculo}">${versiculo}</option>`)
        .join('');
    selectorHasta.value = String(hasta);
}

function aplicarSeleccionLectio(libro, capitulo, desde, hasta) {
    const libros = obtenerTodosLosLibros().map(item => item.nombre);
    const libroValido = libros.includes(libro) ? libro : (libros[0] || 'Génesis');
    const capitulos = obtenerListaCapitulos(libroValido);
    const capituloValido = capitulos.includes(Number(capitulo)) ? Number(capitulo) : capitulos[0];

    poblarSelectorLectioLibro(libroValido);
    poblarSelectorLectioCapitulo(libroValido, capituloValido);
    poblarSelectoresLectioVersiculos(libroValido, capituloValido, desde, hasta);
    actualizarAyudaPasajeLectio();
}

function obtenerSeleccionLectioActual() {
    const libro = document.getElementById('selector-lectio-libro')?.value || '';
    const capitulo = Number(document.getElementById('selector-lectio-capitulo')?.value);
    const desde = Number(document.getElementById('selector-lectio-desde')?.value);
    const hasta = Number(document.getElementById('selector-lectio-hasta')?.value);

    return { libro, capitulo, desde, hasta };
}

function actualizarAyudaPasajeLectio() {
    const ayuda = document.getElementById('lectio-ayuda-pasaje');
    if (!ayuda) return;

    const { libro, capitulo, desde, hasta } = obtenerSeleccionLectioActual();
    if (!libro || !Number.isFinite(capitulo) || !Number.isFinite(desde) || !Number.isFinite(hasta)) {
        ayuda.textContent = 'Elegí un pasaje para comenzar tu Lectio.';
        return;
    }

    const total = Math.max(1, hasta - desde + 1);
    ayuda.textContent = esLibroEvangelio(libro)
        ? `${formatearReferenciaLectio(libro, capitulo, desde, hasta)}`
        : `${formatearReferenciaLectio(libro, capitulo, desde, hasta)} · ${total} versículo${total === 1 ? '' : 's'} para la lectura orante.`;
}

function mostrarPreguntasLectio() {
    document.getElementById('lectio-escritura-card')?.classList.remove('hidden');
}

function ocultarPreguntasLectio() {
    document.getElementById('lectio-escritura-card')?.classList.add('hidden');
}

function ocultarPasajeLectio() {
    const tarjeta = document.getElementById('lectio-pasaje-card');
    const badge = document.getElementById('lectio-pasaje-badge');
    if (!tarjeta) return;

    delete tarjeta.dataset.libro;
    delete tarjeta.dataset.capitulo;
    delete tarjeta.dataset.desde;
    delete tarjeta.dataset.hasta;
    tarjeta.classList.add('hidden');
    badge?.classList.add('hidden');
    if (badge) badge.hidden = true;
}

function renderizarPasajeLectioSeleccionado() {
    const tarjeta = document.getElementById('lectio-pasaje-card');
    const referencia = document.getElementById('lectio-pasaje-referencia');
    const texto = document.getElementById('lectio-pasaje-texto');
    const badge = document.getElementById('lectio-pasaje-badge');
    const botonAudio = document.getElementById('btn-escuchar-pasaje-lectio');
    if (!tarjeta || !referencia || !texto || !badge || !botonAudio) return false;

    if (btnAudioActivo === botonAudio && window.speechSynthesis.speaking) {
        detenerConRestauracion();
    }

    const { libro, capitulo, desde, hasta } = obtenerSeleccionLectioActual();
    const pasaje = obtenerPasajeLectio(libro, capitulo, desde, hasta);

    if (!libro || pasaje.length === 0) {
        ocultarPasajeLectio();
        ocultarPreguntasLectio();
        return false;
    }

    referencia.textContent = formatearReferenciaLectio(libro, capitulo, desde, hasta);
    badge.classList.remove('hidden');
    badge.hidden = false;
    badge.textContent = esLibroEvangelio(libro) ? 'Evangelio · sin comentarios' : `${pasaje.length} versículo${pasaje.length === 1 ? '' : 's'}`;
    texto.innerHTML = `
        <div class="lectio-pasaje-lista">
            ${pasaje.map(item => `<p class="lectio-pasaje-versiculo" aria-label="Versículo ${item.versiculo}">${escapeHtml(item.texto)}</p>`).join('')}
        </div>
    `;
    tarjeta.dataset.libro = libro;
    tarjeta.dataset.capitulo = String(capitulo);
    tarjeta.dataset.desde = String(desde);
    tarjeta.dataset.hasta = String(hasta);
    if (btnAudioActivo !== botonAudio) {
        actualizarContenidoBotonAudioVersiculo(botonAudio, false);
    }
    tarjeta.classList.remove('hidden');
    mostrarPreguntasLectio();
    actualizarAyudaPasajeLectio();
    return true;
}

function obtenerResumenLectio(registro) {
    const candidatos = [registro.leer, registro.meditar, registro.orar]
        .map(valor => String(valor || '').trim())
        .filter(Boolean);

    if (candidatos.length === 0) {
        return 'Sin texto todavía.';
    }

    return 'Tocá esta Lectio para abrir tus respuestas.';
}

function actualizarUIRegistroActivoLectio() {
    const banner = document.getElementById('lectio-registro-activo');
    const botonGuardar = document.getElementById('btn-guardar-lectio');
    if (!banner || !botonGuardar) return;

    const registro = lectioRegistroActivoId ? obtenerLectioDivinaPorId(lectioRegistroActivoId) : null;
    if (!registro) {
        banner.classList.add('hidden');
        banner.textContent = '';
        botonGuardar.textContent = 'Guardar Lectio';
        return;
    }

    banner.classList.remove('hidden');
    banner.textContent = `Editando ${formatearReferenciaLectio(registro.libro, registro.capitulo, registro.desde, registro.hasta)} · ${formatearFechaLectio(registro.updatedAt || registro.createdAt)}`;
    botonGuardar.textContent = 'Actualizar Lectio';
}

function actualizarBotonPdfLectioSegunDispositivo() {
    const boton = document.getElementById('btn-compartir-lectio-pdf');
    if (!boton) return;

    const compartir = usarCompartirNativoParaPdf();
    boton.innerHTML = `<i class="fas fa-file-pdf mr-2" aria-hidden="true"></i> ${compartir ? 'Compartir PDF' : 'Descargar PDF'}`;
    boton.setAttribute('aria-label', compartir ? 'Compartir PDF de la Lectio' : 'Descargar PDF de la Lectio');
    boton.setAttribute('title', compartir ? 'Compartir PDF de la Lectio' : 'Descargar PDF de la Lectio');
}

function renderizarListaLectioGuardadas() {
    const lista = document.getElementById('lista-lectio-guardadas');
    if (!lista) return;

    lista.innerHTML = '';
    const registros = obtenerLectioDivinaOrdenadas();

    if (registros.length === 0) {
        lista.innerHTML = '<div class="lectio-empty-state">Todavía no guardaste ninguna Lectio.<br>Cuando guardes una, va a aparecer acá tu cuaderno espiritual.</div>';
        return;
    }

    registros.forEach(registro => {
        const item = document.createElement('article');
        item.className = `lectio-registro-item ${lectioRegistroActivoId === registro.id ? 'activa' : ''}`;
        item.innerHTML = `
            <button type="button" class="lectio-registro-open">
                <p class="lectio-registro-ref">${escapeHtml(formatearReferenciaLectio(registro.libro, registro.capitulo, registro.desde, registro.hasta))}</p>
                <p class="lectio-registro-fecha">${escapeHtml(formatearFechaLectio(registro.updatedAt || registro.createdAt))}</p>
                <p class="lectio-registro-resumen">${escapeHtml(obtenerResumenLectio(registro))}</p>
            </button>
            <button type="button" class="lectio-registro-delete" aria-label="Eliminar Lectio guardada">
                <i class="fas fa-trash-alt" aria-hidden="true"></i>
            </button>
        `;

        item.querySelector('.lectio-registro-open')?.addEventListener('click', () => cargarLectioGuardada(registro.id));
        item.querySelector('.lectio-registro-delete')?.addEventListener('click', () => eliminarLectioGuardada(registro.id));
        lista.appendChild(item);
    });
}

const camposBorradorLectio = ['leer','meditar','orar'];
const claveBorradorLectio = () => 'lectio:' + (lectioRegistroActivoId || 'nueva');
function conservarLectio() {
    const textos = camposBorradorLectio.map(id => document.getElementById('lectio-'+id).value);
    borradorLocalLumina(claveBorradorLectio(), {
        textos, ...obtenerSeleccionLectioActual(),
        base: obtenerLectioDivinaPorId(lectioRegistroActivoId)?.updatedAt
    });
}
function recuperarLectio() {
    const datos = borradorLocalLumina(claveBorradorLectio());
    if (!Array.isArray(datos?.textos) || datos.textos.length !== 3 || !datos.textos.every(v => typeof v === 'string')) return;
    if (datos.base !== obtenerLectioDivinaPorId(lectioRegistroActivoId)?.updatedAt) {
        lanzarToast('Hay un borrador de otra revisión. Se conserva sin reemplazar la Lectio.');
        return;
    }
    aplicarSeleccionLectio(datos.libro,datos.capitulo,datos.desde,datos.hasta);
    renderizarPasajeLectioSeleccionado();
    mostrarPreguntasLectio();
    camposBorradorLectio.forEach((id,i) => document.getElementById('lectio-'+id).value = datos.textos[i]);
    lanzarToast('Borrador local recuperado. Revisalo antes de guardar.');
}

function cargarLectioGuardada(registroId) {
    const registro = obtenerLectioDivinaPorId(registroId);
    if (!registro) return;

    aplicarSeleccionLectio(registro.libro, registro.capitulo, registro.desde, registro.hasta);
    renderizarPasajeLectioSeleccionado();
    document.getElementById('lectio-leer').value = registro.leer || '';
    document.getElementById('lectio-meditar').value = registro.meditar || '';
    document.getElementById('lectio-orar').value = registro.orar || '';
    lectioRegistroActivoId = registro.id;
    recuperarLectio();
    actualizarUIRegistroActivoLectio();
    renderizarListaLectioGuardadas();
    mostrarVista('vista-lectio');
}

function limpiarHojaLectio(mantenerPasaje = true) {
    document.getElementById('lectio-leer').value = '';
    document.getElementById('lectio-meditar').value = '';
    document.getElementById('lectio-orar').value = '';
    lectioRegistroActivoId = null;

    if (!mantenerPasaje) {
        const contexto = obtenerContextoInicialLectio();
        aplicarSeleccionLectio(contexto.libro, contexto.capitulo, contexto.desde, contexto.hasta);
        renderizarPasajeLectioSeleccionado();
    }

    actualizarUIRegistroActivoLectio();
    renderizarListaLectioGuardadas();
}

async function guardarLectioActual() {
    const boton = document.getElementById('btn-guardar-lectio');
    if (boton.disabled) return;
    const clave = claveBorradorLectio();
    const original = lectioDivinaRegistros;
    const activo = lectioRegistroActivoId;
    const { libro, capitulo, desde, hasta } = obtenerSeleccionLectioActual();
    const leer = normalizarRespuestaLectio('leer', document.getElementById('lectio-leer')?.value || '');
    const meditar = normalizarRespuestaLectio('meditar', document.getElementById('lectio-meditar')?.value || '');
    const orar = normalizarRespuestaLectio('orar', document.getElementById('lectio-orar')?.value || '');

    if (!renderizarPasajeLectioSeleccionado()) {
        lanzarToast('Elegí primero un pasaje válido');
        return;
    }

    if (!leer && !meditar && !orar) {
        lanzarToast('Escribí al menos una nota antes de guardar la Lectio');
        return;
    }

    lectioDivinaRegistros = original.map(r => ({...r}));
    const ahora = new Date().toISOString();
    const registroExistente = lectioRegistroActivoId ? obtenerLectioDivinaPorId(lectioRegistroActivoId) : null;

    if (registroExistente) {
        registroExistente.libro = libro;
        registroExistente.capitulo = capitulo;
        registroExistente.desde = desde;
        registroExistente.hasta = hasta;
        registroExistente.leer = leer;
        registroExistente.meditar = meditar;
        registroExistente.orar = orar;
        registroExistente.updatedAt = ahora;
    } else {
        const nuevoRegistro = {
            id: generarIdLectioDivina(),
            libro,
            capitulo,
            desde,
            hasta,
            leer,
            meditar,
            orar,
            createdAt: ahora,
            updatedAt: ahora
        };
        lectioDivinaRegistros.unshift(nuevoRegistro);
        lectioRegistroActivoId = nuevoRegistro.id;
    }

    boton.disabled = true;
    const campos = camposBorradorLectio.map(id => document.getElementById('lectio-'+id));
    campos.forEach(el => el.readOnly = true);
    try {
        await guardarLotePerfilLumina([[CLAVE_LECTIO_DIVINA, JSON.stringify(lectioDivinaRegistros)]]);
        borradorLocalLumina(clave,null);
    } catch {
        lectioDivinaRegistros = original;
        lectioRegistroActivoId = activo;
        lanzarToast('No se pudo guardar la Lectio. Se mantiene el borrador.');
        return;
    } finally {
        campos.forEach(el => el.readOnly = false);
        boton.disabled = false;
    }

    document.getElementById('lectio-leer').value = leer;
    document.getElementById('lectio-meditar').value = meditar;
    document.getElementById('lectio-orar').value = orar;
    actualizarUIRegistroActivoLectio();
    renderizarListaLectioGuardadas();
    lanzarToast(registroExistente ? 'Lectio actualizada' : 'Lectio guardada');
}

async function eliminarLectioGuardada(registroId) {
    const registro = obtenerLectioDivinaPorId(registroId);
    if (!registro) return;

    const confirmar = await confirmarLumina(
        'Eliminar Lectio',
        `¿Eliminar la Lectio de ${formatearReferenciaLectio(registro.libro, registro.capitulo, registro.desde, registro.hasta)}?`,
        {
            textoConfirmar: 'Eliminar',
            peligro: true
        }
    );
    if (!confirmar) return;

    lectioDivinaRegistros = lectioDivinaRegistros.filter(item => item.id !== registroId);
    if (lectioRegistroActivoId === registroId) {
        lectioRegistroActivoId = null;
    }

    guardarLectioDivinaRegistros();
    actualizarUIRegistroActivoLectio();
    renderizarListaLectioGuardadas();
    lanzarToast('Lectio eliminada');
}

async function usarContextoActualEnLectio() {
    if (!libroActual || !capituloActual) {
        lanzarToast('Abrí antes un libro o capítulo para usarlo como punto de partida');
        return;
    }

    if (!await asegurarBibliaCargada({
        mostrar: false,
        mensaje: 'Cargando la Palabra para preparar Lectio...'
    })) {
        return;
    }

    const versiculos = obtenerVersiculosLeiblesCapitulo(libroActual, capituloActual);
    if (versiculos.length === 0) {
        lanzarToast('Ese capítulo no tiene un pasaje leíble para la Lectio');
        return;
    }

    const desde = versiculos[0];
    const hasta = versiculos[Math.min(versiculos.length - 1, 4)] || desde;
    aplicarSeleccionLectio(libroActual, capituloActual, desde, hasta);
    renderizarPasajeLectioSeleccionado();
    lanzarToast('Pasaje tomado de tu lectura actual');
}

function inicializarLectioDivina() {
    const contexto = obtenerContextoInicialLectio();
    aplicarSeleccionLectio(contexto.libro, contexto.capitulo, contexto.desde, contexto.hasta);
    ocultarPasajeLectio();
    ocultarPreguntasLectio();
    actualizarUIRegistroActivoLectio();
    renderizarListaLectioGuardadas();
}

async function abrirLectioDivina() {
    if (!await asegurarBibliaCargada({
        mostrar: false,
        mensaje: 'Cargando la Palabra para abrir Lectio Divina...'
    })) {
        return;
    }

    const vistaActiva = document.querySelector('.vista:not(.hidden)');
    if (vistaActiva && vistaActiva.id !== 'vista-lectio') {
        vistaRetornoLectio = vistaActiva.id;
    }

    if (!document.getElementById('selector-lectio-libro')?.options.length) {
        inicializarLectioDivina();
    }

    renderizarListaLectioGuardadas();
    actualizarUIRegistroActivoLectio();
    mostrarVista('vista-lectio');
    recuperarLectio();
    cerrarPanelLumina();
}

function volverDesdeLectio() {
    const destino = vistaRetornoLectio && vistaRetornoLectio !== 'vista-lectio' ? vistaRetornoLectio : 'vista-libros';

    if (destino === 'vista-libros') {
        irAlInicio();
        return;
    }

    if (destino === 'vista-lectura' && libroActual && capituloActual) {
        abrirLectura(capituloActual);
        return;
    }

    if (destino === 'vista-capitulos' && libroActual) {
        abrirCapitulos(libroActual, obtenerCantidadCapitulos(libroActual));
        return;
    }

    const vistaDestino = document.getElementById(destino);
    if (vistaDestino) {
        mostrarVista(destino);
        return;
    }

    irAlInicio();
}

// --------------------------------------------------------------
// 7. BÚSQUEDA
// --------------------------------------------------------------
let indiceBusqueda = [];
let terminoBusquedaActual = '';
const FILTRO_BUSQUEDA_TODOS = '__todos__';
const FILTRO_BUSQUEDA_EVANGELIO = '__evangelio__';
const FILTRO_BUSQUEDA_ANTIGUO_TESTAMENTO = '__antiguo_testamento__';
const FILTRO_BUSQUEDA_NUEVO_TESTAMENTO = '__nuevo_testamento__';
const FILTRO_BUSQUEDA_PENTATEUCO = '__pentateuco__';
const FILTRO_BUSQUEDA_HISTORICOS = '__historicos__';
const FILTRO_BUSQUEDA_SAPIENCIALES = '__sapienciales_poeticos__';
const FILTRO_BUSQUEDA_PROFETICOS = '__profeticos__';
const FILTRO_BUSQUEDA_CARTAS_PAULINAS = '__cartas_paulinas__';
const FILTRO_BUSQUEDA_CARTAS_CATOLICAS = '__cartas_catolicas__';
const FILTROS_BUSQUEDA_ATAJOS_LIBROS = [
    {
        valor: FILTRO_BUSQUEDA_ANTIGUO_TESTAMENTO,
        etiqueta: 'Antiguo Testamento',
        nivel: 0,
        libros: canonBiblico["Antiguo Testamento"].map(libro => libro.nombre)
    },
    {
        valor: FILTRO_BUSQUEDA_PENTATEUCO,
        etiqueta: 'Pentateuco',
        nivel: 1,
        libros: [
            "Génesis",
            "Éxodo",
            "Levítico",
            "Números",
            "Deuteronomio"
        ]
    },
    {
        valor: FILTRO_BUSQUEDA_HISTORICOS,
        etiqueta: 'Históricos',
        nivel: 1,
        libros: [
            "Josué",
            "Jueces",
            "Rut",
            "Primer Libro de Samuel",
            "Segundo Libro de Samuel",
            "Primer Libro de los Reyes",
            "Segundo Libro de los Reyes",
            "Primer Libro de las Crónicas",
            "Segundo Libro de las Crónicas",
            "Esdras",
            "Nehemías",
            "Tobías",
            "Judit",
            "Ester",
            "Ester (Suplementos Griegos)",
            "Primer Libro de los Macabeos",
            "Segundo Libro de los Macabeos"
        ]
    },
    {
        valor: FILTRO_BUSQUEDA_SAPIENCIALES,
        etiqueta: 'Sapienciales y poéticos',
        nivel: 1,
        libros: [
            "Job",
            "Salmos",
            "Proverbios",
            "Eclesiastés",
            "Cantar de los Cantares",
            "Sabiduría",
            "Eclesiástico"
        ]
    },
    {
        valor: FILTRO_BUSQUEDA_PROFETICOS,
        etiqueta: 'Proféticos',
        nivel: 1,
        libros: [
            "Isaías",
            "Jeremías",
            "Lamentaciones",
            "Baruc",
            "Carta de Jeremías",
            "Ezequiel",
            "Daniel",
            "Daniel (Suplementos Griegos)",
            "Oseas",
            "Joel",
            "Amos",
            "Abdías",
            "Jonás",
            "Miqueas",
            "Nahúm",
            "Habacuc",
            "Sofonías",
            "Ageo",
            "Zacarías",
            "Malaquías"
        ]
    },
    {
        valor: FILTRO_BUSQUEDA_NUEVO_TESTAMENTO,
        etiqueta: 'Nuevo Testamento',
        nivel: 0,
        libros: canonBiblico["Nuevo Testamento"].map(libro => libro.nombre)
    },
    {
        valor: FILTRO_BUSQUEDA_EVANGELIO,
        etiqueta: 'Evangelio',
        nivel: 1,
        libros: EVANGELIOS_CELEBRACION
    },
    {
        valor: FILTRO_BUSQUEDA_CARTAS_PAULINAS,
        etiqueta: 'Cartas Paulinas',
        nivel: 1,
        libros: [
            "Carta a los Romanos",
            "Primera Carta a los Corintios",
            "Segunda Carta a los Corintios",
            "Carta a los Gálatas",
            "Carta a los Efesios",
            "Carta a los Filipenses",
            "Carta a los Colosenses",
            "Primera Carta a los Tesalonicenses",
            "Segunda Carta a los Tesalonicenses",
            "Primera Carta a Timoteo",
            "Segunda Carta a Timoteo",
            "Carta a Tito",
            "Carta a Filemón",
            "Carta a los Hebreos"
        ]
    },
    {
        valor: FILTRO_BUSQUEDA_CARTAS_CATOLICAS,
        etiqueta: 'Cartas Católicas',
        nivel: 1,
        libros: [
            "Carta de Santiago",
            "Primera Carta de San Pedro",
            "Segunda Carta de San Pedro",
            "Primera Carta de San Juan",
            "Segunda Carta de San Juan",
            "Tercera Carta de San Juan",
            "Carta de San Judas"
        ]
    }
];
const MAPA_FILTROS_BUSQUEDA_ATAJOS = new Map(FILTROS_BUSQUEDA_ATAJOS_LIBROS.map(atajo => [
    atajo.valor,
    {
        etiqueta: atajo.etiqueta,
        libros: new Set(atajo.libros.filter(libro => ORDEN_LIBROS_BIBLICOS.has(libro)))
    }
]));
const SANGRIA_FILTRO_BUSQUEDA_ATAJO = '\u00A0\u00A0\u00A0';
let filtroLibroBusquedaActual = FILTRO_BUSQUEDA_TODOS;
let filtroLibroFavoritosActual = FILTRO_BUSQUEDA_TODOS;

function normalizarTerminoBusqueda(termino) {
    return (termino || '').trim().replace(/\s+/g, ' ');
}

function normalizarFiltroLibroBusqueda(filtro) {
    const valor = String(filtro || '').trim();

    if (!valor || valor === FILTRO_BUSQUEDA_TODOS) return FILTRO_BUSQUEDA_TODOS;
    if (MAPA_FILTROS_BUSQUEDA_ATAJOS.has(valor)) return valor;

    return ORDEN_LIBROS_BIBLICOS.has(valor) ? valor : FILTRO_BUSQUEDA_TODOS;
}

function obtenerEtiquetaFiltroLibroBusqueda(filtro = filtroLibroBusquedaActual) {
    const valorNormalizado = normalizarFiltroLibroBusqueda(filtro);
    if (valorNormalizado === FILTRO_BUSQUEDA_TODOS) return 'Toda la Biblia';
    if (MAPA_FILTROS_BUSQUEDA_ATAJOS.has(valorNormalizado)) {
        return MAPA_FILTROS_BUSQUEDA_ATAJOS.get(valorNormalizado).etiqueta;
    }
    return valorNormalizado;
}

function poblarSelectorFiltroLibroLumina(selector, valorInicial = FILTRO_BUSQUEDA_TODOS) {
    if (!selector) return normalizarFiltroLibroBusqueda(valorInicial);

    const valorActual = normalizarFiltroLibroBusqueda(selector.value || valorInicial);
    selector.innerHTML = '';

    const atajos = document.createElement('optgroup');
    atajos.label = 'Atajos';

    const opcionTodos = document.createElement('option');
    opcionTodos.value = FILTRO_BUSQUEDA_TODOS;
    opcionTodos.textContent = 'Toda la Biblia';
    atajos.appendChild(opcionTodos);

    FILTROS_BUSQUEDA_ATAJOS_LIBROS.forEach(atajo => {
        const opcion = document.createElement('option');
        opcion.value = atajo.valor;
        opcion.textContent = `${SANGRIA_FILTRO_BUSQUEDA_ATAJO.repeat(atajo.nivel || 0)}${atajo.etiqueta}`;
        atajos.appendChild(opcion);
    });

    selector.appendChild(atajos);

    Object.entries(canonBiblico).forEach(([testamento, libros]) => {
        const grupo = document.createElement('optgroup');
        grupo.label = testamento;

        libros.forEach(libro => {
            const opcion = document.createElement('option');
            opcion.value = libro.nombre;
            opcion.textContent = libro.nombre;
            grupo.appendChild(opcion);
        });

        selector.appendChild(grupo);
    });

    selector.value = valorActual;
    return valorActual;
}

function poblarSelectorFiltroLibroBusqueda() {
    const selector = document.getElementById('busqueda-filtro-libro');
    filtroLibroBusquedaActual = poblarSelectorFiltroLibroLumina(selector, filtroLibroBusquedaActual);
}

function poblarSelectorFiltroLibroFavoritos() {
    const selector = document.getElementById('favoritos-filtro-libro');
    filtroLibroFavoritosActual = poblarSelectorFiltroLibroLumina(selector, filtroLibroFavoritosActual);
}

function sincronizarSelectorFiltroLibroBusqueda() {
    const selector = document.getElementById('busqueda-filtro-libro');
    if (!selector) return;
    if (selector.value !== filtroLibroBusquedaActual) {
        selector.value = filtroLibroBusquedaActual;
    }
}

function sincronizarSelectorFiltroLibroFavoritos() {
    const selector = document.getElementById('favoritos-filtro-libro');
    if (!selector) return;
    if (selector.value !== filtroLibroFavoritosActual) {
        selector.value = filtroLibroFavoritosActual;
    }
}

function coincideLibroConFiltroBusqueda(libro, filtro = filtroLibroBusquedaActual) {
    const valorNormalizado = normalizarFiltroLibroBusqueda(filtro);
    if (valorNormalizado === FILTRO_BUSQUEDA_TODOS) return true;
    if (MAPA_FILTROS_BUSQUEDA_ATAJOS.has(valorNormalizado)) {
        return MAPA_FILTROS_BUSQUEDA_ATAJOS.get(valorNormalizado).libros.has(libro);
    }
    return libro === valorNormalizado;
}

function aplicarFiltroLibroBusqueda(items, filtro = filtroLibroBusquedaActual) {
    const valorNormalizado = normalizarFiltroLibroBusqueda(filtro);
    if (valorNormalizado === FILTRO_BUSQUEDA_TODOS) return items;
    return items.filter(item => coincideLibroConFiltroBusqueda(item.libro, valorNormalizado));
}

function obtenerTextoContadorBusqueda(termino, total, filtro = filtroLibroBusquedaActual, opciones = {}) {
    const terminoNormalizado = normalizarTerminoBusqueda(termino);
    const valorFiltro = normalizarFiltroLibroBusqueda(filtro);
    const sufijoFiltro = valorFiltro === FILTRO_BUSQUEDA_TODOS
        ? ''
        : ` en ${obtenerEtiquetaFiltroLibroBusqueda(valorFiltro)}`;
    const modoNotasSinTermino = opciones.modoNotasSinTermino === true;
    const totalCampoSemantico = Number(opciones.totalCampoSemantico || 0);
    const totalTextual = Number.isFinite(Number(opciones.totalTextual))
        ? Number(opciones.totalTextual)
        : Math.max(0, Number(total || 0) - totalCampoSemantico);

    if (!terminoNormalizado) {
        if (modoNotasSinTermino) {
            const ubicacionNotas = valorFiltro === FILTRO_BUSQUEDA_TODOS
                ? 'en toda la Biblia'
                : `en ${obtenerEtiquetaFiltroLibroBusqueda(valorFiltro)}`;
            if (total === 0) {
                return `No hay notas guardadas ${ubicacionNotas}`;
            }
            return `${total} nota${total !== 1 ? 's' : ''} guardada${total !== 1 ? 's' : ''} ${ubicacionNotas}`;
        }
        return `Buscá una palabra o frase${sufijoFiltro}`;
    }

    if (totalCampoSemantico > 0) {
        return `${totalTextual} coincidencia${totalTextual !== 1 ? 's' : ''} textual${totalTextual !== 1 ? 'es' : ''} para "${terminoNormalizado}"${sufijoFiltro} · ${totalCampoSemantico} en campo semántico`;
    }

    return `${total} resultado${total !== 1 ? 's' : ''} para "${terminoNormalizado}"${sufijoFiltro}`;
}

function obtenerInputsBusquedaDisponibles() {
    return [
        document.getElementById('busqueda-input'),
        document.getElementById('busqueda-input-movil'),
        document.getElementById('busqueda-panel-input')
    ].filter(Boolean);
}

function obtenerTerminoBusquedaActual() {
    const busquedaPanel = document.getElementById('busqueda-panel-input');
    const busquedaDesktop = document.getElementById('busqueda-input');
    const busquedaMovil = document.getElementById('busqueda-input-movil');
    const candidatos = [
        busquedaPanel?.value,
        busquedaDesktop?.value,
        busquedaMovil?.value,
        terminoBusquedaActual
    ];

    for (const candidato of candidatos) {
        const termino = normalizarTerminoBusqueda(candidato);
        if (termino) return termino;
    }

    return '';
}

function sincronizarInputsBusqueda(valor, origen = null) {
    const siguienteValor = valor ?? '';
    obtenerInputsBusquedaDisponibles().forEach(input => {
        if (!input || input === origen) return;
        if (input.value !== siguienteValor) input.value = siguienteValor;
    });
    actualizarEstadoControlesBusqueda();
}

function actualizarEstadoControlesBusqueda() {
    const buscadorMovil = document.getElementById('buscador-movil');
    const btnBuscarMovil = document.getElementById('btn-buscar-movil');
    const btnLimpiarMovil = document.getElementById('btn-limpiar-busqueda-movil');
    const btnLimpiarPanel = document.getElementById('btn-limpiar-panel-busqueda');
    const busquedaMovil = document.getElementById('busqueda-input-movil');
    const busquedaPanel = document.getElementById('busqueda-panel-input');
    const hayFiltroActivo = normalizarFiltroLibroBusqueda(document.getElementById('busqueda-filtro-libro')?.value || filtroLibroBusquedaActual) !== FILTRO_BUSQUEDA_TODOS;

    if (btnBuscarMovil && buscadorMovil) {
        const expandido = !buscadorMovil.classList.contains('hidden');
        btnBuscarMovil.setAttribute('aria-expanded', expandido ? 'true' : 'false');
        btnBuscarMovil.classList.toggle('activo', expandido);
    }

    if (btnLimpiarMovil && busquedaMovil) {
        btnLimpiarMovil.hidden = !busquedaMovil.value.trim();
    }

    if (btnLimpiarPanel && busquedaPanel) {
        btnLimpiarPanel.hidden = !busquedaPanel.value.trim() && !hayFiltroActivo;
    }
}

function mostrarBuscadorMovil(mostrar) {
    const buscadorMovil = document.getElementById('buscador-movil');
    const busquedaMovil = document.getElementById('busqueda-input-movil');
    if (!buscadorMovil) return;

    const visible = typeof mostrar === 'boolean' ? mostrar : buscadorMovil.classList.contains('hidden');
    buscadorMovil.classList.toggle('hidden', !visible);
    actualizarEstadoControlesBusqueda();

    if (visible && busquedaMovil) {
        requestAnimationFrame(() => busquedaMovil.focus());
    }
}

function obtenerBusquedasRecientesVisibles() {
    return busquedasRecientes.slice(0, 8);
}

function aplicarBusquedaRecienteGuardada(termino, filtro = FILTRO_BUSQUEDA_TODOS) {
    const terminoNormalizado = normalizarTerminoBusqueda(termino);
    if (!terminoNormalizado) return;

    filtroLibroBusquedaActual = normalizarFiltroLibroBusqueda(filtro);
    sincronizarSelectorFiltroLibroBusqueda();
    sincronizarInputsBusqueda(terminoNormalizado);
    mostrarResultadosBusqueda(terminoNormalizado);
}

function crearBotonBusquedaReciente(item) {
    const fila = document.createElement('div');
    const boton = document.createElement('button');
    const botonBorrar = document.createElement('button');
    const etiquetaFiltro = obtenerEtiquetaFiltroLibroBusqueda(item.filtro);

    fila.className = 'busqueda-reciente-item';

    boton.type = 'button';
    boton.className = 'busqueda-reciente-item-contenido';
    boton.innerHTML = `
        <span class="busqueda-reciente-item-icono" aria-hidden="true"><i class="fas fa-history"></i></span>
        <span class="busqueda-reciente-item-copy">
            <span class="busqueda-reciente-item-termino">${escapeHtml(item.termino)}</span>
            <span class="busqueda-reciente-item-meta">${escapeHtml(etiquetaFiltro)}</span>
        </span>
        <span class="busqueda-reciente-item-accion" aria-hidden="true"><i class="fas fa-arrow-right"></i></span>
    `;
    boton.addEventListener('click', () => aplicarBusquedaRecienteGuardada(item.termino, item.filtro));

    botonBorrar.type = 'button';
    botonBorrar.className = 'busqueda-reciente-item-borrar';
    botonBorrar.title = 'Eliminar esta búsqueda';
    botonBorrar.setAttribute('aria-label', `Eliminar búsqueda reciente: ${item.termino}`);
    botonBorrar.innerHTML = '<i class="fas fa-times" aria-hidden="true"></i>';
    botonBorrar.addEventListener('click', event => {
        event.stopPropagation();
        eliminarBusquedaReciente(item.termino, item.filtro);
    });

    fila.appendChild(boton);
    fila.appendChild(botonBorrar);
    return fila;
}

function crearBloqueBusquedasRecientes() {
    const items = obtenerBusquedasRecientesVisibles();
    if (items.length === 0) return null;

    const bloque = document.createElement('section');
    bloque.className = 'busquedas-recientes-bloque';

    const encabezado = document.createElement('div');
    encabezado.className = 'busquedas-recientes-header';
    encabezado.innerHTML = `
        <div class="busquedas-recientes-header-copy">
            <p class="busquedas-recientes-eyebrow">Guardadas en Lumina</p>
            <h3 class="busquedas-recientes-titulo">Búsquedas recientes</h3>
        </div>
    `;

    const botonLimpiar = document.createElement('button');
    botonLimpiar.type = 'button';
    botonLimpiar.className = 'busquedas-recientes-limpiar';
    botonLimpiar.textContent = 'Borrar historial';
    botonLimpiar.addEventListener('click', () => limpiarHistorialBusquedasRecientes());
    encabezado.appendChild(botonLimpiar);

    const lista = document.createElement('div');
    lista.className = 'busquedas-recientes-lista';
    items.forEach(item => lista.appendChild(crearBotonBusquedaReciente(item)));

    bloque.appendChild(encabezado);
    bloque.appendChild(lista);
    return bloque;
}

function actualizarVistaBusquedaSinResultados(termino = '', filtro = filtroLibroBusquedaActual) {
    const contenedor = document.getElementById('contenido-busqueda');
    if (!contenedor) return;

    contenedor.classList.remove('busqueda-con-resultados');
    contenedor.innerHTML = renderizarEstadoBusquedaVacio(termino, filtro);

    const bloqueBusquedasRecientes = crearBloqueBusquedasRecientes();
    if (bloqueBusquedasRecientes) {
        contenedor.appendChild(bloqueBusquedasRecientes);
    }
}

function renderizarEstadoBusquedaVacio(termino = '', filtro = filtroLibroBusquedaActual) {
    const terminoNormalizado = normalizarTerminoBusqueda(termino);
    const valorFiltro = normalizarFiltroLibroBusqueda(filtro);
    const etiquetaFiltro = obtenerEtiquetaFiltroLibroBusqueda(valorFiltro);

    if (!terminoNormalizado) {
        return `
            <div class="resultado-busqueda-empty">
                <div class="resultado-busqueda-empty-icon"><i class="fas fa-search"></i></div>
                <div class="resultado-busqueda-empty-titulo">${valorFiltro === FILTRO_BUSQUEDA_TODOS ? 'Buscá palabras, conceptos y notas' : `Filtrando por ${escapeHtml(etiquetaFiltro)}`}</div>
                <div class="resultado-busqueda-empty-texto">${valorFiltro === FILTRO_BUSQUEDA_TODOS
                ? 'Escribí una palabra o una frase breve para encontrar pasajes por texto o por sentido, comentarios de la Tradición y tus notas personales.'
                : `Escribí una palabra o una frase breve para buscar solo dentro de ${escapeHtml(etiquetaFiltro)}.`}</div>
            </div>
        `;
    }

    return `
        <div class="resultado-busqueda-empty">
            <div class="resultado-busqueda-empty-icon"><i class="fas fa-book-open"></i></div>
            <div class="resultado-busqueda-empty-titulo">Sin coincidencias para "${escapeHtml(terminoNormalizado)}"${valorFiltro === FILTRO_BUSQUEDA_TODOS ? '' : ` en ${escapeHtml(etiquetaFiltro)}`}</div>
            <div class="resultado-busqueda-empty-texto">${valorFiltro === FILTRO_BUSQUEDA_TODOS
            ? 'Probá con una palabra, un tema bíblico conocido o una frase más corta para ampliar los resultados en versículos, comentarios y notas.'
            : `Probá con otra palabra o cambiá el filtro de libro para ampliar los resultados fuera de ${escapeHtml(etiquetaFiltro)}.`}</div>
        </div>
    `;
}

function obtenerConceptosBusqueda(termino) {
    const terminoNormalizado = normalizarTerminoBusqueda(termino);
    if (!terminoNormalizado) return [];

    const conceptos = terminoNormalizado
        .split(/\s*-\s*/)
        .map(parte => normalizarTerminoBusqueda(parte))
        .filter(Boolean);

    return conceptos.length > 1 ? conceptos : [terminoNormalizado];
}

function normalizarConceptosBusqueda(termino) {
    return obtenerConceptosBusqueda(termino)
        .map(concepto => normalizarTexto(concepto).trim())
        .filter(Boolean);
}

function escaparConceptoRegexBusqueda(concepto) {
    return concepto
        .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        .replace(/\s+/g, '\\s+');
}

function crearRegexBusqueda(termino) {
    const conceptos = normalizarConceptosBusqueda(termino);
    if (conceptos.length === 0) return null;

    return {
        conceptos,
        requiereTodos: conceptos.length > 1,
        regexes: conceptos.map(concepto => new RegExp(`\\b${escaparConceptoRegexBusqueda(concepto)}\\b`, 'i'))
    };
}

function crearRangoReferenciasBusquedaSemantica(libro, capitulo, desde, hasta) {
    const referencias = [];
    for (let versiculo = desde; versiculo <= hasta; versiculo++) {
        referencias.push([libro, capitulo, versiculo]);
    }
    return referencias;
}

const PALABRAS_VACIAS_BUSQUEDA_SEMANTICA = new Set([
    ...PALABRAS_VACIAS_AFINIDAD_BIBLICA,
    'a', 'al', 'de', 'el', 'la', 'las', 'lo', 'los', 'un', 'una', 'y',
    'san', 'santa', 'santo', 'sobre', 'acerca'
]);

const CONCEPTOS_BUSQUEDA_SEMANTICA_BIBLICA = [
    {
        id: 'anunciacion_maria',
        titulo: 'Anunciación de María',
        consultas: [
            'Anunciación de María',
            'Anunciación del Señor',
            'El ángel Gabriel anuncia a María',
            'Ave María',
            'Dios te salve María',
            'Llena de gracia',
            'Fiat de María',
            'Encarnación'
        ],
        terminos: ['anunciación', 'anunciacion', 'anuncio', 'ángel', 'angel', 'maría', 'maria', 'gabriel', 'nazaret', 'virgen', 'gracia', 'fiat', 'encarnación', 'encarnacion'],
        terminosClave: ['anunciacion', 'anuncio', 'angel', 'gabriel', 'fiat', 'encarnacion'],
        minimoCoincidencias: 1,
        resaltar: 'Gabriel - María - llena de gracia - Espíritu Santo - Hijo de Dios',
        referencias: crearRangoReferenciasBusquedaSemantica('Evangelio según San Lucas', 1, 26, 38)
    },
    {
        id: 'visitacion_magnificat',
        titulo: 'Visitación y Magníficat',
        consultas: ['Visitación de María', 'María visita a Isabel', 'Magníficat', 'Mi alma canta la grandeza del Señor'],
        terminos: ['visitación', 'visitacion', 'isabel', 'magnificat', 'maría', 'maria', 'saludo', 'grandeza'],
        terminosClave: ['visitacion', 'isabel', 'magnificat'],
        minimoCoincidencias: 1,
        resaltar: 'María - Isabel - Espíritu Santo - Mi alma canta',
        referencias: crearRangoReferenciasBusquedaSemantica('Evangelio según San Lucas', 1, 39, 56)
    },
    {
        id: 'nacimiento_jesus',
        titulo: 'Nacimiento de Jesús',
        consultas: ['Nacimiento de Jesús', 'Navidad', 'Belén', 'Pesebre', 'Jesús nace en Belén'],
        terminos: ['nacimiento', 'navidad', 'belén', 'belen', 'pesebre', 'pastores', 'maría', 'maria', 'josé', 'jose'],
        terminosClave: ['nacimiento', 'navidad', 'belen', 'pesebre'],
        minimoCoincidencias: 1,
        resaltar: 'Belén - María - pesebre - Salvador',
        referencias: [
            ...crearRangoReferenciasBusquedaSemantica('Evangelio según San Mateo', 1, 18, 25),
            ...crearRangoReferenciasBusquedaSemantica('Evangelio según San Lucas', 2, 1, 20)
        ]
    },
    {
        id: 'presentacion_templo',
        titulo: 'Presentación de Jesús en el Templo',
        consultas: ['Presentación en el Templo', 'Simeón y Ana', 'Purificación de María', 'Nunc dimittis'],
        terminos: ['presentación', 'presentacion', 'templo', 'simeón', 'simeon', 'ana', 'purificación', 'purificacion'],
        terminosClave: ['presentacion', 'simeon', 'purificacion'],
        minimoCoincidencias: 1,
        resaltar: 'Templo - Simeón - luz - María',
        referencias: crearRangoReferenciasBusquedaSemantica('Evangelio según San Lucas', 2, 22, 38)
    },
    {
        id: 'bodas_cana',
        titulo: 'Bodas de Caná',
        consultas: ['Bodas de Caná', 'Primer milagro de Jesús', 'Agua convertida en vino', 'Hagan todo lo que él les diga'],
        terminos: ['caná', 'cana', 'bodas', 'vino', 'agua', 'madre', 'milagro'],
        terminosClave: ['cana', 'bodas', 'vino'],
        minimoCoincidencias: 1,
        resaltar: 'Caná - vino - madre - hagan todo',
        referencias: crearRangoReferenciasBusquedaSemantica('Evangelio según San Juan', 2, 1, 11)
    },
    {
        id: 'padre_nuestro',
        titulo: 'Padre Nuestro',
        consultas: ['Padre Nuestro', 'Oración del Señor', 'Enséñanos a orar', 'Venga tu Reino'],
        terminos: ['padre', 'nuestro', 'oración', 'oracion', 'reino', 'pan', 'perdona', 'tentación', 'tentacion'],
        terminosClave: ['padre', 'nuestro'],
        minimoCoincidencias: 2,
        resaltar: 'Padre nuestro - Reino - pan - perdona',
        referencias: [
            ...crearRangoReferenciasBusquedaSemantica('Evangelio según San Mateo', 6, 9, 13),
            ...crearRangoReferenciasBusquedaSemantica('Evangelio según San Lucas', 11, 1, 4)
        ]
    },
    {
        id: 'buen_samaritano',
        titulo: 'Buen Samaritano',
        consultas: ['Buen Samaritano', 'Parábola del buen samaritano', 'Quién es mi prójimo', 'Ve y haz tú lo mismo'],
        terminos: ['samaritano', 'prójimo', 'projimo', 'compasión', 'compasion', 'posadero', 'herido'],
        terminosClave: ['samaritano', 'projimo'],
        minimoCoincidencias: 1,
        resaltar: 'Samaritano - compasión - prójimo',
        referencias: crearRangoReferenciasBusquedaSemantica('Evangelio según San Lucas', 10, 25, 37)
    },
    {
        id: 'hijo_prodigo',
        titulo: 'Hijo pródigo',
        consultas: ['Hijo pródigo', 'Padre misericordioso', 'Parábola del hijo pródigo', 'Volveré a mi padre'],
        terminos: ['pródigo', 'prodigo', 'misericordioso', 'padre', 'herencia', 'perdón', 'perdon', 'alegría', 'alegria'],
        terminosClave: ['prodigo', 'misericordioso'],
        minimoCoincidencias: 1,
        resaltar: 'Padre - hijo - misericordia - estaba perdido',
        referencias: crearRangoReferenciasBusquedaSemantica('Evangelio según San Lucas', 15, 11, 32)
    },
    {
        id: 'bienaventuranzas',
        titulo: 'Bienaventuranzas',
        consultas: ['Bienaventuranzas', 'Felices los pobres', 'Sermón de la montaña', 'Dichosos los pobres'],
        terminos: ['bienaventuranzas', 'bienaventurados', 'felices', 'pobres', 'mansos', 'misericordiosos', 'montaña', 'montana'],
        terminosClave: ['bienaventuranzas', 'bienaventurados', 'felices'],
        minimoCoincidencias: 1,
        resaltar: 'Felices - pobres - Reino - misericordiosos',
        referencias: [
            ...crearRangoReferenciasBusquedaSemantica('Evangelio según San Mateo', 5, 1, 12),
            ...crearRangoReferenciasBusquedaSemantica('Evangelio según San Lucas', 6, 20, 23)
        ]
    },
    {
        id: 'transfiguracion',
        titulo: 'Transfiguración',
        consultas: ['Transfiguración de Jesús', 'Monte Tabor', 'Jesús transfigurado', 'Este es mi Hijo amado'],
        terminos: ['transfiguración', 'transfiguracion', 'tabor', 'monte', 'moisés', 'moises', 'elías', 'elias', 'hijo amado'],
        terminosClave: ['transfiguracion', 'tabor'],
        minimoCoincidencias: 1,
        resaltar: 'rostro - Moisés - Elías - Hijo amado',
        referencias: [
            ...crearRangoReferenciasBusquedaSemantica('Evangelio según San Mateo', 17, 1, 8),
            ...crearRangoReferenciasBusquedaSemantica('Evangelio según San Marcos', 9, 2, 8),
            ...crearRangoReferenciasBusquedaSemantica('Evangelio según San Lucas', 9, 28, 36)
        ]
    },
    {
        id: 'ultima_cena_eucaristia',
        titulo: 'Última Cena y Eucaristía',
        consultas: ['Última Cena', 'Institución de la Eucaristía', 'Esto es mi cuerpo', 'Esto es mi sangre', 'Fracción del pan'],
        terminos: ['última', 'ultima', 'cena', 'eucaristía', 'eucaristia', 'cuerpo', 'sangre', 'pan', 'cáliz', 'caliz'],
        terminosClave: ['eucaristia', 'cena', 'cuerpo', 'sangre'],
        minimoCoincidencias: 1,
        resaltar: 'pan - cuerpo - sangre - alianza',
        referencias: [
            ...crearRangoReferenciasBusquedaSemantica('Evangelio según San Mateo', 26, 26, 29),
            ...crearRangoReferenciasBusquedaSemantica('Evangelio según San Marcos', 14, 22, 25),
            ...crearRangoReferenciasBusquedaSemantica('Evangelio según San Lucas', 22, 14, 20),
            ...crearRangoReferenciasBusquedaSemantica('Primera Carta a los Corintios', 11, 23, 26)
        ]
    },
    {
        id: 'pasion_cruz',
        titulo: 'Pasión y Cruz',
        consultas: ['Pasión de Cristo', 'Crucifixión de Jesús', 'Jesús en la cruz', 'Calvario', 'Gólgota'],
        terminos: ['pasión', 'pasion', 'cruz', 'crucifixión', 'crucifixion', 'calvario', 'gólgota', 'golgota'],
        terminosClave: ['pasion', 'cruz', 'crucifixion', 'calvario', 'golgota'],
        minimoCoincidencias: 1,
        resaltar: 'cruz - crucificado - Padre - entregó',
        referencias: [
            ...crearRangoReferenciasBusquedaSemantica('Evangelio según San Lucas', 23, 33, 46),
            ...crearRangoReferenciasBusquedaSemantica('Evangelio según San Juan', 19, 16, 30)
        ]
    },
    {
        id: 'resurreccion_jesus',
        titulo: 'Resurrección de Jesús',
        consultas: ['Resurrección de Jesús', 'Sepulcro vacío', 'Domingo de Pascua', 'Ha resucitado'],
        terminos: ['resurrección', 'resurreccion', 'sepulcro', 'vacío', 'vacio', 'pascua', 'resucitado', 'magdalena'],
        terminosClave: ['resurreccion', 'sepulcro', 'pascua'],
        minimoCoincidencias: 1,
        resaltar: 'sepulcro - resucitado - María Magdalena',
        referencias: [
            ...crearRangoReferenciasBusquedaSemantica('Evangelio según San Mateo', 28, 1, 10),
            ...crearRangoReferenciasBusquedaSemantica('Evangelio según San Lucas', 24, 1, 12),
            ...crearRangoReferenciasBusquedaSemantica('Evangelio según San Juan', 20, 1, 18)
        ]
    },
    {
        id: 'pentecostes',
        titulo: 'Pentecostés',
        consultas: ['Pentecostés', 'Venida del Espíritu Santo', 'Lenguas de fuego', 'Los discípulos reciben el Espíritu'],
        terminos: ['pentecostés', 'pentecostes', 'espíritu', 'espiritu', 'fuego', 'lenguas', 'viento'],
        terminosClave: ['pentecostes', 'fuego'],
        minimoCoincidencias: 1,
        resaltar: 'Espíritu Santo - fuego - lenguas',
        referencias: crearRangoReferenciasBusquedaSemantica('Hechos de los Apóstoles', 2, 1, 13)
    },
    {
        id: 'conversion_pablo',
        titulo: 'Conversión de San Pablo',
        consultas: ['Conversión de San Pablo', 'Camino a Damasco', 'Saulo cae del caballo', 'Saulo por qué me persigues'],
        terminos: ['conversión', 'conversion', 'pablo', 'saulo', 'damasco', 'perseguir', 'luz'],
        terminosClave: ['conversion', 'saulo', 'damasco'],
        minimoCoincidencias: 1,
        resaltar: 'Saulo - Damasco - luz - Jesús',
        referencias: crearRangoReferenciasBusquedaSemantica('Hechos de los Apóstoles', 9, 1, 19)
    }
];

function obtenerTokensBusquedaSemantica(termino) {
    return [...new Set(extraerPalabras(normalizarTexto(String(termino || '')))
        .map(token => token.trim())
        .filter(token => token.length >= 3 && !PALABRAS_VACIAS_BUSQUEDA_SEMANTICA.has(token)))];
}

function normalizarListaBusquedaSemantica(valores) {
    return (valores || [])
        .map(valor => normalizarTexto(normalizarTerminoBusqueda(valor)))
        .filter(Boolean);
}

function calcularPuntajeConceptoBusquedaSemantica(concepto, terminoNormalizado, tokensConsulta) {
    if (!terminoNormalizado) return 0;

    const consultas = normalizarListaBusquedaSemantica(concepto.consultas);
    const terminos = new Set(normalizarListaBusquedaSemantica(concepto.terminos));
    const terminosClave = new Set(normalizarListaBusquedaSemantica(concepto.terminosClave));
    const tokens = tokensConsulta.length > 0 ? tokensConsulta : obtenerTokensBusquedaSemantica(terminoNormalizado);

    const puntajeAlias = consultas.reduce((mejor, consulta) => {
        const permiteCoincidenciaParcial = tokens.length > 1 || terminosClave.has(terminoNormalizado);
        if (terminoNormalizado === consulta) return Math.max(mejor, 140);
        if (permiteCoincidenciaParcial && terminoNormalizado.length >= 6 && consulta.includes(terminoNormalizado)) return Math.max(mejor, 118);
        if (consulta.length >= 6 && terminoNormalizado.includes(consulta)) return Math.max(mejor, 110);
        return mejor;
    }, 0);

    const coincidencias = tokens.filter(token => terminos.has(token));
    const tieneClave = coincidencias.some(token => terminosClave.has(token));
    const minimo = concepto.minimoCoincidencias ?? 2;
    const cubreConsulta = tokens.length > 0 && coincidencias.length === tokens.length;
    const puntajeTokens = coincidencias.length >= minimo && (tieneClave || (tokens.length > 1 && cubreConsulta))
        ? 70 + (coincidencias.length * 10) + (tieneClave ? 12 : 0)
        : 0;

    return Math.max(puntajeAlias, puntajeTokens);
}

function obtenerConceptosCoincidentesBusquedaSemantica(termino) {
    const terminoNormalizado = normalizarTexto(normalizarTerminoBusqueda(termino));
    const tokensConsulta = obtenerTokensBusquedaSemantica(terminoNormalizado);

    return CONCEPTOS_BUSQUEDA_SEMANTICA_BIBLICA
        .map(concepto => ({
            ...concepto,
            puntaje: calcularPuntajeConceptoBusquedaSemantica(concepto, terminoNormalizado, tokensConsulta)
        }))
        .filter(concepto => concepto.puntaje > 0)
        .sort((a, b) => b.puntaje - a.puntaje || a.titulo.localeCompare(b.titulo, 'es'));
}

function obtenerResultadosBusquedaSemantica(termino, limite = 36) {
    if (!datosBibliaCargados) return [];

    const resultados = new Map();
    const conceptos = obtenerConceptosCoincidentesBusquedaSemantica(termino);

    conceptos.forEach((concepto, indiceConcepto) => {
        concepto.referencias.forEach((referencia, indiceReferencia) => {
            const [libro, capitulo, versiculo] = referencia;
            if (!referenciaBiblicaDisponible(libro, capitulo, versiculo)) return;

            const clave = obtenerClaveReferenciaRelacionada(libro, capitulo, versiculo);
            const puntaje = concepto.puntaje - (indiceConcepto * 8) - (indiceReferencia * 0.05);
            const existente = resultados.get(clave);
            if (existente && existente.puntajeBusquedaSemantica >= puntaje) return;

            resultados.set(clave, {
                libro,
                capitulo: Number(capitulo),
                versiculo: Number(versiculo),
                texto: obtenerTextoReferenciaBiblica(libro, capitulo, versiculo),
                coincidenciaSemantica: true,
                motivoBusquedaSemantica: `Coincidencia semántica: ${concepto.titulo}`,
                terminoResaltadoSemantico: concepto.resaltar || concepto.titulo,
                puntajeBusquedaSemantica: puntaje
            });
        });
    });

    return [...resultados.values()]
        .sort(compararResultadosBusquedaVersiculos)
        .slice(0, limite);
}

function compararResultadosBusquedaVersiculos(a, b) {
    const puntajeA = a.puntajeBusquedaSemantica ?? 0;
    const puntajeB = b.puntajeBusquedaSemantica ?? 0;
    if (puntajeA !== puntajeB) return puntajeB - puntajeA;
    return compararFavoritosPorOrdenBiblico(a, b);
}

function coincideTextoBusqueda(texto, consulta) {
    if (!consulta) return false;

    const textoNormalizado = normalizarTexto(String(texto || ''));

    if (consulta instanceof RegExp) {
        return consulta.test(textoNormalizado);
    }

    if (!Array.isArray(consulta.regexes) || consulta.regexes.length === 0) return false;

    return consulta.requiereTodos
        ? consulta.regexes.every(regex => regex.test(textoNormalizado))
        : consulta.regexes[0].test(textoNormalizado);
}

function obtenerPrimeraCoincidenciaBusqueda(textoNormalizado, termino) {
    const consulta = crearRegexBusqueda(termino);
    if (!consulta) return { indice: -1, longitud: 0 };

    return consulta.regexes.reduce((mejor, regex) => {
        const match = regex.exec(textoNormalizado);
        if (!match) return mejor;

        if (mejor.indice === -1 || match.index < mejor.indice) {
            return {
                indice: match.index,
                longitud: match[0].length
            };
        }

        return mejor;
    }, { indice: -1, longitud: 0 });
}

function obtenerFragmentoBusqueda(texto, termino, maximo = 180) {
    const textoLimpio = String(texto || '').trim();
    if (!textoLimpio) return '';
    if (textoLimpio.length <= maximo) return textoLimpio;

    const textoNormalizado = normalizarTexto(textoLimpio);
    const { indice: indiceCoincidencia, longitud: longitudCoincidencia } = obtenerPrimeraCoincidenciaBusqueda(textoNormalizado, termino);

    if (indiceCoincidencia === -1) {
        return truncarTextoFavorito(textoLimpio, maximo);
    }

    const margen = Math.max(40, Math.floor((maximo - longitudCoincidencia) / 2));
    const inicio = Math.max(0, indiceCoincidencia - margen);
    const fin = Math.min(textoLimpio.length, indiceCoincidencia + longitudCoincidencia + margen);
    let fragmento = textoLimpio.slice(inicio, fin).trim();

    if (inicio > 0) fragmento = `…${fragmento}`;
    if (fin < textoLimpio.length) fragmento = `${fragmento}…`;

    return fragmento;
}

function formatearReferenciaResultadoBusqueda(item) {
    if (item.prefacio) return formatearReferenciaPrefacio(item.libro, item.capitulo);

    if (Number.isFinite(item.versiculoHasta) && item.versiculoHasta > item.versiculo) {
        return `${item.libro} ${item.capitulo},${item.versiculo}-${item.versiculoHasta}`;
    }

    return item.tipoFavorito === 'tradicion'
        ? formatearReferenciaComentarioTradicion(item.libro, item.capitulo, item.versiculo)
        : formatearReferenciaCompartida(item.libro, item.capitulo, item.versiculo);
}

function configurarTarjetaResultadoBusqueda(tarjeta, onOpen) {
    tarjeta.setAttribute('role', 'button');
    tarjeta.tabIndex = 0;
    tarjeta.addEventListener('click', onOpen);
    tarjeta.addEventListener('keydown', (event) => {
        if (event.target !== tarjeta) return;
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onOpen();
        }
    });
}

function crearTarjetaResultadoBusquedaVersiculo(item, terminoBusqueda = '') {
    const favorito = esFavoritoVersiculo(item.libro, item.capitulo, item.versiculo);
    const accionFavorito = favorito ? 'Quitar de favoritos' : 'Agregar a favoritos';
    const identificadorFavorito = obtenerIdentificadorFavoritoVersiculo(item.libro, item.capitulo, item.versiculo);
    const referencia = formatearReferenciaCompartida(item.libro, item.capitulo, item.versiculo);
    const tarjeta = document.createElement('div');
    const terminoResaltado = item.terminoResaltadoSemantico || terminoBusqueda;
    const texto = renderizarTextoBusquedaResaltadoHtml(item.texto, terminoResaltado);
    const metaSemantica = item.coincidenciaSemantica && item.motivoBusquedaSemantica
        ? `<p class="resultado-busqueda-meta resultado-busqueda-meta-semantica">${escapeHtml(item.motivoBusquedaSemantica)}</p>`
        : '';

    tarjeta.className = 'resultado-busqueda-item';
    tarjeta.innerHTML = `
        <div class="resultado-busqueda-ref-row">
            <div class="resultado-busqueda-ref-main">
                <div class="resultado-busqueda-ref-line">
                    <i class="fas fa-bible resultado-busqueda-icono" aria-hidden="true"></i>
                    <div class="resultado-busqueda-ref">${escapeHtml(referencia)}</div>
                </div>
                ${metaSemantica}
            </div>
            <div class="resultado-busqueda-ref-tools">
                <button
                    type="button"
                    data-favorito-versiculo="${identificadorFavorito}"
                    class="resultado-busqueda-fav estrella-fav ${favorito ? 'activa' : ''}"
                    title="${accionFavorito}"
                    aria-label="${accionFavorito} ${escapeHtml(referencia)}"
                    aria-pressed="${favorito ? 'true' : 'false'}">${favorito ? '★' : '☆'}</button>
                <span class="resultado-busqueda-numero">${item.numeroResultado}</span>
            </div>
        </div>
        <div class="resultado-busqueda-texto resultado-busqueda-texto-completo">${texto}</div>
    `;

    configurarTarjetaResultadoBusqueda(
        tarjeta,
        () => irAVersiculo(item.libro, item.capitulo, item.versiculo, 'busqueda', terminoResaltado)
    );

    const botonFavorito = tarjeta.querySelector('[data-favorito-versiculo]');
    botonFavorito?.addEventListener('click', (event) => {
        event.stopPropagation();
        toggleFavoritoVersiculo(item.libro, item.capitulo, item.versiculo);
    });

    return tarjeta;
}

function crearTarjetaResultadoBusquedaAnotacion(item, opciones, terminoBusqueda = '') {
    const favorito = esFavoritoComentario(item.libro, item.capitulo, item.versiculo, item.tipoFavorito, item.idx);
    const accionFavorito = favorito ? 'Quitar de favoritos' : 'Agregar a favoritos';
    const identificadorFavorito = obtenerIdentificadorFavoritoComentario(item.libro, item.capitulo, item.versiculo, item.tipoFavorito, item.idx);
    const referencia = formatearReferenciaResultadoBusqueda(item);
    const etiquetaAccesible = opciones.etiquetaAccesible || 'anotación';
    const tarjeta = document.createElement('div');
    const textoResaltado = renderizarTextoBusquedaResaltadoHtml(item.fragmento || item.texto, terminoBusqueda, { preservarSaltos: true });
    const texto = opciones.citar ? `"${textoResaltado}"` : textoResaltado;
    const permiteEliminarNota = opciones.permiteEliminar && item.tipoFavorito === 'personal' && Number.isInteger(item.idx);
    const botonEliminarHtml = permiteEliminarNota
        ? `
                <button
                    type="button"
                    data-eliminar-nota-busqueda="${identificadorFavorito}"
                    class="resultado-busqueda-delete"
                    title="Eliminar nota"
                    aria-label="Eliminar nota de ${escapeHtml(referencia)}"><i class="fas fa-trash-alt" aria-hidden="true"></i></button>`
        : '';

    tarjeta.className = 'resultado-busqueda-item';
    tarjeta.innerHTML = `
        <div class="resultado-busqueda-ref-row">
            <div class="resultado-busqueda-ref-main">
                <div class="resultado-busqueda-ref-line">
                    <i class="fas ${opciones.icono} resultado-busqueda-icono" aria-hidden="true"></i>
                    <div class="resultado-busqueda-ref">${escapeHtml(referencia)}</div>
                </div>
                ${opciones.meta ? `<p class="resultado-busqueda-meta">${escapeHtml(opciones.meta)}</p>` : ''}
            </div>
            <div class="resultado-busqueda-ref-tools">
                <div class="resultado-busqueda-acciones">
                    <button
                        type="button"
                        data-favorito-comentario="${identificadorFavorito}"
                        class="resultado-busqueda-fav estrella-fav-comentario ${favorito ? 'activa' : ''}"
                        title="${accionFavorito}"
                        aria-label="${accionFavorito} ${etiquetaAccesible} de ${escapeHtml(referencia)}"
                        aria-pressed="${favorito ? 'true' : 'false'}"><i class="fas fa-star"></i></button>
                    ${botonEliminarHtml}
                </div>
                <span class="resultado-busqueda-numero">${item.numeroResultado}</span>
            </div>
        </div>
        <div class="resultado-busqueda-texto">${texto}</div>
    `;

    configurarTarjetaResultadoBusqueda(
        tarjeta,
        () => abrirFavoritoAnotacion(
            item.libro,
            item.capitulo,
            item.versiculo,
            item.tipoFavorito,
            item.idx,
            {
                origen: 'busqueda',
                terminoBusqueda
            }
        )
    );

    const botonFavorito = tarjeta.querySelector('[data-favorito-comentario]');
    botonFavorito?.addEventListener('click', (event) => {
        event.stopPropagation();
        toggleFavoritoComentario(item.libro, item.capitulo, item.versiculo, item.tipoFavorito, item.idx);
    });

    const botonEliminar = tarjeta.querySelector('[data-eliminar-nota-busqueda]');
    botonEliminar?.addEventListener('click', (event) => {
        event.stopPropagation();
        eliminarNota(item.libro, item.capitulo, item.versiculo, item.idx);
    });

    return tarjeta;
}

function crearTarjetaResultadoBusquedaComentario(item, terminoBusqueda = '') {
    return crearTarjetaResultadoBusquedaAnotacion(item, {
        icono: 'fa-comment-dots',
        etiquetaAccesible: 'comentario',
        meta: item.autor || '',
        citar: true
    }, terminoBusqueda);
}

function crearTarjetaResultadoBusquedaNota(item, terminoBusqueda = '') {
    return crearTarjetaResultadoBusquedaAnotacion(item, {
        icono: 'fa-pen',
        etiquetaAccesible: 'nota',
        meta: obtenerMetaNotaPersonal(item),
        citar: false,
        permiteEliminar: true
    }, terminoBusqueda);
}
function renderizarResultadosBusqueda(contenedor, resultados, termino = '', filtro = filtroLibroBusquedaActual) {
    const terminoNormalizado = normalizarTerminoBusqueda(termino);
    const valorFiltro = normalizarFiltroLibroBusqueda(filtro);
    const etiquetaFiltro = obtenerEtiquetaFiltroLibroBusqueda(valorFiltro);
    const mensajeVersiculos = terminoNormalizado
        ? 'No hubo versículos que coincidan en esta búsqueda.'
        : 'Escribí una palabra o frase para buscar versículos.';
    const mensajeCampoSemantico = terminoNormalizado
        ? 'No hubo pasajes sugeridos por campo semántico.'
        : 'Escribí una frase o tema bíblico para ver sugerencias semánticas.';
    const mensajeComentarios = terminoNormalizado
        ? 'No hubo comentarios que coincidan en esta búsqueda.'
        : 'Escribí una palabra o frase para buscar comentarios.';
    const mensajeNotas = terminoNormalizado
        ? 'No hubo notas que coincidan en esta búsqueda.'
        : valorFiltro === FILTRO_BUSQUEDA_TODOS
            ? 'Todavía no guardaste notas en toda la Biblia.'
            : `Todavía no guardaste notas en ${escapeHtml(etiquetaFiltro)}.`;

    estadoSeccionesBusqueda = {
        versiculos: false,
        campoSemantico: false,
        comentarios: false,
        notas: !terminoNormalizado
    };

    contenedor.classList.add('busqueda-con-resultados');
    contenedor.innerHTML = '';
    let haySeccionesVisibles = false;

    haySeccionesVisibles = agregarSeccionPanelSiTieneItems(
        contenedor,
        () => crearSeccionBusqueda(
            'versiculos',
            'Versículos',
            'fa-bible',
            resultados.versiculos,
            item => crearTarjetaResultadoBusquedaVersiculo(item, terminoNormalizado),
            mensajeVersiculos
        ),
        resultados.versiculos
    ) || haySeccionesVisibles;

    haySeccionesVisibles = agregarSeccionPanelSiTieneItems(
        contenedor,
        () => crearSeccionBusqueda(
            'campoSemantico',
            'Campo semántico',
            'fa-link',
            resultados.campoSemantico,
            item => crearTarjetaResultadoBusquedaVersiculo(item, terminoNormalizado),
            mensajeCampoSemantico
        ),
        resultados.campoSemantico
    ) || haySeccionesVisibles;

    haySeccionesVisibles = agregarSeccionPanelSiTieneItems(
        contenedor,
        () => crearSeccionBusqueda(
            'comentarios',
            'Comentarios',
            'fa-comment-dots',
            resultados.comentarios,
            item => crearTarjetaResultadoBusquedaComentario(item, terminoNormalizado),
            mensajeComentarios
        ),
        resultados.comentarios
    ) || haySeccionesVisibles;

    haySeccionesVisibles = agregarSeccionPanelSiTieneItems(
        contenedor,
        () => crearSeccionBusqueda(
            'notas',
            'Notas',
            'fa-pen',
            resultados.notas,
            item => crearTarjetaResultadoBusquedaNota(item, terminoNormalizado),
            mensajeNotas
        ),
        resultados.notas
    ) || haySeccionesVisibles;

    if (!haySeccionesVisibles) {
        contenedor.classList.remove('busqueda-con-resultados');
        contenedor.innerHTML = renderizarEstadoBusquedaVacio(terminoNormalizado, filtro);
        const bloqueBusquedasRecientes = crearBloqueBusquedasRecientes();
        if (bloqueBusquedasRecientes) {
            contenedor.appendChild(bloqueBusquedasRecientes);
        }
    }
}

function construirIndiceBusqueda() {
    indiceBusqueda = [];
    for (let libro in bibleContent) {
        for (let cap in bibleContent[libro]) {
            for (let ver in bibleContent[libro][cap]) {
                const versiculo = parseFloat(ver);
                if (!esVersiculoLeible(versiculo)) continue;
                indiceBusqueda.push({
                    libro,
                    capitulo: parseInt(cap, 10),
                    versiculo,
                    texto: bibleContent[libro][cap][ver]
                });
            }
        }
    }
}

function buscarVersiculos(termino) {
    const regex = crearRegexBusqueda(termino);
    if (!regex) return [];

    return indiceBusqueda
        .filter(item => coincideTextoBusqueda(item.texto, regex))
        .sort(compararFavoritosPorOrdenBiblico);
}

function buscarCampoSemantico(termino) {
    return obtenerResultadosBusquedaSemantica(termino);
}


function buscarComentarios(termino) {
    const regex = crearRegexBusqueda(termino);
    if (!regex) return [];

    const resultados = [];

    Object.entries(comentariosDB).forEach(([clave, comentarios]) => {
        if (clave === '__ranges' || !Array.isArray(comentarios) || comentarios.length === 0) return;

        if (clave.endsWith('_prefacio')) {
            const matchPrefacio = clave.match(/^(.*?)(?:_(\d+))?_prefacio$/);
            if (!matchPrefacio) return;

            const libro = matchPrefacio[1];
            const capitulo = parseInt(matchPrefacio[2] || '0', 10);
            comentarios.forEach((comentario, idx) => {
                if (!coincideTextoBusqueda(comentario?.texto, regex)) return;
                resultados.push({
                    libro,
                    capitulo,
                    versiculo: 0,
                    idx,
                    prefacio: true,
                    tipoFavorito: 'tradicion',
                    autor: comentario.autor || 'Tradición',
                    texto: comentario.texto || '',
                    fragmento: obtenerFragmentoBusqueda(comentario.texto, termino)
                });
            });
            return;
        }

        const partes = clave.split('_');
        if (partes.length < 3) return;

        const versiculoClave = partes.pop();
        const capitulo = parseInt(partes.pop(), 10);
        const libro = partes.join('_');
        if (!libro || !Number.isFinite(capitulo)) return;

        let versiculo = parseFloat(versiculoClave);
        let versiculoHasta = null;

        if (versiculoClave.includes('-')) {
            const [desde, hasta] = versiculoClave.split('-').map(valor => parseFloat(valor));
            versiculo = desde;
            versiculoHasta = hasta;
        }

        if (!Number.isFinite(versiculo)) return;
        if (!esReferenciaBuscableEnBusqueda(capitulo, versiculo)) return;
        if (Number.isFinite(versiculoHasta) && !esVersiculoLeible(versiculoHasta)) return;

        comentarios.forEach((comentario, idx) => {
            if (!coincideTextoBusqueda(comentario?.texto, regex)) return;
            resultados.push({
                libro,
                capitulo,
                versiculo,
                versiculoHasta,
                idx,
                tipoFavorito: 'tradicion',
                autor: comentario.autor || 'Tradición',
                texto: comentario.texto || '',
                fragmento: obtenerFragmentoBusqueda(comentario.texto, termino)
            });
        });
    });

    return resultados.sort(compararFavoritosPorOrdenBiblico);
}

function buscarNotas(termino, incluirTodasSiEstaVacio = false) {
    const terminoNormalizado = normalizarTerminoBusqueda(termino);
    const regex = crearRegexBusqueda(termino);
    if (!regex && !incluirTodasSiEstaVacio) return [];

    const resultados = [];

    Object.entries(notasPersonales).forEach(([clave, notas]) => {
        if (!Array.isArray(notas) || notas.length === 0) return;

        const partes = clave.split('_');
        if (partes.length < 3) return;

        const versiculo = parseFloat(partes.pop());
        const capitulo = parseInt(partes.pop(), 10);
        const libro = partes.join('_');

        if (!libro || !Number.isFinite(capitulo) || !Number.isFinite(versiculo)) return;
        if (!esReferenciaBuscableEnBusqueda(capitulo, versiculo)) return;

        notas.forEach((nota, idx) => {
            const textoNota = obtenerTextoNotaPersonal(nota);
            if (regex && !coincideTextoBusqueda(textoNota, regex)) return;
            resultados.push({
                libro,
                capitulo,
                versiculo,
                idx,
                tipoFavorito: 'personal',
                fecha: nota?.fecha || '',
                fechaEditada: nota?.fechaEditada || '',
                texto: textoNota,
                fragmento: obtenerFragmentoBusqueda(textoNota, terminoNormalizado)
            });
        });
    });

    return resultados.sort(compararFavoritosPorOrdenBiblico);
}

function buscarResultadosBusqueda(termino, filtro = filtroLibroBusquedaActual) {
    const terminoNormalizado = normalizarTerminoBusqueda(termino);
    const mostrarTodasLasNotas = !terminoNormalizado;
    const resultados = {
        versiculos: terminoNormalizado ? aplicarFiltroLibroBusqueda(buscarVersiculos(terminoNormalizado), filtro) : [],
        campoSemantico: terminoNormalizado ? aplicarFiltroLibroBusqueda(buscarCampoSemantico(terminoNormalizado), filtro) : [],
        comentarios: terminoNormalizado ? aplicarFiltroLibroBusqueda(buscarComentarios(terminoNormalizado), filtro) : [],
        notas: aplicarFiltroLibroBusqueda(buscarNotas(terminoNormalizado, mostrarTodasLasNotas), filtro)
    };

    let numeroResultado = 1;
    ['versiculos', 'campoSemantico', 'comentarios', 'notas'].forEach(clave => {
        resultados[clave].forEach(item => {
            item.numeroResultado = numeroResultado++;
        });
    });

    resultados.total = numeroResultado - 1;
    resultados.totalCampoSemantico = resultados.campoSemantico.length;
    resultados.totalTextual = resultados.versiculos.length + resultados.comentarios.length + resultados.notas.length;
    resultados.modoNotasSinTermino = mostrarTodasLasNotas;
    return resultados;
}

async function mostrarResultadosBusqueda(termino) {
    const terminoNormalizado = normalizarTerminoBusqueda(termino);
    if (terminoNormalizado) {
        const bibliaLista = await asegurarBibliaCargada({
            mostrar: false,
            mensaje: 'Cargando la Palabra para buscar...'
        });
        if (!bibliaLista) return;
        await asegurarComentariosCargados({ silencioso: true });
    }

    const contenedor = document.getElementById('contenido-busqueda');
    const contador = document.getElementById('contador-busqueda');
    filtroLibroBusquedaActual = normalizarFiltroLibroBusqueda(document.getElementById('busqueda-filtro-libro')?.value || filtroLibroBusquedaActual);
    sincronizarSelectorFiltroLibroBusqueda();
    const resultados = buscarResultadosBusqueda(terminoNormalizado, filtroLibroBusquedaActual);
    terminoBusquedaActual = terminoNormalizado;
    if (terminoNormalizado) {
        registrarBusquedaReciente(terminoNormalizado, filtroLibroBusquedaActual);
    }

    sincronizarInputsBusqueda(terminoNormalizado);
    mostrarBuscadorMovil(false);

    // Cerrar otros paneles para reemplazarlos con el panel de búsqueda
    cerrarPanel('panel-comentarios');
    cerrarPanel('panel-favoritos');
    cerrarPanel('panel-concordancia');

    if (contador) {
        contador.textContent = obtenerTextoContadorBusqueda(
            terminoNormalizado,
            resultados.total,
            filtroLibroBusquedaActual,
            {
                modoNotasSinTermino: resultados.modoNotasSinTermino,
                totalCampoSemantico: resultados.totalCampoSemantico,
                totalTextual: resultados.totalTextual
            }
        );
    }

    if (contenedor) {
        if (!terminoNormalizado || resultados.total > 0) {
            renderizarResultadosBusqueda(contenedor, resultados, terminoNormalizado, filtroLibroBusquedaActual);
        } else {
            actualizarVistaBusquedaSinResultados(terminoNormalizado, filtroLibroBusquedaActual);
        }
    }

    abrirPanelLateral('panel-busqueda');
    actualizarEstadoControlesBusqueda();
}

function limpiarBusqueda(cerrarPanelResultados = false) {
    terminoBusquedaActual = '';
    filtroLibroBusquedaActual = FILTRO_BUSQUEDA_TODOS;
    obtenerInputsBusquedaDisponibles().forEach(input => {
        input.value = '';
    });
    sincronizarSelectorFiltroLibroBusqueda();

    const contador = document.getElementById('contador-busqueda');

    if (contador) {
        contador.textContent = obtenerTextoContadorBusqueda('', 0, filtroLibroBusquedaActual);
    }

    actualizarVistaBusquedaSinResultados('', filtroLibroBusquedaActual);

    if (cerrarPanelResultados) {
        cerrarPanel('panel-busqueda');
    }

    actualizarEstadoControlesBusqueda();
}

// --------------------------------------------------------------
// 8. COMPARTIR
// --------------------------------------------------------------
let contextoModalCompartirVersiculo = null;
let accionTarjetaVersiculoEnCurso = false;
let contextoModalCompartirImportableLumina = null;

async function compartirTexto(texto, titulo) {
    if (navigator.share) {
        try {
            await navigator.share({ title: titulo, text: texto });
        } catch (err) { console.log('Error al compartir:', err); }
    } else {
        await navigator.clipboard.writeText(texto);
        await mostrarAlertaLumina('Texto copiado', 'Texto copiado al portapapeles');
    }
}

function normalizarSlugTarjetaVersiculo(texto) {
    return String(texto || 'versiculo')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '') || 'versiculo';
}

function obtenerNombreArchivoTarjetaVersiculo(contexto = contextoModalCompartirVersiculo) {
    if (!contexto) return 'lumina_versiculo.png';

    const referencia = `${contexto.libro}_${contexto.capitulo}_${contexto.versiculo}`;
    return `lumina_${normalizarSlugTarjetaVersiculo(referencia)}.png`;
}

function trazarRectanguloRedondeado(ctx, x, y, width, height, radius) {
    const radio = Math.max(0, Math.min(radius, width / 2, height / 2));
    ctx.beginPath();
    ctx.moveTo(x + radio, y);
    ctx.lineTo(x + width - radio, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radio);
    ctx.lineTo(x + width, y + height - radio);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radio, y + height);
    ctx.lineTo(x + radio, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radio);
    ctx.lineTo(x, y + radio);
    ctx.quadraticCurveTo(x, y, x + radio, y);
    ctx.closePath();
}

function dividirPalabraTarjetaEnLineas(ctx, palabra, maxWidth) {
    const fragmentos = [];
    let fragmentoActual = '';

    for (const caracter of String(palabra || '')) {
        const candidato = `${fragmentoActual}${caracter}`;
        if (!fragmentoActual || ctx.measureText(candidato).width <= maxWidth) {
            fragmentoActual = candidato;
        } else {
            fragmentos.push(fragmentoActual);
            fragmentoActual = caracter;
        }
    }

    if (fragmentoActual) fragmentos.push(fragmentoActual);
    return fragmentos;
}

function dividirTextoTarjetaEnLineas(ctx, texto, maxWidth) {
    const palabras = String(texto || '').trim().split(/\s+/).filter(Boolean);
    if (palabras.length === 0) return [];

    const lineas = [];
    let lineaActual = '';

    palabras.forEach(palabra => {
        const fragmentos = ctx.measureText(palabra).width <= maxWidth
            ? [palabra]
            : dividirPalabraTarjetaEnLineas(ctx, palabra, maxWidth);

        fragmentos.forEach(fragmento => {
            if (!lineaActual) {
                lineaActual = fragmento;
                return;
            }

            const candidata = `${lineaActual} ${fragmento}`;
            if (ctx.measureText(candidata).width <= maxWidth) {
                lineaActual = candidata;
            } else {
                lineas.push(lineaActual);
                lineaActual = fragmento;
            }
        });
    });

    if (lineaActual) lineas.push(lineaActual);
    return lineas;
}

function obtenerMetricasTarjetaVersiculo(width, height) {
    const escala = width / 1080;
    const margen = Math.round(width * 0.06);
    const panelX = margen;
    const panelY = margen;
    const panelW = width - margen * 2;
    const panelH = height - margen * 2;
    const cajaTextoY = panelY + Math.round(272 * escala);
    const cajaTextoH = Math.max(Math.round(260 * escala), panelH - Math.round(510 * escala));
    const maxTextWidth = panelW - Math.round(180 * escala);

    return {
        escala,
        margen,
        panelX,
        panelY,
        panelW,
        panelH,
        radio: Math.round(width * 0.045),
        cajaTextoY,
        cajaTextoH,
        maxTextWidth: Math.max(Math.round(width * 0.48), maxTextWidth),
        pieY: panelY + panelH - Math.round(188 * escala)
    };
}

function calcularTipografiaTarjetaVersiculo(ctx, texto, maxWidth, fontSize) {
    const lineHeight = Math.round(fontSize * (fontSize <= 34 ? 1.28 : 1.32));
    ctx.font = `italic 600 ${fontSize}px Georgia, serif`;

    return {
        fontSize,
        lineHeight,
        lineas: dividirTextoTarjetaEnLineas(ctx, texto, maxWidth)
    };
}

function resolverTipografiaTarjetaVersiculo(ctx, texto, maxWidth, maxHeight, opciones = {}) {
    const escala = opciones.escala || 1;
    const fontMax = Math.round((opciones.fontMax || 76) * escala);
    const fontMin = Math.max(18, Math.round((opciones.fontMin || 30) * escala));
    const paso = Math.max(1, Math.round((opciones.paso || 2) * escala));

    for (let fontSize = fontMax; fontSize >= fontMin; fontSize -= paso) {
        const tipografia = calcularTipografiaTarjetaVersiculo(ctx, texto, maxWidth, fontSize);

        if ((tipografia.lineas.length * tipografia.lineHeight) <= maxHeight) {
            return { ...tipografia, cabeCompleto: true };
        }
    }

    const tipografiaMinima = calcularTipografiaTarjetaVersiculo(ctx, texto, maxWidth, fontMin);
    return { ...tipografiaMinima, cabeCompleto: (tipografiaMinima.lineas.length * tipografiaMinima.lineHeight) <= maxHeight };
}

function resolverLayoutTarjetaVersiculo(ctx, texto, width, alturaBase) {
    const escala = width / 1080;
    const altoBase = Math.round(alturaBase || width * 1.25);
    const altoMaximoComodo = Math.round(width * 2.1);
    const fontMinComodo = 34;
    const fontMinAbsoluto = 24;
    const metricasBase = obtenerMetricasTarjetaVersiculo(width, altoBase);
    const tipografiaBase = resolverTipografiaTarjetaVersiculo(ctx, texto, metricasBase.maxTextWidth, metricasBase.cajaTextoH, {
        escala,
        fontMin: fontMinComodo
    });

    if (tipografiaBase.cabeCompleto) {
        return { width, height: altoBase, metricas: metricasBase, tipografia: tipografiaBase };
    }

    const fontComodo = Math.max(18, Math.round(fontMinComodo * escala));
    const tipografiaComoda = calcularTipografiaTarjetaVersiculo(ctx, texto, metricasBase.maxTextWidth, fontComodo);
    const altoTextoComodo = tipografiaComoda.lineas.length * tipografiaComoda.lineHeight;
    const altoSinCajaTexto = altoBase - metricasBase.cajaTextoH;
    const altoComodoNecesario = Math.ceil(altoTextoComodo + altoSinCajaTexto + Math.round(12 * escala));

    if (altoComodoNecesario <= altoMaximoComodo) {
        const height = Math.max(altoBase, altoComodoNecesario);
        const metricas = obtenerMetricasTarjetaVersiculo(width, height);
        const tipografia = resolverTipografiaTarjetaVersiculo(ctx, texto, metricas.maxTextWidth, metricas.cajaTextoH, {
            escala,
            fontMin: fontMinComodo
        });

        return { width, height, metricas, tipografia };
    }

    const metricasMaximas = obtenerMetricasTarjetaVersiculo(width, altoMaximoComodo);
    let tipografia = resolverTipografiaTarjetaVersiculo(ctx, texto, metricasMaximas.maxTextWidth, metricasMaximas.cajaTextoH, {
        escala,
        fontMin: fontMinAbsoluto
    });

    if (tipografia.cabeCompleto) {
        return { width, height: altoMaximoComodo, metricas: metricasMaximas, tipografia };
    }

    const altoTextoNecesario = tipografia.lineas.length * tipografia.lineHeight;
    const altoNecesario = Math.ceil(altoTextoNecesario + altoSinCajaTexto + Math.round(16 * escala));
    const height = Math.max(altoMaximoComodo, altoNecesario);
    const metricas = obtenerMetricasTarjetaVersiculo(width, height);
    tipografia = resolverTipografiaTarjetaVersiculo(ctx, texto, metricas.maxTextWidth, metricas.cajaTextoH, {
        escala,
        fontMin: fontMinAbsoluto
    });

    return { width, height, metricas, tipografia };
}

function dibujarTarjetaVersiculoEnCanvas(canvas, contexto, opciones = {}) {
    if (!canvas || !contexto) return false;

    const width = opciones.width || 1080;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;
    const layout = resolverLayoutTarjetaVersiculo(ctx, contexto.texto, width, opciones.height);
    const height = layout.height;
    const {
        escala,
        panelX,
        panelY,
        panelW,
        panelH,
        radio,
        cajaTextoY,
        cajaTextoH,
        pieY
    } = layout.metricas;

    canvas.width = width;
    canvas.height = height;

    ctx.clearRect(0, 0, width, height);

    const gradienteFondo = ctx.createLinearGradient(0, 0, width, height);
    gradienteFondo.addColorStop(0, '#fffaf0');
    gradienteFondo.addColorStop(0.45, '#f6edd7');
    gradienteFondo.addColorStop(1, '#ead7aa');
    ctx.fillStyle = gradienteFondo;
    ctx.fillRect(0, 0, width, height);

    const halo = ctx.createRadialGradient(width * 0.2, height * 0.08, 10, width * 0.2, height * 0.08, width * 0.75);
    halo.addColorStop(0, 'rgba(255,255,255,0.96)');
    halo.addColorStop(0.42, 'rgba(255,248,225,0.35)');
    halo.addColorStop(1, 'rgba(255,248,225,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, width, height);

    ctx.save();
    ctx.shadowColor = 'rgba(76, 52, 18, 0.16)';
    ctx.shadowBlur = Math.round(36 * escala);
    ctx.shadowOffsetY = Math.round(18 * escala);
    trazarRectanguloRedondeado(ctx, panelX, panelY, panelW, panelH, radio);
    ctx.fillStyle = 'rgba(255, 252, 245, 0.92)';
    ctx.fill();
    ctx.restore();

    const panelGradiente = ctx.createLinearGradient(panelX, panelY, panelX, panelY + panelH);
    panelGradiente.addColorStop(0, 'rgba(255,255,255,0.96)');
    panelGradiente.addColorStop(1, 'rgba(249,242,227,0.94)');
    trazarRectanguloRedondeado(ctx, panelX, panelY, panelW, panelH, radio);
    ctx.fillStyle = panelGradiente;
    ctx.fill();

    ctx.lineWidth = Math.max(2, Math.round(3 * escala));
    ctx.strokeStyle = 'rgba(184, 134, 11, 0.35)';
    const bordeInterior = Math.round(8 * escala);
    trazarRectanguloRedondeado(ctx, panelX + bordeInterior, panelY + bordeInterior, panelW - bordeInterior * 2, panelH - bordeInterior * 2, radio - bordeInterior);
    ctx.stroke();

    ctx.fillStyle = 'rgba(184, 134, 11, 0.18)';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.font = `italic ${Math.round(160 * escala)}px Georgia, serif`;
    ctx.fillText('“', panelX + Math.round(58 * escala), panelY + Math.round(170 * escala));
    ctx.textAlign = 'right';
    ctx.fillText('”', panelX + panelW - Math.round(60 * escala), panelY + panelH - Math.round(54 * escala));

    const pastillaY = panelY + Math.round(58 * escala);
    ctx.textAlign = 'center';
    ctx.font = `600 ${Math.round(28 * escala)}px "Segoe UI", sans-serif`;
    const altoPastilla = Math.round(56 * escala);
    const anchoPastilla = Math.max(Math.round(192 * escala), Math.ceil(ctx.measureText('Lumina').width) + Math.round(96 * escala));
    const pastillaX = (width - anchoPastilla) / 2;
    trazarRectanguloRedondeado(ctx, pastillaX, pastillaY, anchoPastilla, altoPastilla, altoPastilla / 2);
    ctx.fillStyle = 'rgba(184, 134, 11, 0.12)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(184, 134, 11, 0.26)';
    ctx.lineWidth = Math.max(1, Math.round(2 * escala));
    ctx.stroke();
    ctx.fillStyle = '#9a6a00';
    ctx.textBaseline = 'middle';
    ctx.fillText('Lumina', width / 2, pastillaY + altoPastilla / 2 + Math.round(2 * escala));

    const referencia = contexto.referencia || formatearReferenciaCompartida(contexto.libro, contexto.capitulo, contexto.versiculo);
    ctx.font = `600 ${Math.round(34 * escala)}px "Segoe UI", sans-serif`;
    ctx.fillStyle = '#a67200';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(referencia, width / 2, panelY + Math.round(180 * escala));

    ctx.strokeStyle = 'rgba(184, 134, 11, 0.24)';
    ctx.lineWidth = Math.max(1, Math.round(2 * escala));
    ctx.beginPath();
    ctx.moveTo(panelX + Math.round(120 * escala), panelY + Math.round(218 * escala));
    ctx.lineTo(panelX + panelW - Math.round(120 * escala), panelY + Math.round(218 * escala));
    ctx.stroke();

    const tipografia = layout.tipografia;
    const altoBloque = tipografia.lineas.length * tipografia.lineHeight;
    let cursorY = cajaTextoY + Math.max(0, (cajaTextoH - altoBloque) / 2);

    ctx.font = `italic 600 ${tipografia.fontSize}px Georgia, serif`;
    ctx.fillStyle = '#2c2118';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';

    tipografia.lineas.forEach(linea => {
        ctx.fillText(linea, width / 2, cursorY);
        cursorY += tipografia.lineHeight;
    });

    ctx.strokeStyle = 'rgba(184, 134, 11, 0.28)';
    ctx.lineWidth = Math.max(1, Math.round(2 * escala));
    ctx.beginPath();
    ctx.moveTo(panelX + Math.round(180 * escala), pieY);
    ctx.lineTo(panelX + panelW - Math.round(180 * escala), pieY);
    ctx.stroke();

    ctx.font = `600 ${Math.round(26 * escala)}px "Segoe UI", sans-serif`;
    ctx.fillStyle = '#7b5b2a';
    ctx.textAlign = 'center';
    ctx.fillText('La Tradición Iluminando la Palabra', width / 2, pieY + Math.round(56 * escala));

    ctx.font = `500 ${Math.round(22 * escala)}px "Segoe UI", sans-serif`;
    ctx.fillStyle = 'rgba(78, 59, 29, 0.72)';

    return true;
}

function actualizarEstadoModalCompartirVersiculo() {
    const botones = [
        document.getElementById('btn-compartir-texto-versiculo'),
        document.getElementById('btn-compartir-tarjeta-versiculo'),
        document.getElementById('btn-descargar-tarjeta-versiculo')
    ].filter(Boolean);

    botones.forEach(boton => {
        boton.disabled = accionTarjetaVersiculoEnCurso;
        boton.classList.toggle('opacity-60', accionTarjetaVersiculoEnCurso);
        boton.classList.toggle('cursor-not-allowed', accionTarjetaVersiculoEnCurso);
    });
}

function renderizarModalCompartirVersiculo() {
    if (!contextoModalCompartirVersiculo) return;

    const modal = document.getElementById('modal-compartir-versiculo');
    const canvas = document.getElementById('canvas-compartir-versiculo');
    const referencia = document.getElementById('compartir-versiculo-referencia');
    const texto = document.getElementById('compartir-versiculo-texto');
    if (!modal || !canvas || !referencia || !texto) return;

    referencia.textContent = contextoModalCompartirVersiculo.referencia;
    texto.textContent = contextoModalCompartirVersiculo.texto;
    dibujarTarjetaVersiculoEnCanvas(canvas, contextoModalCompartirVersiculo, {
        width: 1080,
        height: 1350
    });

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    actualizarEstadoModalCompartirVersiculo();
}

function abrirModalCompartirVersiculo(libro, capitulo, versiculo, texto) {
    const textoLimpio = String(texto || '').trim();
    if (!textoLimpio) {
        lanzarToast('No encontramos el texto del versículo para compartir');
        return;
    }

    contextoModalCompartirVersiculo = {
        libro,
        capitulo,
        versiculo,
        texto: textoLimpio,
        referencia: formatearReferenciaCompartida(libro, capitulo, versiculo)
    };
    accionTarjetaVersiculoEnCurso = false;
    renderizarModalCompartirVersiculo();
}

function cerrarModalCompartirVersiculo() {
    const modal = document.getElementById('modal-compartir-versiculo');
    if (!modal) return;

    modal.classList.add('hidden');
    modal.classList.remove('flex');
    accionTarjetaVersiculoEnCurso = false;
    contextoModalCompartirVersiculo = null;
    actualizarEstadoModalCompartirVersiculo();
}

function compartirVersiculoComoTexto(libro, capitulo, versiculo, texto) {
    const referencia = formatearReferenciaCompartida(libro, capitulo, versiculo);
    const textoLimpio = String(texto || '').trim();
    const contenido = referencia
        ? `${textoLimpio} (${referencia})\n- Compartido desde Lumina`
        : `${textoLimpio}\n- Compartido desde Lumina`;
    compartirTexto(contenido, referencia ? `Versículo: ${referencia}` : 'Versículo compartido');
}

async function compartirVersiculoComoTextoDesdeModal() {
    if (!contextoModalCompartirVersiculo) return;

    const { libro, capitulo, versiculo, texto } = contextoModalCompartirVersiculo;
    cerrarModalCompartirVersiculo();
    await compartirVersiculoComoTexto(libro, capitulo, versiculo, texto);
}

async function obtenerBlobTarjetaVersiculoActual() {
    if (!contextoModalCompartirVersiculo) return null;

    const canvas = document.createElement('canvas');
    const ok = dibujarTarjetaVersiculoEnCanvas(canvas, contextoModalCompartirVersiculo, {
        width: 1080,
        height: 1350
    });
    if (!ok) return null;

    return new Promise(resolve => {
        canvas.toBlob(blob => resolve(blob), 'image/png');
    });
}

function descargarBlobCompartido(blob, nombreArchivo) {
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement('a');
    enlace.href = url;
    enlace.download = nombreArchivo;
    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1200);
}

async function intentarCompartirArchivoLumina(archivo, datos = {}) {
    if (!archivo || !navigator.share) return false;

    const puedeCompartirArchivo = !navigator.canShare || navigator.canShare({ files: [archivo] });
    if (!puedeCompartirArchivo) return false;

    const intentos = [
        {
            title: datos.title,
            text: datos.text,
            files: [archivo]
        },
        {
            title: datos.title,
            files: [archivo]
        },
        {
            files: [archivo]
        }
    ];

    for (const intento of intentos) {
        try {
            await navigator.share(intento);
            return true;
        } catch (error) {
            if (error?.name === 'AbortError') {
                throw error;
            }

            console.warn('No se pudo compartir archivo con este formato. Probamos otro.', error);
        }
    }

    return false;
}

async function compartirTarjetaVersiculo() {
    if (!contextoModalCompartirVersiculo || accionTarjetaVersiculoEnCurso) return;

    accionTarjetaVersiculoEnCurso = true;
    actualizarEstadoModalCompartirVersiculo();

    try {
        const blob = await obtenerBlobTarjetaVersiculoActual();
        if (!blob) {
            throw new Error('No se pudo generar el PNG');
        }

        const nombreArchivo = obtenerNombreArchivoTarjetaVersiculo();
        const archivo = typeof File !== 'undefined'
            ? new File([blob], nombreArchivo, { type: 'image/png' })
            : null;

        if (archivo) {
            try {
                const compartido = await intentarCompartirArchivoLumina(archivo, {
                    title: `Versículo: ${contextoModalCompartirVersiculo.referencia}`,
                    text: `${contextoModalCompartirVersiculo.referencia}\nCompartido desde Lumina`
                });

                if (compartido) {
                    lanzarToast('Tarjeta lista para compartir');
                    cerrarModalCompartirVersiculo();
                    return;
                }
            } catch (errorCompartir) {
                if (errorCompartir?.name === 'AbortError') {
                    return;
                }
                console.warn('No se pudo compartir el archivo directamente. Probamos con descarga.', errorCompartir);
            }
        }

        descargarBlobCompartido(blob, nombreArchivo);
        lanzarToast('Tu navegador descargó la tarjeta en PNG');
        cerrarModalCompartirVersiculo();
    } catch (error) {
        console.error('No se pudo compartir la tarjeta del versículo:', error);
        lanzarToast('No se pudo preparar la tarjeta para compartir');
    } finally {
        accionTarjetaVersiculoEnCurso = false;
        actualizarEstadoModalCompartirVersiculo();
    }
}

async function descargarTarjetaVersiculo() {
    if (!contextoModalCompartirVersiculo || accionTarjetaVersiculoEnCurso) return;

    accionTarjetaVersiculoEnCurso = true;
    actualizarEstadoModalCompartirVersiculo();

    try {
        const blob = await obtenerBlobTarjetaVersiculoActual();
        if (!blob) {
            throw new Error('No se pudo generar el PNG');
        }

        descargarBlobCompartido(blob, obtenerNombreArchivoTarjetaVersiculo());
        lanzarToast('Tarjeta descargada en PNG');
        cerrarModalCompartirVersiculo();
    } catch (error) {
        console.error('No se pudo descargar la tarjeta del versículo:', error);
        lanzarToast('No se pudo descargar la tarjeta');
    } finally {
        accionTarjetaVersiculoEnCurso = false;
        actualizarEstadoModalCompartirVersiculo();
    }
}

function escucharComentario(autor, texto, btn) {
    if (!navegadorSoportaLectura()) {
        avisarLecturaVozAltaNoDisponible();
        return;
    }

    // Si ya está reproduciendo este comentario, detener
    if (btnAudioActivo === btn && window.speechSynthesis.speaking) {
        detenerConRestauracion();
        return;
    }

    detenerConRestauracion({ limpiarCola: false, conservarTemporizador: true });

    const contenido = `Comentario de ${autor}. ${texto}`;
    const utterance = crearUtteranceLectura(contenido);

    btnAudioActivo = btn;
    if (btn) cambiarAIconoPausa(btn);

    utterance.onend = () => {
        limpiarMonitorReproduccion();
        if (btn) restaurarIconoParla(btn);
        btnAudioActivo = null;
    };

    utterance.onerror = () => {
        limpiarMonitorReproduccion();
        if (btn) restaurarIconoParla(btn);
        btnAudioActivo = null;
    };

    reproducirUtterance(utterance);
}

function escucharNota(texto, btn) {
    if (!navegadorSoportaLectura()) {
        avisarLecturaVozAltaNoDisponible();
        return;
    }

    // Si ya está reproduciendo esta nota, detener
    if (btnAudioActivo === btn && window.speechSynthesis.speaking) {
        detenerConRestauracion();
        return;
    }

    detenerConRestauracion({ limpiarCola: false, conservarTemporizador: true });

    const utterance = crearUtteranceLectura(texto);

    btnAudioActivo = btn;
    if (btn) cambiarAIconoPausa(btn);

    utterance.onend = () => {
        limpiarMonitorReproduccion();
        if (btn) restaurarIconoParla(btn);
        btnAudioActivo = null;
    };

    utterance.onerror = () => {
        limpiarMonitorReproduccion();
        if (btn) restaurarIconoParla(btn);
        btnAudioActivo = null;
    };

    reproducirUtterance(utterance);
}

function escucharPasajeLectio(btn) {
    if (!navegadorSoportaLectura()) {
        avisarLecturaVozAltaNoDisponible();
        return;
    }

    const tarjeta = document.getElementById('lectio-pasaje-card');
    const libro = tarjeta?.dataset.libro || '';
    const capitulo = Number(tarjeta?.dataset.capitulo);
    const desde = Number(tarjeta?.dataset.desde);
    const hasta = Number(tarjeta?.dataset.hasta);
    const pasaje = obtenerPasajeLectio(libro, capitulo, desde, hasta);
    if (!libro || pasaje.length === 0) {
        lanzarToast('Elegí un pasaje para escucharlo en la Lectio.');
        return;
    }

    if (btnAudioActivo === btn && window.speechSynthesis.speaking) {
        detenerConRestauracion();
        return;
    }

    detenerConRestauracion({ limpiarCola: false, conservarTemporizador: true });

    const referencia = formatearReferenciaLectio(libro, capitulo, desde, hasta);
    const contenido = `${referencia}. ${obtenerTextoPlanoPasajeLectio(libro, capitulo, desde, hasta)}`;
    const utterance = crearUtteranceLectura(contenido);

    btnAudioActivo = btn;
    if (btn) cambiarAIconoPausa(btn);

    utterance.onend = () => {
        limpiarMonitorReproduccion();
        if (btn) restaurarIconoParla(btn);
        btnAudioActivo = null;
    };

    utterance.onerror = () => {
        limpiarMonitorReproduccion();
        if (btn) restaurarIconoParla(btn);
        btnAudioActivo = null;
    };

    reproducirUtterance(utterance);
}

function compartirVersiculo(libro, capitulo, versiculo, texto) {
    abrirModalCompartirVersiculo(libro, capitulo, versiculo, texto);
}

function formatearReferenciaCompartida(libro, capitulo, versiculo) {
    const libroLimpio = String(libro || '').trim();
    const cap = Number(capitulo);
    const ver = Number(versiculo);

    if (Number.isFinite(cap) && cap > 0 && Number.isFinite(ver) && ver > 0) {
        return `${libroLimpio} ${capitulo},${versiculo}`;
    }

    if (Number.isFinite(cap) && cap > 0) {
        return `${libroLimpio} ${capitulo}`;
    }

    return libroLimpio;
}

function compartirColeccionComoTexto(coleccionId) {
    const coleccion = obtenerColeccionVersiculosPorId(coleccionId);
    if (!coleccion) {
        lanzarToast('No encontramos esa colección');
        return;
    }

    const versiculosOrdenados = obtenerVersiculosColeccionOrdenados(coleccion);

    if (versiculosOrdenados.length === 0) {
        lanzarToast('La colección está vacía');
        return;
    }

    const encabezado = `Colección: ${coleccion.nombre}`;
    const cuerpo = versiculosOrdenados
        .map(item => `${formatearReferenciaCompartida(item.libro, item.capitulo, item.versiculo)}\n${String(item.texto || '').trim()}`)
        .join('\n\n');
    const contenido = `${encabezado}\n\n${cuerpo}\n\n- Compartido desde Lumina`;
    compartirTexto(contenido, `Colección: ${coleccion.nombre}`);
}

async function copiarColeccionComoTexto(coleccionId) {
    const coleccion = obtenerColeccionVersiculosPorId(coleccionId);
    if (!coleccion) {
        lanzarToast('No encontramos esa colección');
        return;
    }

    const versiculosOrdenados = obtenerVersiculosColeccionOrdenados(coleccion);

    if (versiculosOrdenados.length === 0) {
        lanzarToast('La colección está vacía');
        return;
    }

    const encabezado = `Colección: ${coleccion.nombre}`;
    const cuerpo = versiculosOrdenados
        .map(item => `${formatearReferenciaCompartida(item.libro, item.capitulo, item.versiculo)}\n${String(item.texto || '').trim()}`)
        .join('\n\n');
    const contenido = `${encabezado}\n\n${cuerpo}\n\n- Compartido desde Lumina`;

    try {
        await navigator.clipboard.writeText(contenido);
        lanzarToast('Colección copiada como texto');
    } catch (error) {
        console.warn('No se pudo copiar la colección como texto. Usamos compartir nativo.', error);
        await compartirTexto(contenido, `Colección: ${coleccion.nombre}`);
    }
}

function obtenerUrlCompartirLuminaActual(idCompartido) {
    const url = new URL(window.location.href);
    url.hash = '';
    url.search = '';
    url.searchParams.set(PARAMETRO_COMPARTIR_LUMINA, idCompartido);
    return url.toString();
}

async function compartirEnlaceImportableLumina(url, titulo, texto) {
    if (navigator.share) {
        try {
            await navigator.share({ title: titulo, text: texto, url });
            return;
        } catch (error) {
            if (error?.name === 'AbortError') return;
            console.warn('No se pudo abrir el panel nativo para compartir el enlace:', error);
        }
    }

    try {
        await navigator.clipboard.writeText(`${texto}\n${url}`);
        lanzarToast('Enlace copiado al portapapeles');
    } catch (error) {
        console.error('No se pudo copiar el enlace compartido:', error);
        await mostrarAlertaLumina('No pudimos copiar el enlace', url);
    }
}

function renderizarModalCompartirImportableLumina() {
    const contexto = contextoModalCompartirImportableLumina;
    const modal = document.getElementById('modal-compartir-importable');
    if (!modal || !contexto) return;

    const etiqueta = document.getElementById('compartir-importable-etiqueta');
    const titulo = document.getElementById('compartir-importable-titulo');
    const subtitulo = document.getElementById('compartir-importable-subtitulo');
    const opciones = modal.querySelector('.modal-compartir-importable-options');
    const panelQr = document.getElementById('compartir-importable-qr-panel');
    const contenedorQr = document.getElementById('compartir-importable-qr');
    const urlTexto = document.getElementById('compartir-importable-url');
    const botones = [
        document.getElementById('btn-compartir-importable-qr'),
        document.getElementById('btn-compartir-importable-enlace'),
        document.getElementById('btn-copiar-compartir-importable'),
        document.getElementById('btn-compartir-importable-enlace-qr')
    ].filter(Boolean);

    if (etiqueta) etiqueta.textContent = contexto.etiqueta || 'Compartir';
    if (titulo) titulo.textContent = contexto.titulo || 'Compartir';
    if (subtitulo) subtitulo.textContent = contexto.subtitulo || '';

    botones.forEach(boton => {
        boton.disabled = contexto.preparando === true;
    });

    if (!contexto.enlace && panelQr) {
        panelQr.classList.add('hidden');
    }

    if (!contexto.enlace) {
        if (opciones) opciones.classList.remove('hidden');
        if (contenedorQr) contenedorQr.innerHTML = '';
        if (urlTexto) urlTexto.textContent = '';
    }
}
function abrirModalCompartirImportableLumina(contexto) {
    const modal = document.getElementById('modal-compartir-importable');
    if (!modal || !contexto?.prepararEnlace) return;

    contextoModalCompartirImportableLumina = {
        ...contexto,
        preparando: false,
        enlace: null
    };

    renderizarModalCompartirImportableLumina();
    mostrarModalCompartirImportableLumina();
}

function mostrarModalCompartirImportableLumina() {
    const modal = document.getElementById('modal-compartir-importable');
    if (!modal) return;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function cerrarModalCompartirImportableLumina(opciones = {}) {
    const modal = document.getElementById('modal-compartir-importable');
    const conservarContexto = opciones?.conservarContexto === true;

    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        if (modal.contains(document.activeElement)) {
            document.activeElement.blur();
        }
    }

    if (!conservarContexto) {
        contextoModalCompartirImportableLumina = null;
    }

    const panelQr = document.getElementById('compartir-importable-qr-panel');
    const contenedorQr = document.getElementById('compartir-importable-qr');
    const urlTexto = document.getElementById('compartir-importable-url');

    if (!conservarContexto || !contextoModalCompartirImportableLumina?.enlace) {
        if (panelQr) panelQr.classList.add('hidden');
        if (contenedorQr) contenedorQr.innerHTML = '';
        if (urlTexto) urlTexto.textContent = '';
    }
}

async function obtenerEnlaceContextoCompartirImportableLumina() {
    const contexto = contextoModalCompartirImportableLumina;
    if (!contexto) return null;
    if (contexto.enlace) return contexto.enlace;
    if (contexto.preparando) return null;

    contexto.preparando = true;
    renderizarModalCompartirImportableLumina();

    try {
        const enlace = await contexto.prepararEnlace();
        if (!enlace?.url) return null;

        contexto.enlace = enlace;
        return enlace;
    } finally {
        contexto.preparando = false;
        renderizarModalCompartirImportableLumina();
    }
}

function renderizarQrCompartirImportableLumina(enlace) {
    const modal = document.getElementById('modal-compartir-importable');
    const opciones = modal?.querySelector('.modal-compartir-importable-options');
    const panelQr = document.getElementById('compartir-importable-qr-panel');
    const contenedorQr = document.getElementById('compartir-importable-qr');
    const urlTexto = document.getElementById('compartir-importable-url');
    if (!panelQr || !contenedorQr || !enlace?.url) return;

    if (opciones) opciones.classList.add('hidden');
    contenedorQr.innerHTML = '';

    if (typeof QRCode === 'undefined') {
        lanzarToast('No se pudo cargar el generador de QR');
        if (urlTexto) urlTexto.textContent = enlace.url;
        panelQr.classList.remove('hidden');
        return;
    }

    new QRCode(contenedorQr, {
        text: enlace.url,
        width: 220,
        height: 220,
        colorDark: '#1f2937',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.H
    });

    if (urlTexto) urlTexto.textContent = enlace.url;
    panelQr.classList.remove('hidden');
}

function cargarGeneradorQrLumina() {
    if (typeof QRCode !== 'undefined') return Promise.resolve(true);

    if (!promesaCargaQrLumina) {
        promesaCargaQrLumina = new Promise(resolve => {
            const script = document.createElement('script');
            script.src = 'assets/vendor/qrcodejs/qrcode.min.js';
            script.async = true;
            script.onload = () => resolve(typeof QRCode !== 'undefined');
            script.onerror = () => resolve(false);
            document.head.appendChild(script);
        }).finally(() => {
            promesaCargaQrLumina = null;
        });
    }

    return promesaCargaQrLumina;
}

async function mostrarQrCompartirImportableLumina() {
    cerrarModalCompartirImportableLumina({ conservarContexto: true });

    try {
        const enlace = await obtenerEnlaceContextoCompartirImportableLumina();
        if (!enlace) {
            cerrarModalCompartirImportableLumina();
            return;
        }

        mostrarModalCompartirImportableLumina();
        await cargarGeneradorQrLumina();
        renderizarQrCompartirImportableLumina(enlace);
    } catch (error) {
        console.error('No se pudo generar el QR compartido:', error);
        cerrarModalCompartirImportableLumina();
        lanzarToast(obtenerMensajeErrorCompartidoLumina(error));
    }
}

async function compartirEnlaceDesdeModalImportableLumina(cerrarAlFinal = true) {
    if (cerrarAlFinal) {
        cerrarModalCompartirImportableLumina({ conservarContexto: true });
    }

    try {
        const enlace = await obtenerEnlaceContextoCompartirImportableLumina();
        if (!enlace) {
            if (cerrarAlFinal) cerrarModalCompartirImportableLumina();
            return;
        }

        await compartirEnlaceImportableLumina(enlace.url, enlace.titulo, enlace.texto);
        if (cerrarAlFinal) cerrarModalCompartirImportableLumina();
    } catch (error) {
        console.error('No se pudo compartir el enlace importable:', error);
        if (cerrarAlFinal) cerrarModalCompartirImportableLumina();
        lanzarToast(obtenerMensajeErrorCompartidoLumina(error));
    }
}

async function copiarEnlaceDesdeModalImportableLumina() {
    const enlace = await obtenerEnlaceContextoCompartirImportableLumina();
    if (!enlace) return;

    try {
        await navigator.clipboard.writeText(enlace.url);
        lanzarToast('Enlace copiado al portapapeles');
    } catch (error) {
        console.error('No se pudo copiar el enlace compartido:', error);
        await mostrarAlertaLumina('No pudimos copiar el enlace', enlace.url);
    }
}

async function pedirNotaAcompanamientoCompartidoLumina(tipo) {
    const contexto = tipo === 'biblioteca'
        ? 'estas colecciones'
        : (tipo === 'lectio' ? 'esta Lectio' : 'esta colección');
    const nota = await pedirTextoLumina(
        'Mensaje opcional',
        `¿Deseás agregar una dedicatoria breve para quien reciba ${contexto}? Podés dejarlo vacío.`,
        {
            etiqueta: 'Mensaje',
            placeholder: 'Ej.: Te comparto esto para rezarlo juntos.',
            maxLength: 280,
            multilinea: true,
            textoConfirmar: 'Continuar'
        }
    );

    if (nota === null) return null;

    return String(nota || '')
        .trim()
        .replace(/\s+/g, ' ')
        .slice(0, 280);
}

function obtenerNotaCompartidaLumina(compartido) {
    return String(compartido?.payload?.nota || '').trim();
}

function crearPaqueteColeccionCompartidaLumina(coleccion, nota = '') {
    const normalizada = normalizarColeccionVersiculos(coleccion);
    if (!normalizada) return null;

    return {
        tipo: TIPOS_COMPARTIDOS_LUMINA.coleccion,
        titulo: normalizada.nombre,
        payload: {
            coleccion: normalizada,
            nota,
            sharedAt: new Date().toISOString()
        }
    };
}

function crearPaqueteBibliotecaColeccionesCompartidaLumina(colecciones, nota = '') {
    const normalizadas = (Array.isArray(colecciones) ? colecciones : [])
        .map(normalizarColeccionVersiculos)
        .filter(Boolean);

    if (normalizadas.length === 0) return null;

    return {
        tipo: TIPOS_COMPARTIDOS_LUMINA.coleccion,
        titulo: `Biblioteca de ${normalizadas.length} colecciones`,
        payload: {
            tipoContenido: 'biblioteca-colecciones',
            colecciones: normalizadas,
            nota,
            sharedAt: new Date().toISOString()
        }
    };
}

function obtenerDatosLectioActualParaCompartir() {
    const lectio = obtenerDatosLectioActualParaPDF();
    if (!lectio) return null;

    const ahora = new Date().toISOString();
    const registro = lectioRegistroActivoId ? obtenerLectioDivinaPorId(lectioRegistroActivoId) : null;

    return {
        id: registro?.id || generarIdLectioDivina(),
        libro: lectio.libro,
        capitulo: lectio.capitulo,
        desde: lectio.desde,
        hasta: lectio.hasta,
        leer: lectio.leer,
        meditar: lectio.meditar,
        orar: lectio.orar,
        createdAt: registro?.createdAt || ahora,
        updatedAt: ahora
    };
}

function crearPaqueteLectioCompartidaLumina(nota = '') {
    const lectio = obtenerDatosLectioActualParaCompartir();
    if (!lectio) return null;

    return {
        tipo: TIPOS_COMPARTIDOS_LUMINA.lectio,
        titulo: formatearReferenciaLectio(lectio.libro, lectio.capitulo, lectio.desde, lectio.hasta),
        payload: {
            lectio,
            nota,
            sharedAt: new Date().toISOString()
        }
    };
}

async function crearEnlaceCompartidoLumina(paquete) {
    const usuario = await asegurarSesionNubeParaCompartirLumina();
    if (!usuario || !puedeSincronizarPerfilLumina(usuario.uid)) return null;

    const firebase = firebaseLumina || window.LuminaFirebase;
    if (!firebase?.crearCompartidoLumina) {
        lanzarToast('Actualizá Lumina para crear enlaces compartidos');
        return null;
    }

    const resultado = await firebase.crearCompartidoLumina(usuario.uid, paquete);
    return obtenerUrlCompartirLuminaActual(resultado.id);
}

async function prepararEnlaceColeccionCompartidaLumina(coleccionId) {
    const coleccion = obtenerColeccionVersiculosPorId(coleccionId);
    if (!coleccion) {
        lanzarToast('No encontramos esa colección');
        return null;
    }

    if (coleccion.versiculos.length === 0) {
        lanzarToast('La colección está vacía');
        return null;
    }

    const nota = await pedirNotaAcompanamientoCompartidoLumina('coleccion');
    if (nota === null) return null;

    lanzarToast('Creando enlace compartido...');
    const paquete = crearPaqueteColeccionCompartidaLumina(coleccion, nota);
    const url = await crearEnlaceCompartidoLumina(paquete);
    if (!url) return null;

    return {
        url,
        titulo: `Colección: ${coleccion.nombre}`,
        texto: nota || `Te comparto la colección "${coleccion.nombre}" desde Lumina.`
    };
}

async function compartirColeccionComoEnlace(coleccionId) {
    try {
        const enlace = await prepararEnlaceColeccionCompartidaLumina(coleccionId);
        if (!enlace) return;

        await compartirEnlaceImportableLumina(enlace.url, enlace.titulo, enlace.texto);
    } catch (error) {
        console.error('No se pudo crear el enlace de la colección:', error);
        lanzarToast(obtenerMensajeErrorCompartidoLumina(error));
    }
}

function abrirModalCompartirColeccion(coleccionId) {
    const coleccion = obtenerColeccionVersiculosPorId(coleccionId);
    if (!coleccion) {
        lanzarToast('No encontramos esa colección');
        return;
    }

    if (coleccion.versiculos.length === 0) {
        lanzarToast('La colección está vacía');
        return;
    }

    abrirModalCompartirImportableLumina({
        etiqueta: 'Colección',
        titulo: 'Compartir colección',
        subtitulo: `Elegí cómo compartir "${coleccion.nombre}".`,
        prepararEnlace: () => prepararEnlaceColeccionCompartidaLumina(coleccionId)
    });
}

async function prepararEnlaceBibliotecaColeccionesCompartidaLumina() {
    const colecciones = obtenerColeccionesVersiculosOrdenadas();

    if (colecciones.length === 0) {
        lanzarToast('Todavía no tenés colecciones para compartir');
        return null;
    }

    const nota = await pedirNotaAcompanamientoCompartidoLumina('biblioteca');
    if (nota === null) return null;

    lanzarToast('Creando enlace de biblioteca...');
    const paquete = crearPaqueteBibliotecaColeccionesCompartidaLumina(colecciones, nota);
    if (!paquete) {
        lanzarToast('No se pudo preparar la biblioteca');
        return null;
    }

    const url = await crearEnlaceCompartidoLumina(paquete);
    if (!url) return null;

    return {
        url,
        titulo: paquete.titulo,
        texto: nota || `Te comparto mi biblioteca de ${colecciones.length} colecciones desde Lumina.`
    };
}

async function compartirBibliotecaColeccionesComoEnlace() {
    try {
        const enlace = await prepararEnlaceBibliotecaColeccionesCompartidaLumina();
        if (!enlace) return;

        await compartirEnlaceImportableLumina(enlace.url, enlace.titulo, enlace.texto);
    } catch (error) {
        console.error('No se pudo crear el enlace de la biblioteca:', error);
        lanzarToast(obtenerMensajeErrorCompartidoLumina(error));
    }
}

function abrirModalCompartirBibliotecaColecciones() {
    const colecciones = obtenerColeccionesVersiculosOrdenadas();

    if (colecciones.length === 0) {
        lanzarToast('Todavía no tenés colecciones para compartir');
        return;
    }

    abrirModalCompartirImportableLumina({
        etiqueta: 'Biblioteca',
        titulo: 'Compartir colecciones',
        subtitulo: `Elegí cómo compartir tu biblioteca de ${colecciones.length} colección${colecciones.length === 1 ? '' : 'es'}.`,
        prepararEnlace: prepararEnlaceBibliotecaColeccionesCompartidaLumina
    });
}

async function prepararEnlaceLectioCompartidaLumina() {
    if (!renderizarPasajeLectioSeleccionado()) {
        lanzarToast('Elegí primero un pasaje válido para la Lectio');
        return null;
    }

    const nota = await pedirNotaAcompanamientoCompartidoLumina('lectio');
    if (nota === null) return null;

    lanzarToast('Creando enlace compartido...');
    const paquete = crearPaqueteLectioCompartidaLumina(nota);
    if (!paquete) {
        lanzarToast('No se pudo preparar la Lectio para compartir');
        return null;
    }

    const url = await crearEnlaceCompartidoLumina(paquete);
    if (!url) return null;

    return {
        url,
        titulo: `Lectio: ${paquete.titulo}`,
        texto: nota || `Te comparto una Lectio Divina de ${paquete.titulo} desde Lumina.`
    };
}

async function compartirLectioActualComoEnlace() {
    try {
        const enlace = await prepararEnlaceLectioCompartidaLumina();
        if (!enlace) return;

        await compartirEnlaceImportableLumina(enlace.url, enlace.titulo, enlace.texto);
    } catch (error) {
        console.error('No se pudo crear el enlace de la Lectio:', error);
        lanzarToast(obtenerMensajeErrorCompartidoLumina(error));
    }
}

function abrirModalCompartirLectioActual() {
    if (!renderizarPasajeLectioSeleccionado()) {
        lanzarToast('Elegí primero un pasaje válido para la Lectio');
        return;
    }

    const datos = obtenerDatosLectioActualParaCompartir();
    if (!datos) {
        lanzarToast('No se pudo preparar la Lectio para compartir');
        return;
    }

    const referencia = formatearReferenciaLectio(datos.libro, datos.capitulo, datos.desde, datos.hasta);
    abrirModalCompartirImportableLumina({
        etiqueta: 'Lectio Divina',
        titulo: 'Compartir Lectio',
        subtitulo: `Elegí cómo compartir ${referencia}.`,
        prepararEnlace: prepararEnlaceLectioCompartidaLumina
    });
}

function obtenerNombreColeccionImportadaLumina(nombreOriginal, nombresReservados = new Set()) {
    const base = normalizarNombreColeccionVersiculos(nombreOriginal) || 'Colección compartida';
    const nombresUsados = new Set(
        coleccionesVersiculos.map(coleccion => normalizarNombreColeccionVersiculos(coleccion.nombre).toLocaleLowerCase('es'))
    );
    nombresReservados.forEach(nombre => nombresUsados.add(normalizarNombreColeccionVersiculos(nombre).toLocaleLowerCase('es')));

    if (!nombresUsados.has(base.toLocaleLowerCase('es'))) {
        return base;
    }

    let indice = 2;
    let candidato = `${base} compartida`;
    while (nombresUsados.has(candidato.toLocaleLowerCase('es'))) {
        candidato = `${base} compartida ${indice}`;
        indice++;
    }

    return candidato;
}

function obtenerFirmaColeccionCompartidaLumina(coleccion) {
    const normalizada = normalizarColeccionVersiculos(coleccion);
    if (!normalizada) return '';

    const nombre = normalizarNombreColeccionVersiculos(normalizada.nombre).toLocaleLowerCase('es');
    const versiculos = obtenerVersiculosColeccionOrdenados(normalizada)
        .map(item => [
            String(item.libro || '').trim().toLocaleLowerCase('es'),
            Number(item.capitulo) || 0,
            Number(item.versiculo) || 0,
            String(item.texto || '').trim()
        ].join('|'));

    const contenido = versiculos.join('||');
    return contenido || `sin-versiculos::${nombre}`;
}

function buscarColeccionDuplicadaCompartidaLumina(coleccion) {
    const firma = obtenerFirmaColeccionCompartidaLumina(coleccion);
    if (!firma) return null;
    return coleccionesVersiculos.find(item => obtenerFirmaColeccionCompartidaLumina(item) === firma) || null;
}

function crearColeccionImportadaCompartidaLumina(coleccion, nombresReservados = new Set(), ahora = new Date().toISOString()) {
    return {
        ...coleccion,
        id: generarIdColeccionVersiculos(),
        nombre: obtenerNombreColeccionImportadaLumina(coleccion.nombre, nombresReservados),
        createdAt: ahora,
        updatedAt: ahora
    };
}

function importarColeccionCompartidaLumina(payload) {
    if (Array.isArray(payload?.colecciones)) {
        return importarBibliotecaColeccionesCompartidaLumina(payload);
    }

    const coleccion = normalizarColeccionVersiculos(payload?.coleccion || payload);
    if (!coleccion) {
        throw new Error('La colección compartida no tiene un formato válido.');
    }

    const duplicada = buscarColeccionDuplicadaCompartidaLumina(coleccion);
    if (duplicada) {
        mostrarPanelColecciones(duplicada.id);
        return `Ya tenías "${duplicada.nombre}" en tus colecciones`;
    }

    const ahora = new Date().toISOString();
    const importada = crearColeccionImportadaCompartidaLumina(coleccion, new Set(), ahora);

    coleccionesVersiculos = [importada, ...coleccionesVersiculos];
    ultimaColeccionVersiculosId = importada.id;
    guardarColeccionesVersiculos();
    mostrarPanelColecciones(importada.id);
    return `Colección "${importada.nombre}" importada`;
}

function importarBibliotecaColeccionesCompartidaLumina(payload) {
    const recibidas = Array.isArray(payload?.colecciones)
        ? payload.colecciones.map(normalizarColeccionVersiculos).filter(Boolean)
        : [];

    if (recibidas.length === 0) {
        throw new Error('La biblioteca compartida no tiene colecciones válidas.');
    }

    const firmasExistentes = new Set(coleccionesVersiculos.map(obtenerFirmaColeccionCompartidaLumina).filter(Boolean));
    const firmasImportadas = new Set();
    const nombresReservados = new Set();
    const ahora = new Date().toISOString();
    const importadas = [];
    let duplicadas = 0;

    recibidas.forEach(coleccion => {
        const firma = obtenerFirmaColeccionCompartidaLumina(coleccion);
        if (!firma || firmasExistentes.has(firma) || firmasImportadas.has(firma)) {
            duplicadas++;
            return;
        }

        const importada = crearColeccionImportadaCompartidaLumina(coleccion, nombresReservados, ahora);
        importadas.push(importada);
        firmasImportadas.add(firma);
        nombresReservados.add(importada.nombre);
    });

    if (importadas.length > 0) {
        coleccionesVersiculos = [...importadas, ...coleccionesVersiculos];
        ultimaColeccionVersiculosId = importadas[0].id;
        guardarColeccionesVersiculos();
        mostrarPanelColecciones();
    } else {
        mostrarPanelColecciones();
    }

    if (importadas.length === 0) {
        return `Ya tenías las ${duplicadas} colecciones de esta biblioteca`;
    }

    const detalleDuplicadas = duplicadas > 0
        ? `; ${duplicadas} ya existía${duplicadas === 1 ? '' : 'n'}`
        : '';
    return `${importadas.length} colección${importadas.length === 1 ? '' : 'es'} importada${importadas.length === 1 ? '' : 's'}${detalleDuplicadas}`;
}

function obtenerFirmaLectioCompartidaLumina(lectio) {
    const normalizada = normalizarRegistroLectioDivina(lectio);
    if (!normalizada) return '';

    return [
        String(normalizada.libro || '').trim().toLocaleLowerCase('es'),
        Number(normalizada.capitulo) || 0,
        Number(normalizada.desde) || 0,
        Number(normalizada.hasta) || 0,
        String(normalizada.leer || '').trim(),
        String(normalizada.meditar || '').trim(),
        String(normalizada.orar || '').trim()
    ].join('|');
}

function buscarLectioDuplicadaCompartidaLumina(lectio) {
    const firma = obtenerFirmaLectioCompartidaLumina(lectio);
    if (!firma) return null;
    return lectioDivinaRegistros.find(item => obtenerFirmaLectioCompartidaLumina(item) === firma) || null;
}

function importarLectioCompartidaLumina(payload) {
    const lectio = normalizarRegistroLectioDivina(payload?.lectio || payload);
    if (!lectio) {
        throw new Error('La Lectio compartida no tiene un formato válido.');
    }

    const duplicada = buscarLectioDuplicadaCompartidaLumina(lectio);
    if (duplicada) {
        cargarLectioGuardada(duplicada.id);
        return `Ya tenías la Lectio de ${formatearReferenciaLectio(duplicada.libro, duplicada.capitulo, duplicada.desde, duplicada.hasta)}`;
    }

    const ahora = new Date().toISOString();
    const importada = {
        ...lectio,
        id: generarIdLectioDivina(),
        createdAt: ahora,
        updatedAt: ahora
    };

    lectioDivinaRegistros = [importada, ...lectioDivinaRegistros];
    guardarLectioDivinaRegistros();
    cargarLectioGuardada(importada.id);
    return `Lectio de ${formatearReferenciaLectio(importada.libro, importada.capitulo, importada.desde, importada.hasta)} importada`;
}

function obtenerResumenCompartidoLumina(compartido) {
    if (compartido?.tipo === TIPOS_COMPARTIDOS_LUMINA.coleccion) {
        const colecciones = Array.isArray(compartido.payload?.colecciones)
            ? compartido.payload.colecciones.map(normalizarColeccionVersiculos).filter(Boolean)
            : [];
        if (colecciones.length > 0) {
            const totalVersiculos = colecciones.reduce((total, coleccion) => total + coleccion.versiculos.length, 0);
            return `una biblioteca con ${colecciones.length} colección${colecciones.length === 1 ? '' : 'es'} y ${totalVersiculos} versículo${totalVersiculos === 1 ? '' : 's'}`;
        }

        const coleccion = normalizarColeccionVersiculos(compartido.payload?.coleccion);
        if (coleccion) {
            return `la colección "${coleccion.nombre}" con ${coleccion.versiculos.length} versículo${coleccion.versiculos.length === 1 ? '' : 's'}`;
        }
    }

    if (compartido?.tipo === TIPOS_COMPARTIDOS_LUMINA.lectio) {
        const lectio = normalizarRegistroLectioDivina(compartido.payload?.lectio);
        if (lectio) {
            return `la Lectio de ${formatearReferenciaLectio(lectio.libro, lectio.capitulo, lectio.desde, lectio.hasta)}`;
        }
    }

    return 'este contenido compartido';
}

function crearTextoConfirmacionCompartidoLumina(compartido, resumen) {
    const nota = obtenerNotaCompartidaLumina(compartido);
    const pregunta = `¿Importar ${resumen} a tu Lumina?`;

    return nota
        ? `${nota}\n\n${pregunta}`
        : pregunta;
}

function importarCompartidoLumina(compartido) {
    switch (compartido?.tipo) {
        case TIPOS_COMPARTIDOS_LUMINA.coleccion:
            return importarColeccionCompartidaLumina(compartido.payload);
        case TIPOS_COMPARTIDOS_LUMINA.lectio:
            return importarLectioCompartidaLumina(compartido.payload);
        default:
            throw new Error('Lumina no reconoce este tipo de enlace compartido.');
    }
}

function obtenerIdCompartidoLuminaDesdeUrl() {
    const url = new URL(window.location.href);
    const directo = url.searchParams.get(PARAMETRO_COMPARTIR_LUMINA) || url.searchParams.get('share');
    if (directo) return String(directo).trim();

    const pathMatch = url.pathname.match(/\/compartir\/([^/?#]+)/i);
    if (pathMatch) return decodeURIComponent(pathMatch[1]).trim();

    const hash = decodeURIComponent(url.hash || '');
    const hashPathMatch = hash.match(/#?\/?compartir\/([^/?#&]+)/i);
    if (hashPathMatch) return hashPathMatch[1].trim();

    const hashParamMatch = hash.match(/[?&]compartir=([^&]+)/i);
    if (hashParamMatch) return hashParamMatch[1].trim();

    return '';
}

function limpiarEnlaceCompartidoLuminaDeUrl() {
    if (!window.history?.replaceState) return;

    const url = new URL(window.location.href);
    url.searchParams.delete(PARAMETRO_COMPARTIR_LUMINA);
    url.searchParams.delete('share');
    url.hash = '';
    url.pathname = url.pathname.replace(/\/compartir\/[^/?#]+\/?$/i, '/');
    window.history.replaceState(null, document.title, url.toString());
}

async function procesarEnlaceCompartidoLumina() {
    const idCompartido = obtenerIdCompartidoLuminaDesdeUrl();
    if (!idCompartido) return;

    const firebase = await esperarFirebaseLuminaDisponible();
    if (!firebase?.cargarCompartidoLumina) {
        lanzarToast('Firebase todavía no está listo para abrir este enlace');
        return;
    }

    try {
        lanzarToast('Abriendo enlace compartido...');
        const compartido = await firebase.cargarCompartidoLumina(idCompartido);
        const resumen = obtenerResumenCompartidoLumina(compartido);
        const confirmar = await confirmarLumina(
            'Abrir enlace compartido',
            crearTextoConfirmacionCompartidoLumina(compartido, resumen),
            {
                textoConfirmar: 'Importar'
            }
        );

        if (!confirmar) {
            limpiarEnlaceCompartidoLuminaDeUrl();
            return;
        }

        const mensaje = importarCompartidoLumina(compartido);
        limpiarEnlaceCompartidoLuminaDeUrl();
        lanzarToast(mensaje);
    } catch (error) {
        console.error('No se pudo abrir el enlace compartido:', error);
        lanzarToast(obtenerMensajeErrorCompartidoLumina(error));
    }
}

function generarLineasRetiroParaPDF(cantidad = 12) {
    return Array.from({ length: cantidad }, (_, indice) => `
        <div class="retiro-linea" aria-hidden="true">
            <span class="retiro-linea-numero">${indice + 1}</span>
            <span class="retiro-linea-trazo"></span>
        </div>
    `).join('');
}

function obtenerBloquesLectioParaPDF(lectio = {}) {
    return [
        {
            clave: 'leer',
            eyebrow: 'Leer',
            titulo: '¿Qué dice el texto?',
            guia: 'Personajes, ambiente, mensaje central y lo que el pasaje muestra con claridad.',
            lineas: 5,
            respuesta: String(lectio.leer || '').trim()
        },
        {
            clave: 'meditar',
            eyebrow: 'Meditar',
            titulo: '¿Qué me dice Dios a mí, hoy?',
            guia: 'Cómo interpela tu vida concreta, qué ilumina, corrige, confirma o despierta.',
            lineas: 5,
            respuesta: String(lectio.meditar || '').trim()
        },
        {
            clave: 'orar',
            eyebrow: 'Orar y contemplar',
            titulo: '¿Qué le respondo al Señor?',
            guia: 'Agradecimiento, súplica, silencio, propósito o una oración nacida de la Palabra.',
            lineas: 5,
            respuesta: String(lectio.orar || '').trim()
        }
    ];
}


function obtenerDatosLectioActualParaPDF() {
    const { libro, capitulo, desde, hasta } = obtenerSeleccionLectioActual();
    if (!libro || !Number.isFinite(capitulo) || !Number.isFinite(desde) || !Number.isFinite(hasta)) {
        return null;
    }

    const pasaje = obtenerPasajeLectio(libro, capitulo, desde, hasta);
    if (pasaje.length === 0) return null;
    const leer = normalizarRespuestaLectio('leer', document.getElementById('lectio-leer')?.value || '');
    const meditar = normalizarRespuestaLectio('meditar', document.getElementById('lectio-meditar')?.value || '');
    const orar = normalizarRespuestaLectio('orar', document.getElementById('lectio-orar')?.value || '');

    return {
        libro,
        capitulo,
        desde,
        hasta,
        referencia: formatearReferenciaLectio(libro, capitulo, desde, hasta),
        pasaje,
        leer,
        meditar,
        orar
    };
}

function generarHtmlColeccionParaPDF(coleccion) {
    const fecha = new Date().toLocaleDateString('es-AR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
    const versiculosOrdenados = obtenerVersiculosColeccionOrdenados(coleccion);
    const lineasRetiroHtml = generarLineasRetiroParaPDF(11);
    const entradasHtml = versiculosOrdenados.map((item, index) => `
        <article class="entrada">
            <div class="entrada-numero">${index + 1}</div>
            <div class="entrada-contenido">
                <p class="entrada-ref">${escapeHtml(formatearReferenciaCompartida(item.libro, item.capitulo, item.versiculo))}</p>
                <p class="entrada-texto">${escapeHtml(item.texto || '')}</p>
            </div>
        </article>
    `).join('');

    return `
        <!DOCTYPE html>
        <html lang="es-ar">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title></title> 
            <style>
                :root {
                    color-scheme: light;
                    --oro: #b8860b;
                    --tinta: #231b13;
                    --fondo: #fcfaf7;
                    --borde: #dfd2bd;
                    --muted: #7b6a58;
                }
                * { box-sizing: border-box; }
                body {
                    margin: 0;
                    padding: 2.2rem;
                    font-family: "Georgia", serif;
                    background: var(--fondo);
                    color: var(--tinta);
                }
                .cabecera {
                    margin-bottom: 1.8rem;
                    padding-bottom: 1.2rem;
                    border-bottom: 2px solid rgba(184, 134, 11, 0.24);
                }
                .eyebrow {
                    margin: 0 0 0.45rem;
                    font: 700 0.75rem/1.4 system-ui, sans-serif;
                    letter-spacing: 0.28em;
                    text-transform: uppercase;
                    color: var(--oro);
                }
                h1 {
                    margin: 0;
                    font-size: 2rem;
                    line-height: 1.15;
                }
                .meta {
                    margin: 0.6rem 0 0;
                    color: var(--muted);
                    font: 600 0.92rem/1.5 system-ui, sans-serif;
                }
                .entrada {
                    display: flex;
                    gap: 1rem;
                    align-items: flex-start;
                    padding: 1rem 0;
                    border-bottom: 1px solid rgba(184, 134, 11, 0.14);
                    break-inside: avoid;
                }
                .entrada-numero {
                    width: 2rem;
                    height: 2rem;
                    border-radius: 999px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: rgba(184, 134, 11, 0.14);
                    color: var(--oro);
                    font: 800 0.9rem/1 system-ui, sans-serif;
                    flex-shrink: 0;
                }
                .entrada-ref {
                    margin: 0 0 0.45rem;
                    color: var(--oro);
                    font: 800 0.88rem/1.45 system-ui, sans-serif;
                    letter-spacing: 0.04em;
                    text-transform: uppercase;
                }
                .entrada-texto {
                    margin: 0;
                    font-size: 1.05rem;
                    line-height: 1.75;
                }
                .pie {
                    margin-top: 1.8rem;
                    color: var(--muted);
                    font: 600 0.82rem/1.5 system-ui, sans-serif;
                    text-align: right;
                }
                .retiro {
                    margin-top: 2.4rem;
                    padding: 1.4rem 1.35rem 0;
                    border: 1px solid rgba(184, 134, 11, 0.18);
                    border-radius: 1.2rem;
                    background:
                        radial-gradient(circle at top, rgba(184, 134, 11, 0.12), transparent 52%),
                        rgba(255, 255, 255, 0.62);
                    break-before: page;
                    page-break-before: always;
                }
                .retiro-eyebrow {
                    margin: 0 0 0.45rem;
                    color: var(--oro);
                    font: 800 0.74rem/1.4 system-ui, sans-serif;
                    letter-spacing: 0.22em;
                    text-transform: uppercase;
                }
                .retiro-titulo {
                    margin: 0;
                    font-size: 1.45rem;
                    line-height: 1.2;
                }
                .retiro-texto {
                    margin: 0.55rem 0 1.15rem;
                    color: var(--muted);
                    font: 600 0.92rem/1.6 system-ui, sans-serif;
                }
                .retiro-lineas {
                    display: flex;
                    flex-direction: column;
                    gap: 0.8rem;
                }
                .retiro-linea {
                    display: flex;
                    align-items: center;
                    gap: 0.7rem;
                    min-height: 1.8rem;
                }
                .retiro-linea-numero {
                    width: 1.3rem;
                    color: rgba(123, 106, 88, 0.85);
                    font: 700 0.72rem/1 system-ui, sans-serif;
                    text-align: right;
                    flex-shrink: 0;
                }
                .retiro-linea-trazo {
                    flex: 1;
                    height: 1.8rem;
                    border-bottom: 1px solid rgba(184, 134, 11, 0.32);
                }
                @page {
                    margin: 1.4cm;
                }
                @media print {
                    body {
                        padding: 0;
                    }
                }
            </style>
        </head>
        <body>
            <header class="cabecera">
                <p class="eyebrow">Colección de Lumina</p>
                <h1>${escapeHtml(coleccion.nombre)}</h1>
                <p class="meta">${coleccion.versiculos.length} versículo${coleccion.versiculos.length === 1 ? '' : 's'} · Preparado el ${escapeHtml(fecha)}</p>
            </header>
            <main>${entradasHtml}</main>
            <section class="retiro" aria-label="Espacio final para escritura">
                <p class="retiro-eyebrow">Tipo Lectio Divna</p>
                <h2 class="retiro-titulo">Eco de la Palabra</h2>
                <p class="retiro-texto">Un espacio final para anotar luces, resonancias, ideas para compartir o una oración nacida de esta colección.</p>
                <div class="retiro-lineas">${lineasRetiroHtml}</div>
            </section>
            <footer class="pie"></footer>
        </body>
        </html>
    `;
}


function generarHtmlLectioParaPDF(lectio) {
    const fecha = new Date().toLocaleDateString('es-AR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
    const pasajeHtml = lectio.pasaje.map((item) => `
        <article class="entrada">
            <div class="entrada-numero">${item.versiculo}</div>
            <div class="entrada-contenido">
                <p class="entrada-texto">${escapeHtml(item.texto || '')}</p>
            </div>
        </article>
    `).join('');
    const bloquesLectio = obtenerBloquesLectioParaPDF(lectio).map(bloque => `
        <section class="lectio-bloque-pdf">
            <p class="lectio-bloque-eyebrow">${escapeHtml(bloque.eyebrow)}</p>
            <h2 class="lectio-bloque-titulo">${escapeHtml(bloque.titulo)}</h2>
            <p class="lectio-bloque-guia">${escapeHtml(bloque.guia)}</p>
            ${bloque.respuesta
            ? `<div class="lectio-bloque-respuesta">${renderizarTextoPlanoHtml(bloque.respuesta, true)}</div>`
            : `<div class="retiro-lineas">${generarLineasRetiroParaPDF(bloque.lineas)}</div>`}
        </section>
    `).join('');

    return `
        <!DOCTYPE html>

        <html lang="es-ar">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title></title>
            <style>

                :root {
                    color-scheme: light;
                    --oro: #b8860b;
                    --tinta: #231b13;
                    --fondo: #fcfaf7;
                    --borde: #dfd2bd;
                    --muted: #7b6a58;
                }
                * { box-sizing: border-box; }
                body {
                    margin: 0;
                    padding: 2.2rem;
                    font-family: "Georgia", serif;
                    background: var(--fondo);
                    color: var(--tinta);
                }
                .cabecera {
                    margin-bottom: 1.8rem;
                    padding-bottom: 1.2rem;
                    border-bottom: 2px solid rgba(184, 134, 11, 0.24);
                }
                .eyebrow {
                    margin: 0 0 0.45rem;
                    font: 700 0.75rem/1.4 system-ui, sans-serif;
                    letter-spacing: 0.28em;
                    text-transform: uppercase;
                    color: var(--oro);
                }
                h1 {
                    margin: 0;
                    font-size: 2rem;
                    line-height: 1.15;
                }
                .meta {
                    margin: 0.6rem 0 0;
                    color: var(--muted);
                    font: 600 0.92rem/1.5 system-ui, sans-serif;
                }
                .entrada {
                    display: flex;
                    gap: 1rem;
                    align-items: flex-start;
                    padding: 1rem 0;
                    border-bottom: 1px solid rgba(184, 134, 11, 0.14);
                    break-inside: avoid;
                }
                .entrada-numero {
                    width: 2rem;
                    height: 2rem;
                    border-radius: 999px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: rgba(184, 134, 11, 0.14);
                    color: var(--oro);
                    font: 800 0.9rem/1 system-ui, sans-serif;
                    flex-shrink: 0;
                }
                .entrada-texto {
                    margin: 0;
                    font-size: 1.05rem;
                    line-height: 1.75;
                }
                .lectio-hoja {
                    margin-top: 2.4rem;
                    padding: 1.4rem 1.35rem 0;
                    border: 1px solid rgba(184, 134, 11, 0.18);
                    border-radius: 1.2rem;
                    background:
                        radial-gradient(circle at top, rgba(184, 134, 11, 0.12), transparent 52%),
                        rgba(255, 255, 255, 0.62);
                }
                .lectio-hoja-eyebrow {
                    margin: 0 0 0.45rem;
                    color: var(--oro);
                    font: 800 0.74rem/1.4 system-ui, sans-serif;
                    letter-spacing: 0.22em;
                    text-transform: uppercase;
                }
                .lectio-hoja-titulo {
                    margin: 0;
                    font-size: 1.45rem;
                    line-height: 1.2;
                }
                .lectio-hoja-texto {
                    margin: 0.55rem 0 1.15rem;
                    color: var(--muted);
                    font: 600 0.92rem/1.6 system-ui, sans-serif;
                }
                .lectio-bloque-pdf {
                    margin-bottom: 1.45rem;
                    padding-bottom: 1.2rem;
                    border-bottom: 1px solid rgba(184, 134, 11, 0.14);
                    break-inside: avoid;
                }
                .lectio-bloque-pdf:last-child {
                    border-bottom: none;
                    margin-bottom: 0;
                    padding-bottom: 0.2rem;
                }
                .lectio-bloque-eyebrow {
                    margin: 0 0 0.35rem;
                    color: var(--oro);
                    font: 800 0.72rem/1.4 system-ui, sans-serif;
                    letter-spacing: 0.18em;
                    text-transform: uppercase;
                }
                .lectio-bloque-titulo {
                    margin: 0;
                    font-size: 1.12rem;
                    line-height: 1.35;
                }
                .lectio-bloque-guia {
                    margin: 0.45rem 0 0.95rem;
                    color: var(--muted);
                    font: 600 0.88rem/1.55 system-ui, sans-serif;
                }
                .lectio-bloque-respuesta {
                    padding: 0.95rem 1rem;
                    border-radius: 1rem;
                    border: 1px solid rgba(184, 134, 11, 0.16);
                    background: rgba(255, 255, 255, 0.86);
                    color: var(--tinta);
                    font: 600 0.95rem/1.7 system-ui, sans-serif;
                }
                .retiro-lineas {
                    display: flex;
                    flex-direction: column;
                    gap: 0.8rem;
                }
                .retiro-linea {
                    display: flex;
                    align-items: center;
                    gap: 0.7rem;
                    min-height: 1.8rem;
                }
                .retiro-linea-numero {
                    width: 1.3rem;
                    color: rgba(123, 106, 88, 0.85);
                    font: 700 0.72rem/1 system-ui, sans-serif;
                    text-align: right;
                    flex-shrink: 0;
                }
                .retiro-linea-trazo {
                    flex: 1;
                    height: 1.8rem;
                    border-bottom: 1px solid rgba(184, 134, 11, 0.32);
                }
                .pie {
                    margin-top: 1.8rem;
                    color: var(--muted);
                    font: 600 0.82rem/1.5 system-ui, sans-serif;
                    text-align: right;
                }
                @page {
                    margin: 1.4cm;
                }
                @media print {
                    body {
                        padding: 0;
                    }
                }
            </style>
        </head>
        <body>
            <header class="cabecera">
                <p class="eyebrow">Lectio Divina de Lumina</p>
                <h1>${escapeHtml(lectio.referencia)}</h1>
                <p class="meta">${lectio.pasaje.length} versículo${lectio.pasaje.length === 1 ? '' : 's'} · Preparado el ${escapeHtml(fecha)}</p>
            </header>
            <main>
                <section aria-label="Cita bíblica elegida">
                    <p class="eyebrow">Cita bíblica elegida</p>
                    ${pasajeHtml}
                </section>
                <section class="lectio-hoja" aria-label="Preguntas y espacio para escribir la Lectio">
                    <h2 class="lectio-hoja-titulo">Hoja de Lectio para compartir</h2>
                    <p class="lectio-hoja-texto">Llevá este pasaje a un encuentro, una clase o un retiro con preguntas guía y espacio listo para escribir las tres respuestas.</p>
                    ${bloquesLectio}
                </section>
            </main>
            <footer class="pie"></footer>
        </body>
        </html>
    `;
}

function normalizarSlugArchivoCompartido(texto, fallback = 'archivo') {
    return String(texto || fallback)
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '') || fallback;
}

function usarCompartirNativoParaPdf() {
    const userAgent = navigator.userAgent || '';
    const coincideUA = /Android|iPhone|iPad|iPod|Mobile/i.test(userAgent);
    const punteroTactil = Boolean(
        navigator.maxTouchPoints > 1 ||
        window.matchMedia?.('(pointer: coarse)').matches
    );
    const pantallaCompacta = Math.min(window.innerWidth || 0, window.innerHeight || 0) <= 1024;

    return coincideUA || (punteroTactil && pantallaCompacta);
}

function obtenerNombreArchivoLectioPdf(lectio) {
    return `lumina_lectio_${normalizarSlugArchivoCompartido(lectio?.referencia || 'lectio')}.pdf`;
}

function obtenerNombreArchivoColeccionPdf(coleccion) {
    return `lumina_coleccion_${normalizarSlugArchivoCompartido(coleccion?.nombre || 'coleccion')}.pdf`;
}

function convertirTextoABytesPdf(texto) {
    const contenido = String(texto || '');
    const bytes = new Uint8Array(contenido.length);

    for (let i = 0; i < contenido.length; i++) {
        const code = contenido.charCodeAt(i);
        bytes[i] = code <= 255 ? code : 63;
    }

    return bytes;
}

function concatenarBytesPdf(bloques) {
    const total = bloques.reduce((suma, bloque) => suma + bloque.length, 0);
    const combinado = new Uint8Array(total);
    let offset = 0;

    bloques.forEach(bloque => {
        combinado.set(bloque, offset);
        offset += bloque.length;
    });

    return combinado;
}

function crearPaginaCanvasLectioPdf(ancho = 1240, alto = 1754) {
    const canvas = document.createElement('canvas');
    canvas.width = ancho;
    canvas.height = alto;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return null;

    ctx.fillStyle = '#fcfaf7';
    ctx.fillRect(0, 0, ancho, alto);

    return {
        canvas,
        ctx,
        width: ancho,
        height: alto,
        y: 88
    };
}

function convertirDataUrlAJpegBytes(dataUrl) {
    const [, base64 = ''] = String(dataUrl || '').split(',');
    const binario = atob(base64);
    const bytes = new Uint8Array(binario.length);

    for (let i = 0; i < binario.length; i++) {
        bytes[i] = binario.charCodeAt(i);
    }

    return bytes;
}

async function convertirCanvasAJpegBytes(canvas, calidad = 0.9) {
    if (!canvas) throw new Error('Canvas inválido para JPEG');

    if (typeof canvas.toBlob === 'function') {
        const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', calidad));
        if (blob) {
            return new Uint8Array(await blob.arrayBuffer());
        }
    }

    return convertirDataUrlAJpegBytes(canvas.toDataURL('image/jpeg', calidad));
}

function escribirBloqueTextoCanvasPdf(ctx, texto, x, y, maxWidth, opciones = {}) {
    const {
        font = '400 32px Georgia, serif',
        color = '#231b13',
        lineHeight = 44
    } = opciones;

    ctx.save();
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';

    const lineas = Array.isArray(texto)
        ? texto
        : dividirTextoTarjetaEnLineas(ctx, String(texto || ''), maxWidth);

    lineas.forEach((linea, index) => {
        ctx.fillText(linea, x, y + index * lineHeight);
    });

    ctx.restore();

    return {
        lineas,
        height: lineas.length * lineHeight
    };
}

function dividirTextoCanvasPdfPorSaltos(ctx, texto, maxWidth) {
    const partes = String(texto || '').split(/\r?\n/);
    const lineas = [];

    partes.forEach((parte, indice) => {
        const limpia = parte.trim();

        if (!limpia) {
            lineas.push('');
        } else {
            lineas.push(...dividirTextoTarjetaEnLineas(ctx, limpia, maxWidth));
        }

        if (indice === partes.length - 1) return;
        if (limpia && partes[indice + 1]?.trim()) {
            // La siguiente parte ya arranca en una nueva línea por sí misma.
        }
    });

    return lineas.length > 0 ? lineas : [''];
}

function renderizarPaginasLectioCanvasPdf(lectio) {
    const fecha = new Date().toLocaleDateString('es-AR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
    const config = {
        width: 1240,
        height: 1754,
        marginX: 92,
        marginBottom: 92
    };
    const contentWidth = config.width - (config.marginX * 2);
    const paginas = [];
    let pagina = crearPaginaCanvasLectioPdf(config.width, config.height);
    if (!pagina) {
        throw new Error('No se pudo crear el canvas para el PDF');
    }

    paginas.push(pagina);

    const agregarPagina = () => {
        const nuevaPagina = crearPaginaCanvasLectioPdf(config.width, config.height);
        if (!nuevaPagina) {
            throw new Error('No se pudo crear una página adicional del PDF');
        }
        paginas.push(nuevaPagina);
        pagina = nuevaPagina;
        return pagina;
    };

    const dibujarCabeceraPrincipal = () => {
        const { ctx } = pagina;
        let y = pagina.y;

        y += escribirBloqueTextoCanvasPdf(ctx, 'Lectio Divina de Lumina', config.marginX, y, contentWidth, {
            font: '700 24px system-ui, sans-serif',
            color: '#b8860b',
            lineHeight: 30
        }).height;
        y += 16;

        y += escribirBloqueTextoCanvasPdf(ctx, lectio.referencia, config.marginX, y, contentWidth, {
            font: '700 56px Georgia, serif',
            color: '#231b13',
            lineHeight: 64
        }).height;
        y += 16;

        y += escribirBloqueTextoCanvasPdf(
            ctx,
            `${lectio.pasaje.length} versículo${lectio.pasaje.length === 1 ? '' : 's'} · Preparado el ${fecha}`,
            config.marginX,
            y,
            contentWidth,
            {
                font: '600 26px system-ui, sans-serif',
                color: '#7b6a58',
                lineHeight: 34
            }
        ).height;
        y += 22;

        ctx.save();
        ctx.strokeStyle = 'rgba(184, 134, 11, 0.24)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(config.marginX, y);
        ctx.lineTo(config.width - config.marginX, y);
        ctx.stroke();
        ctx.restore();

        pagina.y = y + 26;
    };

    const dibujarEncabezadoPasaje = (titulo = 'Cita bíblica elegida', subtitulo = '') => {
        const { ctx } = pagina;
        let y = pagina.y;

        y += escribirBloqueTextoCanvasPdf(ctx, titulo, config.marginX, y, contentWidth, {
            font: '700 24px system-ui, sans-serif',
            color: '#b8860b',
            lineHeight: 30
        }).height;

        if (subtitulo) {
            y += 12;
            y += escribirBloqueTextoCanvasPdf(ctx, subtitulo, config.marginX, y, contentWidth, {
                font: '600 22px system-ui, sans-serif',
                color: '#7b6a58',
                lineHeight: 30
            }).height;
        }

        pagina.y = y + 18;
    };

    const dibujarEntradaVersiculo = (item) => {
        const textoX = config.marginX + 92;
        const textoWidth = contentWidth - 92;
        const ctxMedicion = pagina.ctx;
        ctxMedicion.font = '400 34px Georgia, serif';
        const lineas = dividirTextoTarjetaEnLineas(ctxMedicion, String(item.texto || ''), textoWidth);
        const lineHeight = 48;
        const textoHeight = Math.max(56, lineas.length * lineHeight);
        const bloqueHeight = textoHeight + 28;

        if (pagina.y + bloqueHeight > config.height - config.marginBottom) {
            agregarPagina();
            dibujarEncabezadoPasaje('Cita bíblica elegida', 'Continuación del pasaje');
        }

        const { ctx } = pagina;
        const yInicial = pagina.y;

        ctx.save();
        ctx.fillStyle = 'rgba(184, 134, 11, 0.14)';
        ctx.beginPath();
        ctx.arc(config.marginX + 28, yInicial + 28, 28, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#b8860b';
        ctx.font = '800 24px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(item.versiculo), config.marginX + 28, yInicial + 28);
        ctx.restore();

        escribirBloqueTextoCanvasPdf(ctx, lineas, textoX, yInicial, textoWidth, {
            font: '400 34px Georgia, serif',
            color: '#231b13',
            lineHeight
        });

        const separadorY = yInicial + bloqueHeight - 4;
        ctx.save();
        ctx.strokeStyle = 'rgba(184, 134, 11, 0.14)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(config.marginX, separadorY);
        ctx.lineTo(config.width - config.marginX, separadorY);
        ctx.stroke();
        ctx.restore();

        pagina.y = yInicial + bloqueHeight + 10;
    };

    const estimarAlturaBloqueLectio = (bloque, anchoInterno) => {
        const { ctx } = pagina;
        ctx.font = '600 22px system-ui, sans-serif';
        const lineasGuia = dividirTextoTarjetaEnLineas(ctx, bloque.guia, anchoInterno);

        if (bloque.respuesta) {
            ctx.font = '600 24px system-ui, sans-serif';
            const lineasRespuesta = dividirTextoCanvasPdfPorSaltos(ctx, bloque.respuesta, anchoInterno - 40);
            const alturaRespuesta = Math.max(92, (lineasRespuesta.length * 34) + 36);
            return 28 + 40 + (lineasGuia.length * 32) + 24 + alturaRespuesta + 18;
        }

        return 28 + 40 + (lineasGuia.length * 32) + 26 + (bloque.lineas * 48) + 18;
    };

    const dibujarSeccionLectio = () => {
        const bloques = obtenerBloquesLectioParaPDF(lectio);
        const cardX = config.marginX;
        const cardY = pagina.y + 18;
        const cardW = contentWidth;
        const innerX = cardX + 38;
        const innerW = cardW - 76;
        const alturaBloques = bloques.reduce((total, bloque) => total + estimarAlturaBloqueLectio(bloque, innerW), 0);
        const cardH = 130 + alturaBloques + 34;

        if (cardY + cardH > config.height - config.marginBottom) {
            agregarPagina();
        }

        const yBase = pagina.y + 18;
        const alturaRecalculada = 130 + bloques.reduce((total, bloque) => total + estimarAlturaBloqueLectio(bloque, innerW), 0) + 34;
        const { ctx } = pagina;

        ctx.save();
        trazarRectanguloRedondeado(ctx, cardX, yBase, cardW, alturaRecalculada, 28);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.74)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(184, 134, 11, 0.18)';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();

        let y = yBase + 34;

        y += escribirBloqueTextoCanvasPdf(ctx, 'Tipo retiro', innerX, y, innerW, {
            font: '800 22px system-ui, sans-serif',
            color: '#b8860b',
            lineHeight: 28
        }).height;
        y += 10;

        y += escribirBloqueTextoCanvasPdf(ctx, 'Hoja de Lectio para compartir', innerX, y, innerW, {
            font: '700 42px Georgia, serif',
            color: '#231b13',
            lineHeight: 48
        }).height;
        y += 12;

        y += escribirBloqueTextoCanvasPdf(
            ctx,
            'Llevá este pasaje a un encuentro, una clase o un retiro con preguntas guía y espacio listo para escribir las tres respuestas.',
            innerX,
            y,
            innerW,
            {
                font: '600 23px system-ui, sans-serif',
                color: '#7b6a58',
                lineHeight: 32
            }
        ).height;
        y += 18;

        bloques.forEach((bloque, indice) => {
            y += escribirBloqueTextoCanvasPdf(ctx, bloque.eyebrow, innerX, y, innerW, {
                font: '800 20px system-ui, sans-serif',
                color: '#b8860b',
                lineHeight: 26
            }).height;
            y += 6;

            y += escribirBloqueTextoCanvasPdf(ctx, bloque.titulo, innerX, y, innerW, {
                font: '700 30px Georgia, serif',
                color: '#231b13',
                lineHeight: 36
            }).height;
            y += 8;

            y += escribirBloqueTextoCanvasPdf(ctx, bloque.guia, innerX, y, innerW, {
                font: '600 22px system-ui, sans-serif',
                color: '#7b6a58',
                lineHeight: 30
            }).height;
            y += 16;

            if (bloque.respuesta) {
                ctx.font = '600 24px system-ui, sans-serif';
                const lineasRespuesta = dividirTextoCanvasPdfPorSaltos(ctx, bloque.respuesta, innerW - 40);
                const alturaRespuesta = Math.max(92, (lineasRespuesta.length * 34) + 36);

                ctx.save();
                trazarRectanguloRedondeado(ctx, innerX, y, innerW, alturaRespuesta, 20);
                ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
                ctx.fill();
                ctx.strokeStyle = 'rgba(184, 134, 11, 0.16)';
                ctx.lineWidth = 2;
                ctx.stroke();
                ctx.restore();

                escribirBloqueTextoCanvasPdf(ctx, lineasRespuesta, innerX + 20, y + 18, innerW - 40, {
                    font: '600 24px system-ui, sans-serif',
                    color: '#231b13',
                    lineHeight: 34
                });

                y += alturaRespuesta + 12;
            } else {
                for (let linea = 0; linea < bloque.lineas; linea++) {
                    const lineaY = y + (linea * 48);
                    ctx.save();
                    ctx.fillStyle = 'rgba(123, 106, 88, 0.85)';
                    ctx.font = '700 18px system-ui, sans-serif';
                    ctx.textAlign = 'right';
                    ctx.textBaseline = 'middle';
                    ctx.fillText(String(linea + 1), innerX + 10, lineaY + 22);

                    ctx.strokeStyle = 'rgba(184, 134, 11, 0.32)';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.moveTo(innerX + 28, lineaY + 22);
                    ctx.lineTo(cardX + cardW - 34, lineaY + 22);
                    ctx.stroke();
                    ctx.restore();
                }

                y += (bloque.lineas * 48) + 12;
            }

            if (indice < bloques.length - 1) {
                ctx.save();
                ctx.strokeStyle = 'rgba(184, 134, 11, 0.14)';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(innerX, y);
                ctx.lineTo(cardX + cardW - 38, y);
                ctx.stroke();
                ctx.restore();
                y += 22;
            }
        });

        pagina.y = yBase + alturaRecalculada + 20;
    };

    const dibujarPiePaginas = () => {
        paginas.forEach(item => {
            const { ctx } = item;
            ctx.save();
            ctx.font = '600 18px system-ui, sans-serif';
            ctx.fillStyle = '#7b6a58';
            ctx.textAlign = 'right';
            ctx.textBaseline = 'bottom';
            ctx.fillText('Generado desde Lumina', config.width - config.marginX, config.height - 34);
            ctx.restore();
        });
    };

    dibujarCabeceraPrincipal();
    dibujarEncabezadoPasaje('Cita bíblica elegida');
    lectio.pasaje.forEach(item => dibujarEntradaVersiculo(item));
    dibujarSeccionLectio();
    dibujarPiePaginas();

    return paginas.map(item => item.canvas);
}

function crearBlobPdfDesdeJpegs(paginas) {
    const anchoPagina = 595.28;
    const altoPagina = 841.89;
    const objetos = new Map();
    const referenciasPaginas = [];
    let siguienteId = 3;

    paginas.forEach((pagina, indice) => {
        const idPagina = siguienteId++;
        const idContenido = siguienteId++;
        const idImagen = siguienteId++;
        const nombreImagen = `Im${indice + 1}`;
        const contenido = convertirTextoABytesPdf(
            `q\n${anchoPagina.toFixed(2)} 0 0 ${altoPagina.toFixed(2)} 0 0 cm\n/${nombreImagen} Do\nQ\n`
        );

        referenciasPaginas.push(`${idPagina} 0 R`);
        objetos.set(idContenido, {
            tipo: 'stream',
            cabecera: `<< /Length ${contenido.length} >>\nstream\n`,
            bytes: contenido
        });
        objetos.set(idImagen, {
            tipo: 'stream',
            cabecera: `<< /Type /XObject /Subtype /Image /Width ${pagina.width} /Height ${pagina.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${pagina.bytes.length} >>\nstream\n`,
            bytes: pagina.bytes
        });
        objetos.set(idPagina, {
            tipo: 'texto',
            contenido: `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${anchoPagina.toFixed(2)} ${altoPagina.toFixed(2)}] /Resources << /ProcSet [/PDF /ImageC] /XObject << /${nombreImagen} ${idImagen} 0 R >> >> /Contents ${idContenido} 0 R >>`
        });
    });

    objetos.set(1, {
        tipo: 'texto',
        contenido: '<< /Type /Catalog /Pages 2 0 R >>'
    });
    objetos.set(2, {
        tipo: 'texto',
        contenido: `<< /Type /Pages /Kids [${referenciasPaginas.join(' ')}] /Count ${paginas.length} >>`
    });

    const ids = [...objetos.keys()].sort((a, b) => a - b);
    const maxId = ids[ids.length - 1] || 0;
    const offsets = new Array(maxId + 1).fill(0);
    const bloques = [new Uint8Array([37, 80, 68, 70, 45, 49, 46, 52, 10, 37, 255, 255, 255, 255, 10])];
    let offsetActual = bloques[0].length;

    ids.forEach(id => {
        offsets[id] = offsetActual;
        const objeto = objetos.get(id);
        let bloque;

        if (objeto.tipo === 'stream') {
            bloque = concatenarBytesPdf([
                convertirTextoABytesPdf(`${id} 0 obj\n`),
                convertirTextoABytesPdf(objeto.cabecera),
                objeto.bytes,
                convertirTextoABytesPdf('\nendstream\nendobj\n')
            ]);
        } else {
            bloque = concatenarBytesPdf([
                convertirTextoABytesPdf(`${id} 0 obj\n${objeto.contenido}\nendobj\n`)
            ]);
        }

        bloques.push(bloque);
        offsetActual += bloque.length;
    });

    let xref = `xref\n0 ${maxId + 1}\n0000000000 65535 f \n`;
    for (let i = 1; i <= maxId; i++) {
        xref += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
    }
    xref += `trailer\n<< /Size ${maxId + 1} /Root 1 0 R >>\nstartxref\n${offsetActual}\n%%EOF`;
    bloques.push(convertirTextoABytesPdf(xref));

    return new Blob(bloques, { type: 'application/pdf' });
}

async function generarBlobPdfLectioMovil(lectio) {
    const canvases = renderizarPaginasLectioCanvasPdf(lectio);
    const paginas = [];

    for (const canvas of canvases) {
        paginas.push({
            width: canvas.width,
            height: canvas.height,
            bytes: await convertirCanvasAJpegBytes(canvas, 0.9)
        });
    }

    return crearBlobPdfDesdeJpegs(paginas);
}

function renderizarPaginasColeccionCanvasPdf(coleccion) {
    const fecha = new Date().toLocaleDateString('es-AR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
    const versiculosOrdenados = obtenerVersiculosColeccionOrdenados(coleccion);
    const config = {
        width: 1240,
        height: 1754,
        marginX: 92,
        marginBottom: 92
    };
    const contentWidth = config.width - (config.marginX * 2);
    const paginas = [];
    let pagina = crearPaginaCanvasLectioPdf(config.width, config.height);
    if (!pagina) {
        throw new Error('No se pudo crear el canvas para el PDF de colección');
    }

    paginas.push(pagina);

    const agregarPagina = () => {
        const nuevaPagina = crearPaginaCanvasLectioPdf(config.width, config.height);
        if (!nuevaPagina) {
            throw new Error('No se pudo crear una página adicional del PDF de colección');
        }
        paginas.push(nuevaPagina);
        pagina = nuevaPagina;
        return pagina;
    };

    const dibujarCabeceraPrincipal = () => {
        const { ctx } = pagina;
        let y = pagina.y;

        y += escribirBloqueTextoCanvasPdf(ctx, 'Colección de Lumina', config.marginX, y, contentWidth, {
            font: '700 24px system-ui, sans-serif',
            color: '#b8860b',
            lineHeight: 30
        }).height;
        y += 16;

        y += escribirBloqueTextoCanvasPdf(ctx, coleccion.nombre, config.marginX, y, contentWidth, {
            font: '700 56px Georgia, serif',
            color: '#231b13',
            lineHeight: 64
        }).height;
        y += 16;

        y += escribirBloqueTextoCanvasPdf(
            ctx,
            `${versiculosOrdenados.length} versículo${versiculosOrdenados.length === 1 ? '' : 's'} · Preparado el ${fecha}`,
            config.marginX,
            y,
            contentWidth,
            {
                font: '600 26px system-ui, sans-serif',
                color: '#7b6a58',
                lineHeight: 34
            }
        ).height;
        y += 22;

        ctx.save();
        ctx.strokeStyle = 'rgba(184, 134, 11, 0.24)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(config.marginX, y);
        ctx.lineTo(config.width - config.marginX, y);
        ctx.stroke();
        ctx.restore();

        pagina.y = y + 26;
    };

    const dibujarEncabezadoListado = (titulo = 'Versículos elegidos', subtitulo = '') => {
        const { ctx } = pagina;
        let y = pagina.y;

        y += escribirBloqueTextoCanvasPdf(ctx, titulo, config.marginX, y, contentWidth, {
            font: '700 24px system-ui, sans-serif',
            color: '#b8860b',
            lineHeight: 30
        }).height;

        if (subtitulo) {
            y += 12;
            y += escribirBloqueTextoCanvasPdf(ctx, subtitulo, config.marginX, y, contentWidth, {
                font: '600 22px system-ui, sans-serif',
                color: '#7b6a58',
                lineHeight: 30
            }).height;
        }

        pagina.y = y + 18;
    };

    const dibujarEntradaColeccion = (item, index) => {
        const referencia = formatearReferenciaCompartida(item.libro, item.capitulo, item.versiculo);
        const textoX = config.marginX + 92;
        const textoWidth = contentWidth - 92;
        const ctxMedicion = pagina.ctx;

        ctxMedicion.font = '800 23px system-ui, sans-serif';
        const lineasReferencia = dividirTextoTarjetaEnLineas(ctxMedicion, referencia, textoWidth);
        ctxMedicion.font = '400 34px Georgia, serif';
        const lineasTexto = dividirTextoTarjetaEnLineas(ctxMedicion, String(item.texto || ''), textoWidth);

        const refHeight = Math.max(30, lineasReferencia.length * 30);
        const textoHeight = Math.max(56, lineasTexto.length * 48);
        const bloqueHeight = refHeight + textoHeight + 36;

        if (pagina.y + bloqueHeight > config.height - config.marginBottom) {
            agregarPagina();
            dibujarEncabezadoListado('Versículos elegidos', 'Continuación de la colección');
        }

        const { ctx } = pagina;
        const yInicial = pagina.y;

        ctx.save();
        ctx.fillStyle = 'rgba(184, 134, 11, 0.14)';
        ctx.beginPath();
        ctx.arc(config.marginX + 28, yInicial + 28, 28, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#b8860b';
        ctx.font = '800 24px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(index + 1), config.marginX + 28, yInicial + 28);
        ctx.restore();

        escribirBloqueTextoCanvasPdf(ctx, lineasReferencia, textoX, yInicial, textoWidth, {
            font: '800 23px system-ui, sans-serif',
            color: '#b8860b',
            lineHeight: 30
        });
        escribirBloqueTextoCanvasPdf(ctx, lineasTexto, textoX, yInicial + refHeight + 6, textoWidth, {
            font: '400 34px Georgia, serif',
            color: '#231b13',
            lineHeight: 48
        });

        const separadorY = yInicial + bloqueHeight - 6;
        ctx.save();
        ctx.strokeStyle = 'rgba(184, 134, 11, 0.14)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(config.marginX, separadorY);
        ctx.lineTo(config.width - config.marginX, separadorY);
        ctx.stroke();
        ctx.restore();

        pagina.y = yInicial + bloqueHeight + 10;
    };

    const dibujarEcoDeLaPalabra = () => {
        agregarPagina();
        const { ctx } = pagina;
        const cardX = config.marginX;
        const cardY = pagina.y + 18;
        const cardW = contentWidth;
        const cardH = 1180;
        const innerX = cardX + 38;
        const innerW = cardW - 76;

        ctx.save();
        trazarRectanguloRedondeado(ctx, cardX, cardY, cardW, cardH, 28);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.74)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(184, 134, 11, 0.18)';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();

        let y = cardY + 34;

        y += escribirBloqueTextoCanvasPdf(ctx, 'Tipo Lectio Divina', innerX, y, innerW, {
            font: '800 22px system-ui, sans-serif',
            color: '#b8860b',
            lineHeight: 28
        }).height;
        y += 10;

        y += escribirBloqueTextoCanvasPdf(ctx, 'Eco de la Palabra', innerX, y, innerW, {
            font: '700 42px Georgia, serif',
            color: '#231b13',
            lineHeight: 48
        }).height;
        y += 12;

        y += escribirBloqueTextoCanvasPdf(
            ctx,
            'Un espacio final para anotar luces, resonancias, ideas para compartir o una oración nacida de esta colección.',
            innerX,
            y,
            innerW,
            {
                font: '600 23px system-ui, sans-serif',
                color: '#7b6a58',
                lineHeight: 32
            }
        ).height;
        y += 24;

        for (let linea = 0; linea < 11; linea++) {
            const lineaY = y + (linea * 68);
            ctx.save();
            ctx.fillStyle = 'rgba(123, 106, 88, 0.85)';
            ctx.font = '700 18px system-ui, sans-serif';
            ctx.textAlign = 'right';
            ctx.textBaseline = 'middle';
            ctx.fillText(String(linea + 1), innerX + 10, lineaY + 22);

            ctx.strokeStyle = 'rgba(184, 134, 11, 0.32)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(innerX + 28, lineaY + 22);
            ctx.lineTo(cardX + cardW - 34, lineaY + 22);
            ctx.stroke();
            ctx.restore();
        }

        pagina.y = cardY + cardH + 20;
    };

    const dibujarPiePaginas = () => {
        paginas.forEach(item => {
            const { ctx } = item;
            ctx.save();
            ctx.font = '600 18px system-ui, sans-serif';
            ctx.fillStyle = '#7b6a58';
            ctx.textAlign = 'right';
            ctx.textBaseline = 'bottom';
            ctx.fillText('Generado desde Lumina', config.width - config.marginX, config.height - 34);
            ctx.restore();
        });
    };

    dibujarCabeceraPrincipal();
    dibujarEncabezadoListado('Versículos elegidos');
    versiculosOrdenados.forEach((item, index) => dibujarEntradaColeccion(item, index));
    dibujarEcoDeLaPalabra();
    dibujarPiePaginas();

    return paginas.map(item => item.canvas);
}

async function generarBlobPdfColeccionMovil(coleccion) {
    const canvases = renderizarPaginasColeccionCanvasPdf(coleccion);
    const paginas = [];

    for (const canvas of canvases) {
        paginas.push({
            width: canvas.width,
            height: canvas.height,
            bytes: await convertirCanvasAJpegBytes(canvas, 0.9)
        });
    }

    return crearBlobPdfDesdeJpegs(paginas);
}

async function compartirColeccionComoPdfArchivo(coleccion) {
    const blob = await generarBlobPdfColeccionMovil(coleccion);
    const nombreArchivo = obtenerNombreArchivoColeccionPdf(coleccion);
    const archivo = typeof File !== 'undefined'
        ? new File([blob], nombreArchivo, { type: 'application/pdf' })
        : null;

    if (usarCompartirNativoParaPdf() && archivo && navigator.share) {
        const datosCompartir = {
            title: `Colección: ${coleccion.nombre}`,
            text: `${coleccion.nombre}\nCompartido desde Lumina`,
            files: [archivo]
        };
        const puedeCompartirArchivo = !navigator.canShare || navigator.canShare({ files: [archivo] });

        if (puedeCompartirArchivo) {
            try {
                await navigator.share(datosCompartir);
                lanzarToast('PDF listo para compartir');
                return true;
            } catch (errorCompartir) {
                if (errorCompartir && errorCompartir.name === 'AbortError') {
                    return true;
                }
                console.warn('No se pudo compartir el PDF de la colección directamente. Probamos con descarga.', errorCompartir);
            }
        }
    }

    descargarBlobCompartido(blob, nombreArchivo);
    lanzarToast('Tu navegador descargó la colección en PDF');
    return true;
}

async function compartirLectioComoPdfArchivo(lectio) {
    const blob = await generarBlobPdfLectioMovil(lectio);
    const nombreArchivo = obtenerNombreArchivoLectioPdf(lectio);
    const archivo = typeof File !== 'undefined'
        ? new File([blob], nombreArchivo, { type: 'application/pdf' })
        : null;

    if (usarCompartirNativoParaPdf() && archivo && navigator.share) {
        const datosCompartir = {
            title: `Lectio: ${lectio.referencia}`,
            text: `${lectio.referencia}\nCompartido desde Lumina`,
            files: [archivo]
        };
        const puedeCompartirArchivo = !navigator.canShare || navigator.canShare({ files: [archivo] });

        if (puedeCompartirArchivo) {
            try {
                await navigator.share(datosCompartir);
                lanzarToast('PDF listo para compartir');
                return true;
            } catch (errorCompartir) {
                if (errorCompartir && errorCompartir.name === 'AbortError') {
                    return true;
                }
                console.warn('No se pudo compartir el PDF directamente. Probamos con descarga.', errorCompartir);
            }
        }
    }

    descargarBlobCompartido(blob, nombreArchivo);
    lanzarToast('Tu navegador descargó la Lectio en PDF');
    return true;
}

function abrirImpresionColeccion(html) {
    const iframe = document.createElement('iframe');
    if (!iframe) return false;

    iframe.setAttribute('aria-hidden', 'true');
    iframe.tabIndex = -1;
    Object.assign(iframe.style, {
        position: 'fixed',
        right: '0',
        bottom: '0',
        width: '1px',
        height: '1px',
        border: '0',
        opacity: '0',
        pointerEvents: 'none'
    });

    let impresionLanzada = false;
    const limpiar = () => {
        setTimeout(() => iframe.remove(), 1200);
    };

    const lanzarImpresion = () => {
        if (impresionLanzada) return;
        impresionLanzada = true;

        const destino = iframe.contentWindow;
        if (!destino || typeof destino.print !== 'function') {
            limpiar();
            lanzarToast('No se pudo abrir el diálogo para PDF en este navegador');
            return;
        }

        try {
            destino.onafterprint = () => limpiar();
        } catch (_) {
            // Algunos navegadores móviles no permiten asignar este callback.
        }

        setTimeout(() => {
            try {
                destino.focus();
                destino.print();
                limpiar();
            } catch (error) {
                console.error('No se pudo abrir el diálogo de impresión:', error);
                limpiar();
                lanzarToast('No se pudo abrir el diálogo para PDF en este navegador');
            }
        }, 280);
    };

    iframe.onload = lanzarImpresion;
    document.body.appendChild(iframe);

    if ('srcdoc' in iframe) {
        iframe.srcdoc = html;
    } else {
        const doc = iframe.contentWindow?.document;
        if (!doc) {
            iframe.remove();
            return false;
        }
        doc.open();
        doc.write(html);
        doc.close();
        setTimeout(lanzarImpresion, 280);
    }

    return true;
}

async function exportarColeccionComoPDF(coleccionId) {
    const coleccion = obtenerColeccionVersiculosPorId(coleccionId);
    if (!coleccion) {
        lanzarToast('No encontramos esa colección');
        return;
    }

    if (coleccion.versiculos.length === 0) {
        lanzarToast('La colección está vacía');
        return;
    }

    try {
        await compartirColeccionComoPdfArchivo(coleccion);
        return;
    } catch (error) {
        console.error('No se pudo generar el PDF real de la colección:', error);
        lanzarToast('No se pudo preparar el PDF real. Abrimos la vista clásica.');
    }

    const html = generarHtmlColeccionParaPDF(coleccion);
    const inicioCorrecto = abrirImpresionColeccion(html);
    if (!inicioCorrecto) {
        lanzarToast('No se pudo preparar la exportación a PDF');
        return;
    }

    lanzarToast('Se abrió el diálogo para guardar o compartir el PDF');
}

async function exportarLectioComoPDF() {
    const lectio = obtenerDatosLectioActualParaPDF();
    if (!lectio) {
        lanzarToast('Elegí primero un pasaje válido para la Lectio');
        return;
    }

    try {
        await compartirLectioComoPdfArchivo(lectio);
        return;
    } catch (error) {
        console.error('No se pudo generar el PDF real de la Lectio:', error);
        lanzarToast('No se pudo preparar el PDF real. Abrimos la vista clásica.');
    }

    const html = generarHtmlLectioParaPDF(lectio);
    const inicioCorrecto = abrirImpresionColeccion(html);
    if (!inicioCorrecto) {
        lanzarToast('No se pudo preparar la exportación a PDF');
        return;
    }

    lanzarToast('Se abrió el diálogo para guardar o compartir el PDF');
}

function limpiarAutorComentario(autor) {
    return String(autor || "")
        .replace(/^comentario de\s+/i, "")
        .trim();
}

function compartirComentario(libro, capitulo, versiculo, autor, texto) {
    const autorLimpio = limpiarAutorComentario(autor);
    const referencia = formatearReferenciaComentarioTradicion(libro, capitulo, versiculo);
    const textoLimpio = String(texto || '').trim();
    const encabezado = referencia
        ? `Comentario de ${autorLimpio}, de ${referencia}:`
        : `Comentario de ${autorLimpio}:`;
    const contenido = `${encabezado}\n${textoLimpio}\n- Compartido desde Lumina`;
    compartirTexto(contenido, referencia ? `Comentario de ${autorLimpio} sobre ${referencia}` : `Comentario de ${autorLimpio}`);
}

function compartirNota(libro, capitulo, versiculo, texto) {
    const referencia = formatearReferenciaCompartida(libro, capitulo, versiculo);
    const textoLimpio = String(texto || '').trim();
    const encabezado = referencia
        ? `Nota propia sobre ${referencia}:`
        : 'Nota propia:';
    const contenido = `${encabezado}\n${textoLimpio}\n- Compartido desde Lumina`;
    compartirTexto(contenido, referencia ? `Nota propia sobre ${referencia}` : 'Nota propia');
}

// --------------------------------------------------------------
// 9. MODO OSCURO
// --------------------------------------------------------------
let vozActiva = null;
let btnAudioActivo = null;  // Rastrear qué botón de audio está en reproducción
let leyendoCapituloCompleto = false;

// Variables para rastrear versículo en reproducción
let versiculoActualEnLectura = null; // { libro, capitulo, versiculo }
let listaVersiculosEnCapitulo = []; // Array de versículos en orden

// Variables para mantener reproducción con pantalla apagada
let reproduccionActiva = false; // Track if actively playing
let intentosReanudacion = 0; // Counter para intentos de reanudación
const MAX_INTENTOS_REANUDACION = 3; // Máximo de intentos antes de renunciar
let tokenLecturaActiva = 0;
let timeoutLecturaActiva = null;
let speechSynthesisDesbloqueada = false;
let vozEspanolPrecargada = null;
let listenerVocesLecturaRegistrado = false;
const VELOCIDAD_LECTURA_DEFAULT = 0.92;
const VELOCIDADES_LECTURA_PERMITIDAS = [0.8, 0.92, 1, 1.15, 1.3];
let temporizadorLecturaMinutos = 0;
let timeoutTemporizadorLectura = null;
let colaLecturaPendiente = [];

function normalizarVelocidadLectura(valor) {
    const numero = Number.parseFloat(valor);
    if (!Number.isFinite(numero)) return VELOCIDAD_LECTURA_DEFAULT;

    const velocidadPermitida = VELOCIDADES_LECTURA_PERMITIDAS.find(item => Math.abs(item - numero) < 0.01);
    return velocidadPermitida || VELOCIDAD_LECTURA_DEFAULT;
}

function obtenerVelocidadLectura() {
    return normalizarVelocidadLectura(leerPersistencia(CLAVE_VELOCIDAD_LECTURA, String(VELOCIDAD_LECTURA_DEFAULT)));
}

function aplicarVelocidadLectura(valor, { guardar = true } = {}) {
    const velocidad = normalizarVelocidadLectura(valor);
    const selector = document.getElementById('selector-velocidad-lectura');
    if (selector && selector.value !== String(velocidad)) {
        selector.value = String(velocidad);
    }

    if (guardar) {
        escribirPersistencia(CLAVE_VELOCIDAD_LECTURA, String(velocidad));
    }

    return velocidad;
}

function obtenerResumenContinuarLectura() {
    const progreso = obtenerProgresoContinuarLectura();
    if (!progreso?.libro) return '';

    if (Number.isFinite(progreso.capitulo) && Number.isFinite(progreso.versiculo)) {
        return formatearReferenciaCompartida(progreso.libro, progreso.capitulo, progreso.versiculo);
    }

    if (Number.isFinite(progreso.capitulo)) {
        return `${progreso.libro} ${progreso.capitulo}`;
    }

    return progreso.libro;
}

function actualizarEstadoColaLectura() {
    const estado = document.getElementById('estado-cola-lectura');
    const btnContinuar = document.getElementById('btn-continuar-lectura-global');
    const btnVaciar = document.getElementById('btn-vaciar-cola-lectura');
    const totalCola = colaLecturaPendiente.length;
    const resumenContinuar = obtenerResumenContinuarLectura();

    if (estado) {
        if (totalCola > 0) {
            estado.textContent = `${totalCola} pendiente${totalCola === 1 ? '' : 's'} en cola`;
        } else if (resumenContinuar) {
            estado.textContent = `Continuar desde ${resumenContinuar}`;
        } else {
            estado.textContent = 'Cola vacía';
        }
    }

    if (btnContinuar) {
        const hayAlgoParaContinuar = totalCola > 0 || Boolean(resumenContinuar);
        btnContinuar.disabled = !hayAlgoParaContinuar;
        btnContinuar.title = totalCola > 0 ? 'Reproducir cola' : 'Continuar lectura';
        btnContinuar.setAttribute('aria-label', totalCola > 0 ? 'Reproducir cola de lectura' : 'Continuar lectura en voz alta guardada');
        const texto = totalCola > 0 ? 'Reproducir cola' : 'Continuar';
        const textoBoton = btnContinuar.querySelector('span');
        if (textoBoton) textoBoton.textContent = texto;
    }

    if (btnVaciar) {
        btnVaciar.disabled = totalCola === 0;
    }

    const modalCola = document.getElementById('modal-cola-lectura');
    if (modalCola && !modalCola.classList.contains('hidden')) {
        renderizarContenidoModalColaLectura();
    }
}

function normalizarItemLecturaCola(item) {
    if (!item) return null;

    const libro = resolverNombreLibroBiblico(item.libro);
    const capitulo = Number(item.capitulo);
    const versiculo = Number(item.versiculo);
    const texto = String(item.texto || bibleContent[libro]?.[capitulo]?.[versiculo] || '').trim();

    if (!libro || !Number.isFinite(capitulo) || !Number.isFinite(versiculo) || !texto) return null;

    return {
        libro,
        capitulo,
        versiculo,
        texto
    };
}

function agregarItemsAColaLectura(items, mensaje = 'Agregado a la cola') {
    const normalizados = (Array.isArray(items) ? items : [items])
        .map(normalizarItemLecturaCola)
        .filter(Boolean);

    if (normalizados.length === 0) {
        lanzarToast('No hay texto disponible para agregar a la cola');
        return false;
    }

    colaLecturaPendiente.push(...normalizados);
    actualizarEstadoColaLectura();
    lanzarToast(mensaje);
    return true;
}

function agregarVersiculoAColaLectura(libro, capitulo, versiculo, texto) {
    const referencia = formatearReferenciaCompartida(libro, capitulo, versiculo);
    agregarItemsAColaLectura(
        { libro, capitulo, versiculo, texto },
        `${referencia} agregado a la cola`
    );
}

function vaciarColaLectura() {
    if (colaLecturaPendiente.length === 0) {
        lanzarToast('La cola ya está vacía');
        actualizarEstadoColaLectura();
        return;
    }

    colaLecturaPendiente = [];
    actualizarEstadoColaLectura();
    lanzarToast('Cola de lectura vaciada');
}

function quitarItemColaLectura(indice) {
    if (!Number.isInteger(indice) || indice < 0 || indice >= colaLecturaPendiente.length) return;

    colaLecturaPendiente.splice(indice, 1);
    actualizarEstadoColaLectura();
    lanzarToast('Quitado de la cola');
}

function asegurarModalColaLectura() {
    let modal = document.getElementById('modal-cola-lectura');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'modal-cola-lectura';
    modal.className = 'modal-cola-lectura hidden';
    modal.innerHTML = `
        <div class="modal-cola-lectura-card" role="dialog" aria-modal="true" aria-labelledby="modal-cola-lectura-titulo" onclick="event.stopPropagation()">
            <div class="modal-cola-lectura-header">
                <div>
                    <p class="modal-cola-lectura-eyebrow">Audio de Lumina</p>
                    <h3 id="modal-cola-lectura-titulo" class="modal-cola-lectura-title">Cola de lectura</h3>
                    <p class="modal-cola-lectura-subtitle" data-cola-lectura-subtitulo></p>
                </div>
                <button type="button" class="modal-cola-lectura-close" aria-label="Cerrar cola de lectura">
                    <i class="fas fa-times" aria-hidden="true"></i>
                </button>
            </div>
            <div class="modal-cola-lectura-list" data-cola-lectura-lista></div>
            <div class="modal-cola-lectura-actions">
                <button type="button" class="modal-cola-lectura-btn" data-cola-lectura-vaciar>
                    <i class="fas fa-list-check" aria-hidden="true"></i>
                    <span>Vaciar cola</span>
                </button>
                <button type="button" class="modal-cola-lectura-btn modal-cola-lectura-btn-primary" data-cola-lectura-reproducir>
                    <i class="fas fa-play" aria-hidden="true"></i>
                    <span>Reproducir cola</span>
                </button>
            </div>
        </div>
    `;

    modal.addEventListener('click', cerrarModalColaLectura);
    modal.querySelector('.modal-cola-lectura-close')?.addEventListener('click', cerrarModalColaLectura);
    modal.querySelector('[data-cola-lectura-vaciar]')?.addEventListener('click', () => {
        vaciarColaLectura();
        renderizarContenidoModalColaLectura();
    });
    modal.querySelector('[data-cola-lectura-reproducir]')?.addEventListener('click', () => {
        cerrarModalColaLectura();
        reproducirColaLectura();
    });

    document.addEventListener('keydown', event => {
        const modalActual = document.getElementById('modal-cola-lectura');
        if (!modalActual || modalActual.classList.contains('hidden')) return;
        if (event.key === 'Escape') {
            event.preventDefault();
            cerrarModalColaLectura();
        }
    });

    document.body.appendChild(modal);
    return modal;
}

function renderizarContenidoModalColaLectura() {
    const modal = document.getElementById('modal-cola-lectura');
    if (!modal) return;

    const lista = modal.querySelector('[data-cola-lectura-lista]');
    const subtitulo = modal.querySelector('[data-cola-lectura-subtitulo]');
    const botonReproducir = modal.querySelector('[data-cola-lectura-reproducir]');
    const botonVaciar = modal.querySelector('[data-cola-lectura-vaciar]');
    const total = colaLecturaPendiente.length;

    if (subtitulo) {
        subtitulo.textContent = total === 0
            ? 'Todavía no agregaste versículos a la cola.'
            : `${total} versículo${total === 1 ? '' : 's'} pendiente${total === 1 ? '' : 's'}.`;
    }

    if (botonReproducir) botonReproducir.disabled = total === 0;
    if (botonVaciar) botonVaciar.disabled = total === 0;
    if (!lista) return;

    lista.innerHTML = '';

    if (total === 0) {
        const vacio = document.createElement('div');
        vacio.className = 'modal-cola-lectura-empty';
        vacio.textContent = 'Usá “Añadir a cola” desde el menú de un versículo para armar tu recorrido.';
        lista.appendChild(vacio);
        return;
    }

    colaLecturaPendiente.forEach((item, indice) => {
        const entrada = document.createElement('article');
        entrada.className = 'modal-cola-lectura-item';
        entrada.innerHTML = `
            <span class="modal-cola-lectura-number">${indice + 1}</span>
            <div>
                <p class="modal-cola-lectura-ref">${escapeHtml(formatearReferenciaCompartida(item.libro, item.capitulo, item.versiculo))}</p>
                <p class="modal-cola-lectura-text">${escapeHtml(truncarTextoFavorito(item.texto, 180))}</p>
            </div>
            <button type="button" class="modal-cola-lectura-remove" aria-label="Quitar ${escapeHtml(formatearReferenciaCompartida(item.libro, item.capitulo, item.versiculo))} de la cola">
                <i class="fas fa-times" aria-hidden="true"></i>
            </button>
        `;

        entrada.querySelector('.modal-cola-lectura-remove')?.addEventListener('click', () => {
            quitarItemColaLectura(indice);
        });

        lista.appendChild(entrada);
    });
}

function abrirModalColaLectura() {
    const modal = asegurarModalColaLectura();
    renderizarContenidoModalColaLectura();
    modal.classList.remove('hidden');
    requestAnimationFrame(() => {
        modal.querySelector('.modal-cola-lectura-close')?.focus();
    });
}

function cerrarModalColaLectura() {
    document.getElementById('modal-cola-lectura')?.classList.add('hidden');
}

function obtenerProgresoContinuarLectura() {
    try {
        const progreso = JSON.parse(leerPersistencia(CLAVE_CONTINUAR_LECTURA, 'null'));
        if (!progreso || typeof progreso !== 'object') return null;
        return progreso;
    } catch (error) {
        console.warn('No se pudo leer el punto de continuación:', error);
        return null;
    }
}

function guardarProgresoContinuarLectura(item, contexto = {}, indice = 0) {
    const normalizado = normalizarItemLecturaCola(item);
    if (!normalizado) return;

    const progreso = {
        tipo: contexto.tipo || 'versiculo',
        titulo: contexto.titulo || '',
        libroContexto: contexto.libro || normalizado.libro,
        capituloContexto: Number.isFinite(contexto.capitulo) ? contexto.capitulo : normalizado.capitulo,
        indice,
        updatedAt: new Date().toISOString(),
        ...normalizado
    };

    escribirPersistencia(CLAVE_CONTINUAR_LECTURA, JSON.stringify(progreso));
    actualizarEstadoColaLectura();
}

function buscarIndiceSecuenciaPorReferencia(secuencia, progreso) {
    return secuencia.findIndex(item =>
        item?.libro === progreso.libro
        && Number(item.capitulo) === Number(progreso.capitulo)
        && Number(item.versiculo) === Number(progreso.versiculo)
    );
}

function construirContinuacionLectura(progreso) {
    if (!progreso?.libro) return null;

    const tipo = progreso.tipo || 'versiculo';
    const itemActual = normalizarItemLecturaCola(progreso);
    if (!itemActual) return null;

    if (tipo === 'libro') {
        const secuenciaLibro = construirSecuenciaLecturaLibro(progreso.libroContexto || progreso.libro);
        const indice = buscarIndiceSecuenciaPorReferencia(secuenciaLibro, progreso);
        return {
            secuencia: secuenciaLibro.slice(Math.max(0, indice)),
            contexto: {
                tipo: 'libro',
                libro: progreso.libroContexto || progreso.libro,
                titulo: progreso.titulo || progreso.libroContexto || progreso.libro
            }
        };
    }

    if (tipo === 'capitulo') {
        const libro = progreso.libroContexto || progreso.libro;
        const capitulo = Number(progreso.capituloContexto || progreso.capitulo);
        const secuenciaCapitulo = construirListaVersiculosCapitulo(libro, capitulo);
        const indice = buscarIndiceSecuenciaPorReferencia(secuenciaCapitulo, progreso);
        return {
            secuencia: secuenciaCapitulo.slice(Math.max(0, indice)),
            contexto: {
                tipo: 'capitulo',
                libro,
                capitulo,
                titulo: progreso.titulo || `${libro} ${capitulo}`
            }
        };
    }

    return {
        secuencia: [itemActual],
        contexto: {
            tipo: 'versiculo',
            libro: itemActual.libro,
            capitulo: itemActual.capitulo,
            titulo: formatearReferenciaCompartida(itemActual.libro, itemActual.capitulo, itemActual.versiculo)
        }
    };
}

function activarEstadoSecuenciaLectura(contexto = {}) {
    leyendoCapituloCompleto = contexto.tipo === 'capitulo';
    leyendoLibroCompleto = contexto.tipo === 'libro';
    libroEnReproduccion = leyendoLibroCompleto ? contexto.libro : null;
    capituloEnReproduccion = leyendoCapituloCompleto ? Number(contexto.capitulo) : null;

    if (leyendoCapituloCompleto && libroActual === contexto.libro && Number(capituloActual) === Number(contexto.capitulo)) {
        actualizarBotonLeerCapitulo(true);
    } else if (leyendoLibroCompleto && libroActual === contexto.libro) {
        actualizarBotonLeerLibro(true);
    } else {
        actualizarBotonesReproduccionListas();
    }
}

function reproducirColaLectura({ silencioso = false } = {}) {
    if (colaLecturaPendiente.length === 0) {
        if (!silencioso) lanzarToast('La cola está vacía');
        actualizarEstadoColaLectura();
        return false;
    }

    if (!silencioso && hayLecturaEnVozAltaActiva()) {
        detenerLectura({ limpiarCola: false, conservarTemporizador: true });
    }

    const secuencia = colaLecturaPendiente.splice(0);
    actualizarEstadoColaLectura();
    activarEstadoSecuenciaLectura({ tipo: 'cola' });

    const inicioCorrecto = reproducirSecuenciaVersiculos(secuencia, {
        contexto: { tipo: 'cola', titulo: 'Cola de lectura' },
        onFin: () => finalizarLecturaSecuencial(),
        onError: () => finalizarLecturaSecuencial()
    });

    if (!inicioCorrecto) {
        finalizarLecturaSecuencial();
        lanzarToast('No se pudo iniciar la cola de lectura');
    }

    return inicioCorrecto;
}

function reproducirColaLecturaSiPendiente() {
    if (colaLecturaPendiente.length === 0) return false;
    return reproducirColaLectura({ silencioso: true });
}

function manejarContinuarLecturaGlobal() {
    if (colaLecturaPendiente.length > 0) {
        reproducirColaLectura();
        return;
    }

    continuarLecturaGuardada();
}

function continuarLecturaGuardada() {
    if (!navegadorSoportaLectura()) {
        avisarLecturaVozAltaNoDisponible();
        return;
    }

    const progreso = obtenerProgresoContinuarLectura();
    const continuacion = construirContinuacionLectura(progreso);

    if (!continuacion || continuacion.secuencia.length === 0) {
        lanzarToast('No hay una lectura para continuar');
        actualizarEstadoColaLectura();
        return;
    }

    detenerLectura({ limpiarCola: false, conservarTemporizador: true });
    activarEstadoSecuenciaLectura(continuacion.contexto);

    const inicioCorrecto = reproducirSecuenciaVersiculos(continuacion.secuencia, {
        contexto: continuacion.contexto,
        onFin: () => finalizarLecturaSecuencial({
            actualizarBotonCapitulo: continuacion.contexto.tipo === 'capitulo',
            actualizarBotonLibro: continuacion.contexto.tipo === 'libro'
        }),
        onError: () => finalizarLecturaSecuencial({
            actualizarBotonCapitulo: continuacion.contexto.tipo === 'capitulo',
            actualizarBotonLibro: continuacion.contexto.tipo === 'libro'
        })
    });

    if (!inicioCorrecto) {
        finalizarLecturaSecuencial();
        lanzarToast('No se pudo continuar la lectura');
    }
}

function sincronizarSelectorTemporizadorLectura() {
    const selector = document.getElementById('selector-temporizador-lectura');
    if (selector && selector.value !== String(temporizadorLecturaMinutos)) {
        selector.value = String(temporizadorLecturaMinutos);
    }
}

function cancelarTemporizadorLectura({ resetSelector = false } = {}) {
    if (timeoutTemporizadorLectura) {
        clearTimeout(timeoutTemporizadorLectura);
        timeoutTemporizadorLectura = null;
    }

    if (resetSelector) {
        temporizadorLecturaMinutos = 0;
        sincronizarSelectorTemporizadorLectura();
    }
}

function programarTemporizadorLecturaSiCorresponde() {
    if (timeoutTemporizadorLectura) return;
    cancelarTemporizadorLectura();
    if (!temporizadorLecturaMinutos || temporizadorLecturaMinutos <= 0) return;

    timeoutTemporizadorLectura = setTimeout(() => {
        timeoutTemporizadorLectura = null;
        temporizadorLecturaMinutos = 0;
        sincronizarSelectorTemporizadorLectura();
        detenerReproduccionesLuminaActivas();
        lanzarToast('Temporizador: lectura detenida');
    }, temporizadorLecturaMinutos * 60 * 1000);
}

function aplicarTemporizadorLectura(valor) {
    const minutos = Number.parseInt(valor, 10);
    temporizadorLecturaMinutos = Number.isFinite(minutos) && minutos > 0 ? minutos : 0;
    sincronizarSelectorTemporizadorLectura();

    if (temporizadorLecturaMinutos > 0) {
        if (hayLecturaEnVozAltaActiva()) {
            programarTemporizadorLecturaSiCorresponde();
            lanzarToast(`La lectura se detendrá en ${temporizadorLecturaMinutos} minutos`);
        } else {
            lanzarToast('El temporizador se activará al iniciar la lectura');
        }
        return;
    }

    cancelarTemporizadorLectura();
    lanzarToast('Temporizador desactivado');
}

function navegadorSoportaLectura() {
    return 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
}

function esDispositivoMovilLectura() {
    const userAgent = navigator.userAgent || '';
    return Boolean(
        navigator.maxTouchPoints > 1 ||
        window.matchMedia?.('(pointer: coarse)').matches ||
        /Android|iPhone|iPad|iPod|Mobile/i.test(userAgent)
    );
}

function obtenerVocesEnEspanol() {
    if (!navegadorSoportaLectura()) return [];

    const voces = window.speechSynthesis.getVoices();
    const vocesEspanol = voces.filter(v => v.lang && v.lang.toLowerCase().startsWith('es'));

    return vocesEspanol.sort((a, b) => {
        const esArgentinaA = a.lang && a.lang.toLowerCase() === 'es-ar';
        const esArgentinaB = b.lang && b.lang.toLowerCase() === 'es-ar';
        if (esArgentinaA && !esArgentinaB) return -1;
        if (!esArgentinaA && esArgentinaB) return 1;
        return a.name.localeCompare(b.name);
    });
}

function obtenerClaveVoz(voz) {
    if (!voz) return '';
    return voz.voiceURI || `${voz.name || 'voz'}::${voz.lang || 'es'}`;
}

function buscarVozPorClave(voces, claveVoz) {
    if (!claveVoz) return null;

    return voces.find(voz =>
        obtenerClaveVoz(voz) === claveVoz ||
        (voz.voiceURI && voz.voiceURI === claveVoz)
    ) || null;
}

function seleccionarVozEspanol(voces) {
    // 1. Log de debug detallado: Nombre + Lang
    console.log('--- Listado detallado de voces ---');
    voces.forEach(v => console.log(`Voz: ${v.name} | Lang: ${v.lang}`));
    console.log('------------------------------------');

    // 2. Prioridad 1: Búsqueda exhaustiva por Argentina (Lang o Nombre)
    // Buscamos "es-AR" o que el nombre contenga "Argentina" o "Elena" (voz de iOS)
    let vozAR = voces.find(v =>
        (v.lang && v.lang.toLowerCase() === 'es-ar') ||
        (v.name && (v.name.toLowerCase().includes('argentina') || v.name.toLowerCase().includes('elena')))
    );

    if (vozAR) {
        console.log('? Usando voz rioplatense identificada:', vozAR.name);
        return vozAR;
    }

    // 3. Prioridad 2: Variantes preferidas (Subimos es-US y es-MX sobre es-ES)
    const variantesEspanol = ['es-MX', 'es-US', 'es-CO', 'es-VE', 'es-PE', 'es-CL', 'es', 'es-ES'];

    for (let variante of variantesEspanol) {
        let vozEncontrada = voces.find(v => v.lang && v.lang.toLowerCase().includes(variante.toLowerCase()));
        if (vozEncontrada) {
            console.log(`? Usando variante ${variante}:`, vozEncontrada.name);
            return vozEncontrada;
        }
    }

    // Fallback: la primera que aparezca si todo lo anterior falla
    console.warn('No se encontró variante preferida, usando:', voces[0]?.lang || 'es');
    return voces.length > 0 ? voces[0] : null;
}

function sincronizarVozEspanol() {
    if (!navegadorSoportaLectura()) return null;

    const voces = window.speechSynthesis.getVoices();
    if (voces.length === 0) {
        vozEspanolPrecargada = null;
        console.log('Sincronizando voces para Lumina... aún no hay voces disponibles.');
        return null;
    }

    vozEspanolPrecargada = obtenerVozEspanol();

    if (vozEspanolPrecargada) {
        console.log(`Sincronizando voces para Lumina... ${vozEspanolPrecargada.name} (${vozEspanolPrecargada.lang})`);
    }

    return vozEspanolPrecargada;
}

function obtenerVozEspanol() {
    if (!navegadorSoportaLectura()) return null;
    const voces = window.speechSynthesis.getVoices();

    if (voces.length === 0) {
        vozEspanolPrecargada = null;
        return null;
    }

    // Sin conexión, preferir una voz española instalada en el dispositivo.
    if (navigator.onLine === false) {
        const locales = voces.filter(v => v.localService === true && v.lang?.toLowerCase().startsWith('es'));
        if (locales.length) {
            const guardada = buscarVozPorClave(locales, leerPersistencia(CLAVE_VOZ_SELECCIONADA));
            return guardada || seleccionarVozEspanol(locales);
        }
    }
    const vozGuardadaURI = leerPersistencia(CLAVE_VOZ_SELECCIONADA);
    if (vozGuardadaURI) {
        const vozGuardada = buscarVozPorClave(voces, vozGuardadaURI);
        if (vozGuardada) {
            vozEspanolPrecargada = vozGuardada;
            return vozGuardada;
        }
    }

    if (vozEspanolPrecargada) {
        const vozActual = voces.find(v =>
            (v.voiceURI && vozEspanolPrecargada.voiceURI && v.voiceURI === vozEspanolPrecargada.voiceURI) ||
            (v.name === vozEspanolPrecargada.name && v.lang === vozEspanolPrecargada.lang)
        );

        if (vozActual) {
            vozEspanolPrecargada = vozActual;
            return vozActual;
        }
    }

    vozEspanolPrecargada = seleccionarVozEspanol(voces);
    return vozEspanolPrecargada;
}

function cambiarAIconoPausa(btn) {
    if (!btn) return;
    btn.classList.add('en-reproduccion');
    btn.dataset.reproduciendo = 'true';
    actualizarContenidoBotonAudioVersiculo(btn, true);
}

function restaurarIconoParla(btn) {
    if (!btn) return;
    btn.classList.remove('en-reproduccion');
    btn.dataset.reproduciendo = 'false';
    actualizarContenidoBotonAudioVersiculo(btn, false);
}

function actualizarContenidoBotonAudioVersiculo(btn, reproduciendo) {
    if (!btn) return;

    const esBotonMenu = btn.classList.contains('verse-card-menu-item');
    const esBotonVersiculo = btn.classList.contains('btn-audio-versiculo');
    const esBotonLectio = btn.classList.contains('btn-audio-lectio');
    const etiquetaBase = esBotonLectio ? 'pasaje' : (esBotonVersiculo ? 'versículo' : '');
    const titulo = reproduciendo
        ? 'Detener audio'
        : etiquetaBase ? `Escuchar ${etiquetaBase}` : 'Escuchar';
    btn.title = titulo;
    btn.setAttribute('aria-label', titulo);
    btn.setAttribute('aria-pressed', reproduciendo ? 'true' : 'false');

    if (esBotonMenu && esBotonVersiculo) {
        btn.innerHTML = reproduciendo
            ? '<i class="fas fa-stop menu-item-icono text-sm" aria-hidden="true"></i><span>Detener audio</span>'
            : '<i class="fas fa-volume-up menu-item-icono text-sm" aria-hidden="true"></i><span>Escuchar</span>';
        return;
    }

    if (esBotonLectio) {
        btn.innerHTML = reproduciendo
            ? '<i class="fas fa-stop text-sm" aria-hidden="true"></i><span>Detener audio</span>'
            : '<i class="fas fa-volume-up text-sm" aria-hidden="true"></i><span>Escuchar pasaje</span>';
        return;
    }

    if (esBotonVersiculo) {
        btn.innerHTML = reproduciendo
            ? '<span class="audio-icon" aria-hidden="true">⏹</span>'
            : '<span class="audio-icon" aria-hidden="true">🔊</span>';
        return;
    }

    btn.innerHTML = reproduciendo
        ? '<i class="fas fa-stop text-sm" aria-hidden="true"></i>'
        : '<i class="fas fa-volume-up text-sm" aria-hidden="true"></i>';
}

function detenerConRestauracion(opciones = {}) {
    if (btnAudioActivo) {
        restaurarIconoParla(btnAudioActivo);
        btnAudioActivo = null;
    }
    detenerLectura(opciones);
}

function detenerReproduccionesLuminaActivas(opciones = {}) {
    detenerConRestauracion(opciones);
    detenerAudiosCelebracion();
}

function hayAudioCelebracionActivo() {
    return ['audio-celebracion-biblia', 'audio-celebracion-libro'].some(id => {
        const audio = document.getElementById(id);
        return Boolean(audio && !audio.paused && !audio.ended);
    });
}

function hayLecturaEnVozAltaActiva() {
    const estadoInternoActivo = Boolean(
        vozActiva ||
        btnAudioActivo ||
        leyendoCapituloCompleto ||
        leyendoLibroCompleto ||
        reproduccionActiva ||
        timeoutLecturaActiva
    );

    if (!navegadorSoportaLectura()) {
        return estadoInternoActivo;
    }

    return Boolean(
        estadoInternoActivo ||
        window.speechSynthesis.speaking ||
        window.speechSynthesis.pending ||
        window.speechSynthesis.paused
    );
}

function detenerLecturaDesdeAjustes() {
    const habiaReproduccionActiva = hayLecturaEnVozAltaActiva() || hayAudioCelebracionActivo();
    detenerReproduccionesLuminaActivas({ limpiarCola: true, resetTemporizador: true });
    lanzarToast(habiaReproduccionActiva ? 'Lectura detenida' : 'No hay lectura en curso');
}

function limpiarEstadoLectura() {
    if (btnAudioActivo) {
        restaurarIconoParla(btnAudioActivo);
        btnAudioActivo = null;
    }

    document.querySelectorAll('.btn-audio-versiculo').forEach(btn => {
        btn.classList.remove('reproduciendo');
        actualizarContenidoBotonAudioVersiculo(btn, false);
    });
}

function detenerLectura({ limpiarCola = true, resetTemporizador = true, conservarTemporizador = false } = {}) {
    if (!navegadorSoportaLectura()) return;

    // Limpiar monitores de reproducción
    limpiarMonitorReproduccion();
    tokenLecturaActiva += 1;
    if (timeoutLecturaActiva) {
        clearTimeout(timeoutLecturaActiva);
        timeoutLecturaActiva = null;
    }

    if (limpiarCola) {
        colaLecturaPendiente = [];
    }

    if (!conservarTemporizador) {
        cancelarTemporizadorLectura({ resetSelector: resetTemporizador });
    }

    leyendoCapituloCompleto = false;
    leyendoLibroCompleto = false;
    libroEnReproduccion = null;
    capituloEnReproduccion = null;
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
    }
    vozActiva = null;
    limpiarEstadoLectura();
    limpiarResaltadoVersiculo();
    actualizarBotonesReproduccionListas();
    actualizarEstadoColaLectura();
}

function normalizarTextoParaLectura(texto) {
    const textoLimpio = String(texto || '').replace(/\s+/g, ' ').trim();
    if (!textoLimpio) return '';

    const acotacionPura = textoLimpio.match(/^\[([^\]]+)\]$/);
    if (acotacionPura) {
        const etiqueta = acotacionPura[1].trim();
        return etiqueta ? `${etiqueta}.` : '';
    }

    return textoLimpio;
}

function crearUtteranceLectura(texto) {
    // 1. Limpiamos espacios extra y volvemos pronunciables las acotaciones.
    const textoLimpio = normalizarTextoParaLectura(texto);
    const utterance = new SpeechSynthesisUtterance(textoLimpio);

    // 2. Asignamos la voz seleccionada por el usuario (si existe) o la mejor voz es-
    // Nota: SpeechSynthesis suele cargar voces en diferido; obtenerVozEspanol() ya contempla el fallback.
    const voz = obtenerVozEspanol();

    if (voz) {
        utterance.voice = voz;
        // Aseguramos que el speech synthesis use el idioma de la voz elegida
        utterance.lang = voz.lang || 'es';
        console.log(`Utterance configurada con voz: ${voz.name} (${utterance.lang})`);
    } else {
        // Fallback: usar "es" genérico evita silenciar equipos que no tengan es-AR.
        utterance.lang = 'es';
        console.log('Utterance con idioma de respaldo: es');
    }

    // 3. Parámetros de entonación
    utterance.rate = obtenerVelocidadLectura(); // Velocidad configurable desde ajustes
    utterance.pitch = 1.0; // Tono natural
    utterance.volume = 1.0; // Volumen al máximo por defecto

    return utterance;
}

function iniciarPrimerFragmentoLumina(reproducir) {
    const motor = window.speechSynthesis;
    // No encolar ni cancelar una locución silenciosa al iniciar en un origen nuevo.
    if (motor.speaking || motor.pending) motor.cancel();
    if (motor.paused) motor.resume();
    reproducir();
}

function avisarErrorSintesisLumina(error) {
    const codigo = error?.error || error?.name || '';
    if (codigo === 'canceled' || codigo === 'interrupted') return;
    console.warn('Lumina: error de lectura en voz alta:', codigo || error);
    if (codigo === 'not-allowed') {
        lanzarToast('El navegador bloqueó la voz. Volvé a tocar el botón de reproducción.');
    } else if (codigo === 'voice-unavailable' || codigo === 'language-unavailable' || codigo === 'network') {
        lanzarToast('La voz no está disponible. Probá otra voz en Ajustes.');
    } else {
        lanzarToast('No se pudo reproducir la lectura en voz alta.');
    }
}

function dividirTextoParaLectura(texto, maxChars = esDispositivoMovilLectura() ? 320 : 360) {
    const limpio = String(texto || '').replace(/\s+/g, ' ').trim();
    if (!limpio) return [];
    if (limpio.length <= maxChars) return [limpio];

    const fragmentos = [];
    const oraciones = limpio.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [limpio];
    let bloqueActual = '';

    const guardarBloque = () => {
        const bloque = bloqueActual.trim();
        if (bloque) fragmentos.push(bloque);
        bloqueActual = '';
    };

    const dividirLargo = (segmento) => {
        const partes = segmento.match(/[^,;:]+[,;:]?|[^,;:]+$/g) || [segmento];
        let acumulado = '';

        partes.forEach(parte => {
            const candidata = `${acumulado} ${parte}`.trim();
            if (candidata.length <= maxChars) {
                acumulado = candidata;
                return;
            }

            if (acumulado) {
                fragmentos.push(acumulado.trim());
                acumulado = '';
            }

            if (parte.length <= maxChars) {
                acumulado = parte.trim();
                return;
            }

            const palabras = parte.split(/\s+/);
            let trozo = '';
            palabras.forEach(palabra => {
                const siguiente = `${trozo} ${palabra}`.trim();
                if (siguiente.length <= maxChars) {
                    trozo = siguiente;
                } else {
                    if (trozo) fragmentos.push(trozo.trim());
                    trozo = palabra;
                }
            });
            if (trozo) acumulado = trozo.trim();
        });

        if (acumulado) fragmentos.push(acumulado.trim());
    };

    oraciones.forEach(oracion => {
        const candidata = `${bloqueActual} ${oracion}`.trim();
        if (candidata.length <= maxChars) {
            bloqueActual = candidata;
            return;
        }

        if (bloqueActual) guardarBloque();

        if (oracion.length <= maxChars) {
            bloqueActual = oracion.trim();
            return;
        }

        dividirLargo(oracion.trim());
    });

    guardarBloque();
    return fragmentos.filter(Boolean);
}

function reproducirUtterance(utterance) {
    if (!utterance || !navegadorSoportaLectura()) return false;

    const texto = String(utterance.text || '').trim();
    if (!texto) return false;

    const fragmentos = dividirTextoParaLectura(texto);
    const token = ++tokenLecturaActiva;
    let arranco = false;
    let indice = 0;
    const demoraEntreFragmentos = esDispositivoMovilLectura() ? 20 : 30;

    if (timeoutLecturaActiva) {
        clearTimeout(timeoutLecturaActiva);
        timeoutLecturaActiva = null;
    }

    const hablarSiguiente = () => {
        if (token !== tokenLecturaActiva) return;

        const textoFragmento = fragmentos[indice];
        if (!textoFragmento) {
            timeoutLecturaActiva = null;
            if (typeof utterance.onend === 'function') {
                utterance.onend();
            }
            if (!reproducirColaLecturaSiPendiente()) {
                cancelarTemporizadorLectura({ resetSelector: true });
            }
            return;
        }

        const fragmento = new SpeechSynthesisUtterance(textoFragmento);
        fragmento.voice = utterance.voice || null;
        fragmento.lang = utterance.lang || 'es';
        fragmento.rate = utterance.rate;
        fragmento.pitch = utterance.pitch;
        fragmento.volume = utterance.volume;

        fragmento.onstart = (event) => {
            if (token !== tokenLecturaActiva) return;
            if (!arranco) {
                arranco = true;
                if (typeof utterance.onstart === 'function') {
                    utterance.onstart(event);
                }
            }
        };

        fragmento.onerror = (event) => {
            if (token !== tokenLecturaActiva) return;
            avisarErrorSintesisLumina(event);
            if (typeof utterance.onerror === 'function') {
                utterance.onerror(event);
            }
        };

        fragmento.onend = (event) => {
            if (token !== tokenLecturaActiva) return;
            indice += 1;
            if (indice >= fragmentos.length) {
                timeoutLecturaActiva = null;
                if (typeof utterance.onend === 'function') {
                    utterance.onend(event);
                }
                if (!reproducirColaLecturaSiPendiente()) {
                    cancelarTemporizadorLectura({ resetSelector: true });
                }
                return;
            }

            timeoutLecturaActiva = setTimeout(hablarSiguiente, demoraEntreFragmentos);
        };

        try {
            if (window.speechSynthesis.paused) {
                window.speechSynthesis.resume();
            }
            window.speechSynthesis.speak(fragmento);
        } catch (error) {
            console.error('Error al iniciar la lectura en voz alta:', error);
            if (typeof utterance.onerror === 'function') {
                utterance.onerror(error);
            } else if (typeof lanzarToast === 'function') {
                lanzarToast('No se pudo iniciar la lectura en voz alta');
            }
        }
    };

    try {
        // El primer speak debe ejecutarse dentro del gesto del usuario.
        iniciarPrimerFragmentoLumina(hablarSiguiente);
        programarTemporizadorLecturaSiCorresponde();
        return true;
    } catch (error) {
        console.error('Error al iniciar la lectura en voz alta:', error);
        if (typeof lanzarToast === 'function') {
            lanzarToast('No se pudo iniciar la lectura en voz alta');
        }
        return false;
    }
}

function finalizarLecturaSecuencial(opciones = {}) {
    const { actualizarBotonCapitulo = false, actualizarBotonLibro = false } = opciones;

    limpiarMonitorReproduccion();
    leyendoCapituloCompleto = false;
    leyendoLibroCompleto = false;
    libroEnReproduccion = null;
    capituloEnReproduccion = null;
    vozActiva = null;
    limpiarEstadoLectura();
    limpiarResaltadoVersiculo();
    cancelarTemporizadorLectura({ resetSelector: true });
    actualizarEstadoColaLectura();

    if (actualizarBotonCapitulo) {
        actualizarBotonLeerCapitulo(false);
        return;
    }

    if (actualizarBotonLibro) {
        actualizarBotonLeerLibro(false);
        return;
    }

    actualizarBotonesReproduccionListas();
}

function esItemVersiculoLectura(item) {
    return Boolean(
        item?.libro
        && Number.isFinite(Number(item.capitulo))
        && Number.isFinite(Number(item.versiculo))
    );
}

function debeAnunciarReferenciaCola(item, itemAnterior, contexto = {}) {
    if (contexto.tipo !== 'cola' || !esItemVersiculoLectura(item)) return false;
    if (!esItemVersiculoLectura(itemAnterior)) return true;

    return item.libro !== itemAnterior.libro
        || Number(item.capitulo) !== Number(itemAnterior.capitulo);
}

function formatearReferenciaHabladaCola(item) {
    return `${item.libro}, capítulo ${item.capitulo}, versículo ${item.versiculo}.`;
}

function obtenerTextoNarradoSecuencia(item, itemAnterior, contexto = {}) {
    const texto = String(item?.texto || '').trim();
    if (!texto) return '';

    if (debeAnunciarReferenciaCola(item, itemAnterior, contexto)) {
        return `${formatearReferenciaHabladaCola(item)} ${texto}`;
    }

    return texto;
}

function reproducirSecuenciaVersiculos(secuencia, opciones = {}) {
    if (!Array.isArray(secuencia) || secuencia.length === 0 || !navegadorSoportaLectura()) {
        return false;
    }

    const {
        pausaEntreVersiculosMs = esDispositivoMovilLectura() ? 80 : 60,
        onPrimerInicio,
        onFin,
        onError,
        contexto = {}
    } = opciones;

    const token = ++tokenLecturaActiva;
    let secuenciaReproduccion = secuencia.slice();
    let contextoReproduccion = { ...contexto };
    let indiceActual = 0;
    let inicioNotificado = false;

    if (timeoutLecturaActiva) {
        clearTimeout(timeoutLecturaActiva);
        timeoutLecturaActiva = null;
    }

    const reproducirSiguiente = () => {
        if (token !== tokenLecturaActiva) return;

        const item = secuenciaReproduccion[indiceActual];
        if (!item) {
            timeoutLecturaActiva = null;
            if (colaLecturaPendiente.length > 0) {
                secuenciaReproduccion = colaLecturaPendiente.splice(0);
                indiceActual = 0;
                inicioNotificado = true;
                contextoReproduccion = { tipo: 'cola', titulo: 'Cola de lectura' };
                activarEstadoSecuenciaLectura({ tipo: 'cola' });
                actualizarEstadoColaLectura();
                reproducirSiguiente();
                return;
            }

            if (typeof onFin === 'function') {
                onFin();
            }
            return;
        }

        const itemAnterior = secuenciaReproduccion[indiceActual - 1] || null;
        const texto = obtenerTextoNarradoSecuencia(item, itemAnterior, contextoReproduccion);
        if (!texto) {
            indiceActual += 1;
            reproducirSiguiente();
            return;
        }

        const utterance = crearUtteranceLectura(texto);

        utterance.onstart = (event) => {
            if (token !== tokenLecturaActiva) return;

            if (Number.isFinite(item.capitulo) && Number.isFinite(item.versiculo) && item.libro) {
                resaltarVersiculo(item.libro, item.capitulo, item.versiculo);
                guardarProgresoContinuarLectura(item, contextoReproduccion, indiceActual);
            } else {
                limpiarResaltadoVersiculo();
            }

            if (!inicioNotificado) {
                inicioNotificado = true;
                if (typeof onPrimerInicio === 'function') {
                    onPrimerInicio(event);
                }
            }
        };

        utterance.onend = () => {
            if (token !== tokenLecturaActiva) return;

            indiceActual += 1;
            timeoutLecturaActiva = setTimeout(reproducirSiguiente, pausaEntreVersiculosMs);
        };

        utterance.onerror = (event) => {
            if (token !== tokenLecturaActiva) return;

            timeoutLecturaActiva = null;
            avisarErrorSintesisLumina(event);
            if (typeof onError === 'function') {
                onError(event);
            }
        };

        try {
            if (window.speechSynthesis.paused) {
                window.speechSynthesis.resume();
            }
            window.speechSynthesis.speak(utterance);
        } catch (error) {
            timeoutLecturaActiva = null;
            if (typeof onError === 'function') {
                onError(error);
            }
        }
    };

    try {
        iniciarPrimerFragmentoLumina(reproducirSiguiente);
        programarTemporizadorLecturaSiCorresponde();
        return true;
    } catch (error) {
        timeoutLecturaActiva = null;
        if (typeof onError === 'function') {
            onError(error);
        }
        return false;
    }
}

// Función para configurar Media Session API y preparar reanudación automática
function configurarMediaSession() {
    if ('mediaSession' in navigator) {
        navigator.mediaSession.metadata = new MediaMetadata({
            title: 'Lectura de la Biblia',
            artist: 'Lumina',
            artwork: [
                { src: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
                { src: '/icon-512x512.png', sizes: '512x512', type: 'image/png' }
            ]
        });

        // Handlers para controles de reproducción
        navigator.mediaSession.setActionHandler('pause', () => {
            window.speechSynthesis.pause();
        });

        navigator.mediaSession.setActionHandler('play', () => {
            window.speechSynthesis.resume();
        });
    }
}

// Función para intentar reanudar automáticamente si se pausa inesperadamente
function iniciarMonitorReproduccion() {
    reproduccionActiva = true;
    intentosReanudacion = 0;

    // Listener para visibilidad de página
    const handleVisibilityChange = () => {
        if (!reproduccionActiva) return;

        // Si la página se vuelve visible y está pausada, intentar reanudar
        if (!document.hidden && window.speechSynthesis.paused && !window.speechSynthesis.speaking) {
            console.log('Página visible nuevamente, intentando reanudar...');
            intentarReanudarAutomaticamente();
        }
    };

    // Listener para pausas inesperadas
    const checkPause = setInterval(() => {
        if (!reproduccionActiva || window.speechSynthesis.speaking || window.speechSynthesis.pending) {
            return; // Está reproduciendo normalmente
        }

        // Si debería estar reproduciendo pero está pausado
        if (reproduccionActiva && !window.speechSynthesis.speaking && !window.speechSynthesis.pending) {
            console.warn('Reproducción pausada inesperadamente, intentando reanudar...');
            intentarReanudarAutomaticamente();
        }
    }, 2000); // Verificar cada 2 segundos

    // Guardar el interval ID para poder limpiarlo después
    window.checkPauseInterval = checkPause;
    document.addEventListener('visibilitychange', handleVisibilityChange);
}

// Función para intentar reanudar
function intentarReanudarAutomaticamente() {
    if (intentosReanudacion >= MAX_INTENTOS_REANUDACION) {
        console.log('? Máximo de intentos de reanudación alcanzado');
        return;
    }

    try {
        intentosReanudacion++;
        window.speechSynthesis.resume();
        console.log(`Intento de reanudación #${intentosReanudacion}`);
    } catch (error) {
        console.error('Error al reanudar:', error);
    }
}

// Función para limpiar monitores de reproducción
function limpiarMonitorReproduccion() {
    reproduccionActiva = false;
    intentosReanudacion = 0;

    // Limpiar interval
    if (window.checkPauseInterval) {
        clearInterval(window.checkPauseInterval);
        window.checkPauseInterval = null;
    }

    // Remover listener de visibilidad
    document.removeEventListener('visibilitychange', () => { });
}

function actualizarBotonLeerCapitulo(leyendo) {
    const btnLeer = document.querySelector('.btn-leer-capitulo');
    if (!btnLeer) return;

    if (leyendo) {
        btnLeer.innerHTML = '<i class="fas fa-stop"></i> DEJAR DE ESCUCHAR';
        btnLeer.title = 'Dejar de escuchar';
        btnLeer.setAttribute('aria-label', 'Dejar de escuchar');
        btnLeer.classList.add('en-reproduccion');
    } else {
        btnLeer.innerHTML = '<i class="fas fa-volume-up"></i> ESCUCHAR CAPÍTULO';
        btnLeer.title = 'Escuchar todo el capítulo';
        btnLeer.setAttribute('aria-label', 'Escuchar todo el capítulo');
        btnLeer.classList.remove('en-reproduccion');
    }
    actualizarBotonesReproduccionListas();
}

function sincronizarBotonLeerLibroPrincipal() {
    const btnLeer = document.querySelector('.btn-leer-libro');
    if (!btnLeer) return;

    if (leyendoLibroCompleto && libroEnReproduccion) {
        btnLeer.innerHTML = '<i class="fas fa-stop"></i> DEJAR DE ESCUCHAR';
        const descripcion = libroEnReproduccion === libroActual
            ? 'Dejar de escuchar'
            : `Dejar de escuchar ${libroEnReproduccion}`;
        btnLeer.title = descripcion;
        btnLeer.setAttribute('aria-label', descripcion);
        btnLeer.classList.add('en-reproduccion');
    } else {
        btnLeer.innerHTML = '<i class="fas fa-volume-up"></i> ESCUCHAR LIBRO';
        const descripcion = libroActual
            ? `Escuchar todo el libro ${libroActual}`
            : 'Escuchar todo el libro';
        btnLeer.title = descripcion;
        btnLeer.setAttribute('aria-label', descripcion);
        btnLeer.classList.remove('en-reproduccion');
    }
}

function actualizarBotonLeerLibro(leyendo) {
    sincronizarBotonLeerLibroPrincipal();
    actualizarBotonesReproduccionListas();
}

function actualizarBotonesReproduccionListas() {
    sincronizarBotonLeerLibroPrincipal();

    document.querySelectorAll('[data-tipo-reproduccion="libro"]').forEach(btn => {
        const libro = btn.dataset.libro;
        const activo = leyendoLibroCompleto && libroEnReproduccion === libro;
        const icono = activo ? 'fa-stop' : 'fa-volume-up';
        btn.innerHTML = `<i class="fas ${icono} text-oro"></i>`;
        btn.title = activo ? 'Dejar de escuchar' : 'Escuchar todo el libro';
        btn.setAttribute('aria-label', `${activo ? 'Dejar de escuchar' : 'Escuchar todo el libro'} ${libro}`);
    });

    document.querySelectorAll('[data-tipo-reproduccion="capitulo"]').forEach(btn => {
        const libro = btn.dataset.libro;
        const capitulo = parseInt(btn.dataset.capitulo, 10);
        const activo = leyendoCapituloCompleto && libroActual === libro && capituloEnReproduccion === capitulo;
        const icono = activo ? 'fa-stop' : 'fa-volume-up';
        btn.innerHTML = `<i class="fas ${icono} text-sm"></i>`;
        btn.title = activo ? 'Dejar de escuchar' : 'Escuchar todo el cap?tulo';
        btn.setAttribute('aria-label', `${activo ? 'Dejar de escuchar' : 'Escuchar todo el cap?tulo'} ${capitulo}`);
    });

    actualizarBotonesLeidoVistaLectura();
}

function manejarBotonLeerLibroActual() {
    if (leyendoLibroCompleto && libroEnReproduccion) {
        detenerLectura();
        actualizarBotonLeerLibro(false);
        return;
    }

    leerLibroEntero(libroActual);
}

function escucharVersiculo(libro, capitulo, versiculo, texto) {
    if (!navegadorSoportaLectura()) {
        avisarLecturaVozAltaNoDisponible();
        return;
    }

    const btn = document.getElementById(`audio_${libro}_${capitulo}_${versiculo}`);
    const referencia = construirTextoLecturaVersiculo(libro, capitulo, versiculo, texto);

    // Si ya está sonando este mismo botón, lo detenemos
    if (vozActiva === btn && window.speechSynthesis.speaking) {
        detenerLectura();
        return;
    }

    detenerLectura({ limpiarCola: false, conservarTemporizador: true });

    // Función interna para no repetir código (DRY: Don't Repeat Yourself)
    const iniciarEjecucion = () => {
        const utterance = crearUtteranceLectura(referencia);
        vozActiva = btn;

        if (btn) {
            btn.classList.add('reproduciendo');
            actualizarContenidoBotonAudioVersiculo(btn, true);
        }

        utterance.onstart = () => {
            // Configurar Media Session para controles del dispositivo
            // configurarMediaSession();

            // Iniciar monitor de reproducción para detectar pausas inesperadas
            // iniciarMonitorReproduccion();

            // Resaltar el versículo completo
            resaltarVersiculo(libro, capitulo, versiculo);
            guardarProgresoContinuarLectura(
                { libro, capitulo, versiculo, texto },
                { tipo: 'versiculo', titulo: formatearReferenciaCompartida(libro, capitulo, versiculo) }
            );
        };

        utterance.onend = () => {
            // limpiarMonitorReproduccion();
            limpiarResaltadoVersiculo();
            if (!leyendoCapituloCompleto) {
                vozActiva = null;
                limpiarEstadoLectura();
            }
        };

        utterance.onerror = () => {
            // limpiarMonitorReproduccion();
            limpiarResaltadoVersiculo();
            vozActiva = null;
            limpiarEstadoLectura();
        };

        reproducirUtterance(utterance);
    };

    // Verificación de voces cargadas
    const voces = window.speechSynthesis.getVoices();
    if (voces.length === 0) {
        console.warn('TTS: voces aún no disponibles. Usando fallback inmediato para conservar la activación del usuario.');
    }
    iniciarEjecucion();
}
function leerCapituloEntero() {
    if (!navegadorSoportaLectura()) {
        avisarLecturaVozAltaNoDisponible();
        return;
    }

    const secuencia = construirListaVersiculosCapitulo(libroActual, capituloActual);
    if (secuencia.length === 0) return;

    // Si ya está reproduciendo, detener
    if (leyendoCapituloCompleto && capituloEnReproduccion === capituloActual && !leyendoLibroCompleto) {
        detenerLectura();
        actualizarBotonLeerCapitulo(false);
        return;
    }

    detenerLectura({ limpiarCola: false, conservarTemporizador: true });
    leyendoCapituloCompleto = true;
    capituloEnReproduccion = capituloActual;

    // Cambiar el texto del botón a "DETENER LECTURA"
    actualizarBotonLeerCapitulo(true);

    const voces = window.speechSynthesis.getVoices();
    if (voces.length === 0) {
        console.warn('TTS: voces aún no disponibles. Usando fallback inmediato para conservar la activación del usuario.');
    }

    const inicioCorrecto = reproducirSecuenciaVersiculos(secuencia, {
        contexto: {
            tipo: 'capitulo',
            libro: libroActual,
            capitulo: capituloActual,
            titulo: `${libroActual} ${capituloActual}`
        },
        onFin: () => finalizarLecturaSecuencial({ actualizarBotonCapitulo: true }),
        onError: () => finalizarLecturaSecuencial({ actualizarBotonCapitulo: true })
    });

    if (!inicioCorrecto) {
        finalizarLecturaSecuencial({ actualizarBotonCapitulo: true });
        lanzarToast('No se pudo iniciar la lectura en voz alta');
    }
}

// Variables globales para lectura de libros
let libroEnReproduccion = null;
let leyendoLibroCompleto = false;
let capituloEnReproduccion = null;

function leerCapituloEspecifico(capitulo) {
    if (!navegadorSoportaLectura()) {
        avisarLecturaVozAltaNoDisponible();
        return;
    }

    // Si ya está reproduciendo el mismo capítulo, detener
    if (leyendoCapituloCompleto && capituloEnReproduccion === capitulo && libroActual) {
        detenerLectura();
        leyendoCapituloCompleto = false;
        capituloEnReproduccion = null;
        return;
    }

    const secuencia = construirListaVersiculosCapitulo(libroActual, capitulo);
    if (secuencia.length === 0) return;

    detenerLectura({ limpiarCola: false, conservarTemporizador: true });
    leyendoCapituloCompleto = true;
    capituloEnReproduccion = capitulo;
    actualizarBotonesReproduccionListas();

    const voces = window.speechSynthesis.getVoices();
    if (voces.length === 0) {
        console.warn('TTS: voces aún no disponibles. Usando fallback inmediato para conservar la activación del usuario.');
    }

    const inicioCorrecto = reproducirSecuenciaVersiculos(secuencia, {
        contexto: {
            tipo: 'capitulo',
            libro: libroActual,
            capitulo,
            titulo: `${libroActual} ${capitulo}`
        },
        onFin: () => finalizarLecturaSecuencial(),
        onError: () => finalizarLecturaSecuencial()
    });

    if (!inicioCorrecto) {
        finalizarLecturaSecuencial();
        lanzarToast('No se pudo iniciar la lectura en voz alta');
    }
}

function leerLibroEntero(libroNombre) {
    if (!navegadorSoportaLectura()) {
        avisarLecturaVozAltaNoDisponible();
        return;
    }

    // Si ya está reproduciendo el mismo libro, detener
    if (leyendoLibroCompleto && libroEnReproduccion === libroNombre) {
        detenerLectura();
        leyendoLibroCompleto = false;
        libroEnReproduccion = null;
        actualizarBotonLeerLibro(false);
        return;
    }

    // Obtener todos los versículos del libro
    const libroContenido = bibleContent[libroNombre];
    if (!libroContenido) {
        mostrarAlertaLumina('Contenido no disponible', `No se encontró contenido para ${libroNombre}`);
        return;
    }

    const secuencia = construirSecuenciaLecturaLibro(libroNombre);
    if (secuencia.length === 0) return;

    detenerLectura({ limpiarCola: false, conservarTemporizador: true });
    leyendoLibroCompleto = true;
    libroEnReproduccion = libroNombre;

    // Cambiar el texto del botón a "DEJAR DE LEER"
    actualizarBotonLeerLibro(true);

    const voces = window.speechSynthesis.getVoices();
    if (voces.length === 0) {
        console.warn('TTS: voces aún no disponibles. Usando fallback inmediato para conservar la activación del usuario.');
    }

    const inicioCorrecto = reproducirSecuenciaVersiculos(secuencia, {
        contexto: {
            tipo: 'libro',
            libro: libroNombre,
            titulo: libroNombre
        },
        onFin: () => finalizarLecturaSecuencial({ actualizarBotonLibro: true }),
        onError: () => finalizarLecturaSecuencial({ actualizarBotonLibro: true })
    });

    if (!inicioCorrecto) {
        finalizarLecturaSecuencial({ actualizarBotonLibro: true });
        lanzarToast('No se pudo iniciar la lectura en voz alta');
    }
}

const luminaThemeMedia = matchMedia('(prefers-color-scheme: dark)');
function actualizarControlesDarkMode(isDark, modo) {
    const btnClaro = document.getElementById('theme-light-option');
    const btnOscuro = document.getElementById('theme-dark-option');
    const toggleLegacy = document.getElementById('toggle-darkmode');

    if (toggleLegacy) toggleLegacy.checked = isDark;

    [
        { boton: btnClaro, activo: modo === 'false' },
        { boton: btnOscuro, activo: modo === 'true' },
        { boton: document.getElementById('theme-system-option'), activo: modo === 'system' }
    ].forEach(({ boton, activo }) => {
        if (!boton) return;
        boton.classList.toggle('settings-theme-option-active', activo);
        boton.setAttribute('aria-pressed', String(activo));
    });
}

function aplicarDarkMode(activo, { guardar = true } = {}) {
    const modo = activo === 'system' ? 'system' : String(activo === true || activo === 'true');
    const isDark = modo === 'system' ? luminaThemeMedia.matches : modo === 'true';
    document.body.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
    actualizarControlesDarkMode(isDark, modo);

    if (guardar) {
        escribirPersistencia(CLAVE_DARKMODE, modo);
    }
}

function registrarActualizacionVocesLectura() {
    if (!navegadorSoportaLectura() || listenerVocesLecturaRegistrado) return;

    const actualizarVoces = () => {
        sincronizarVozEspanol();
        cargarVocesEnSelector();
    };

    if (typeof window.speechSynthesis.addEventListener === 'function') {
        window.speechSynthesis.addEventListener('voiceschanged', actualizarVoces);
    } else {
        const listenerAnterior = window.speechSynthesis.onvoiceschanged;
        window.speechSynthesis.onvoiceschanged = (event) => {
            if (typeof listenerAnterior === 'function') {
                listenerAnterior.call(window.speechSynthesis, event);
            }
            actualizarVoces();
        };
    }

    listenerVocesLecturaRegistrado = true;
}

function initSettingsMenu() {
    const btnSettings = document.getElementById('btn-settings-menu');
    const settingsMenu = document.getElementById('settings-menu');

    if (!btnSettings || !settingsMenu) return;

    const limpiarPosicionMobile = () => {
        settingsMenu.style.removeProperty('--settings-menu-top');
        settingsMenu.style.removeProperty('--settings-menu-left');
        settingsMenu.style.removeProperty('--settings-menu-width');
        settingsMenu.style.removeProperty('--settings-menu-max-height');
    };

    const ajustarPosicionMobile = () => {
        if (!window.matchMedia('(max-width: 640px)').matches) {
            limpiarPosicionMobile();
            return;
        }

        const margen = 12;
        const rect = btnSettings.getBoundingClientRect();
        const viewportWidth = window.visualViewport?.width || window.innerWidth;
        const viewportHeight = window.visualViewport?.height || window.innerHeight;
        const ancho = Math.min(288, Math.max(0, viewportWidth - margen * 2));
        const izquierdaIdeal = rect.right - ancho;
        const izquierda = Math.min(
            Math.max(izquierdaIdeal, margen),
            Math.max(margen, viewportWidth - ancho - margen)
        );
        let arriba = Math.max(margen, rect.bottom + 8);
        if (arriba + 220 > viewportHeight - margen) {
            arriba = Math.max(margen, viewportHeight - 220 - margen);
        }
        const altoMaximo = Math.max(120, viewportHeight - arriba - margen);

        settingsMenu.style.setProperty('--settings-menu-top', `${arriba}px`);
        settingsMenu.style.setProperty('--settings-menu-left', `${izquierda}px`);
        settingsMenu.style.setProperty('--settings-menu-width', `${ancho}px`);
        settingsMenu.style.setProperty('--settings-menu-max-height', `${altoMaximo}px`);
    };

    const cerrarSettingsMenu = () => {
        settingsMenu.classList.add('hidden');
        btnSettings.setAttribute('aria-expanded', 'false');
        limpiarPosicionMobile();
    };

    const actualizarPosicionSiAbierto = () => {
        if (!settingsMenu.classList.contains('hidden')) {
            ajustarPosicionMobile();
        }
    };

    btnSettings.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = !settingsMenu.classList.contains('hidden');
        if (isOpen) {
            cerrarSettingsMenu();
            return;
        }

        settingsMenu.classList.remove('hidden');
        btnSettings.setAttribute('aria-expanded', 'true');
        ajustarPosicionMobile();
    });

    settingsMenu.addEventListener('click', (e) => {
        e.stopPropagation();
    });

    document.addEventListener('click', () => {
        if (!settingsMenu.classList.contains('hidden')) {
            cerrarSettingsMenu();
        }
    });

    window.addEventListener('resize', actualizarPosicionSiAbierto);
    window.visualViewport?.addEventListener('resize', actualizarPosicionSiAbierto);
    window.visualViewport?.addEventListener('scroll', actualizarPosicionSiAbierto);

    const darkMode = leerPersistencia(CLAVE_DARKMODE);
    aplicarDarkMode(darkMode, { guardar: false });

    document.getElementById('theme-light-option')?.addEventListener('click', () => aplicarDarkMode(false));
    document.getElementById('theme-dark-option')?.addEventListener('click', () => aplicarDarkMode(true));
    document.getElementById('theme-system-option')?.addEventListener('click', () => aplicarDarkMode('system'));
    luminaThemeMedia.addEventListener('change', () => { if (leerPersistencia(CLAVE_DARKMODE) === 'system') aplicarDarkMode('system', { guardar: false }); });
    document.getElementById('selector-velocidad-lectura')?.addEventListener('change', event => {
        const velocidad = aplicarVelocidadLectura(event.target.value);
        lanzarToast(`Velocidad de lectura: ${velocidad}x`);
    });
    document.getElementById('selector-temporizador-lectura')?.addEventListener('change', event => {
        aplicarTemporizadorLectura(event.target.value);
    });

    aplicarVelocidadLectura(obtenerVelocidadLectura(), { guardar: false });
    sincronizarSelectorTemporizadorLectura();
    cargarVocesEnSelector();
    registrarActualizacionVocesLectura();
    document.getElementById('btn-detener-lectura-global')?.addEventListener('click', detenerLecturaDesdeAjustes);
    document.getElementById('btn-ver-cola-lectura')?.addEventListener('click', abrirModalColaLectura);
    document.getElementById('btn-continuar-lectura-global')?.addEventListener('click', manejarContinuarLecturaGlobal);
    document.getElementById('btn-vaciar-cola-lectura')?.addEventListener('click', vaciarColaLectura);
    actualizarEstadoColaLectura();
}

function cargarVocesEnSelector() {
    const selectorVoz = document.getElementById('selector-voz-espanol');
    if (!selectorVoz) return;

    if (!navegadorSoportaLectura()) {
        selectorVoz.innerHTML = '<option value="">Lectura no compatible</option>';
        selectorVoz.disabled = true;
        return;
    }

    const vocesEspanol = obtenerVocesEnEspanol();
    const vozActualURI = leerPersistencia(CLAVE_VOZ_SELECCIONADA);

    if (vocesEspanol.length === 0) {
        selectorVoz.innerHTML = '<option value="">Cargando voces...</option>';
        selectorVoz.disabled = true;
        return;
    }

    selectorVoz.disabled = false;
    selectorVoz.innerHTML = '<option value="">Usar voz predeterminada</option>';

    vocesEspanol.forEach(voz => {
        const option = document.createElement('option');
        option.value = obtenerClaveVoz(voz);
        option.textContent = `${voz.name} (${voz.lang})`;

        if (vozActualURI === option.value) {
            option.selected = true;
        }

        selectorVoz.appendChild(option);
    });

    selectorVoz.onchange = (e) => {
        const vozSeleccionada = e.target.value;
        if (vozSeleccionada) {
            escribirPersistencia(CLAVE_VOZ_SELECCIONADA, vozSeleccionada);
            vozEspanolPrecargada = buscarVozPorClave(window.speechSynthesis.getVoices(), vozSeleccionada);
            console.log(`Voz seleccionada: ${vozSeleccionada}`);
        } else {
            eliminarPersistencia(CLAVE_VOZ_SELECCIONADA);
            sincronizarVozEspanol();
            console.log('Voz predeterminada seleccionada');
        }
    };
}

// --------------------------------------------------------------
// 10. NAVEGACIÓN Y RENDERIZADO
// --------------------------------------------------------------
let libroActual = "";
let capituloActual = 1;

function claveLeidoVersiculo(libro, capitulo, versiculo) {
    return `versiculo:${libro}_${capitulo}_${versiculo}`;
}

function esReferenciaBuscableEnBusqueda(capitulo, versiculo) {
    return (Number(capitulo) === 0 && Number(versiculo) === 0) || esVersiculoLeible(versiculo);
}

function esVersiculoLeible(versiculo) {
    return Number.isInteger(versiculo) && versiculo >= 1;
}

function libroUsaAcotacionesEspeciales(libro) {
    return libro === "Cantar de los Cantares";
}

function esVersiculoNarrable(libro, versiculo) {
    return esVersiculoLeible(versiculo)
        || (libroUsaAcotacionesEspeciales(libro) && Number.isFinite(versiculo) && versiculo > 0);
}

function obtenerVersiculosNarrablesCapitulo(libro, capitulo) {
    const versiculos = bibleContent[libro]?.[capitulo] || {};
    return Object.keys(versiculos)
        .map(Number)
        .filter(versiculo => esVersiculoNarrable(libro, versiculo))
        .sort((a, b) => a - b);
}

function construirTextoLecturaVersiculo(libro, capitulo, versiculo, texto) {
    const textoNormalizado = normalizarTextoParaLectura(texto);

    if (libroUsaAcotacionesEspeciales(libro) && !esVersiculoLeible(versiculo)) {
        return `${libro}, capítulo ${capitulo}. ${textoNormalizado}`;
    }

    return `${libro}, capítulo ${capitulo}, versículo ${versiculo}. ${texto}`;
}

function esClaveLeidoVersiculoNoLeible(clave) {
    if (typeof clave !== 'string' || !clave.startsWith('versiculo:')) return false;

    const partes = clave.slice('versiculo:'.length).split('_');
    if (partes.length < 3) return false;

    const versiculo = Number(partes[partes.length - 1]);
    return !esVersiculoLeible(versiculo);
}

function limpiarMarcasLeidoNoLeibles() {
    const leidosDepurados = new Set(
        Array.from(leidos).filter(clave => !esClaveLeidoVersiculoNoLeible(clave))
    );

    if (leidosDepurados.size === leidos.size) return;

    leidos = leidosDepurados;
    guardarLeidos();
}

function obtenerTestamentoDeLibro(nombreLibro) {
    for (const [testamento, libros] of Object.entries(canonBiblico)) {
        if (libros.some(libro => libro.nombre === nombreLibro)) return testamento;
    }
    return null;
}

function obtenerVersiculosLeiblesCapitulo(libro, capitulo) {
    const versiculos = bibleContent[libro]?.[capitulo] || {};
    return Object.keys(versiculos)
        .map(Number)
        .filter(esVersiculoLeible)
        .sort((a, b) => a - b);
}

function esVersiculoLeido(libro, capitulo, versiculo) {
    if (!esVersiculoLeible(versiculo)) return false;
    return leidos.has(claveLeidoVersiculo(libro, capitulo, versiculo));
}

function estaCapituloLeido(libro, capitulo) {
    const versiculos = obtenerVersiculosLeiblesCapitulo(libro, capitulo);
    return versiculos.length > 0 && versiculos.every(v => esVersiculoLeido(libro, capitulo, v));
}

function estaLibroLeido(libro) {
    const capitulos = obtenerListaCapitulos(libro);
    return capitulos.length > 0 && capitulos.every(capitulo => estaCapituloLeido(libro, capitulo));
}

function estaTestamentoLeido(testamento) {
    const libros = canonBiblico[testamento] || [];
    return libros.length > 0 && libros.every(libro => estaLibroLeido(libro.nombre));
}

function marcarCapituloLeido(libro, capitulo, marcado) {
    const versiculos = obtenerVersiculosLeiblesCapitulo(libro, capitulo);
    versiculos.forEach(versiculo => {
        const clave = claveLeidoVersiculo(libro, capitulo, versiculo);
        if (marcado) leidos.add(clave);
        else leidos.delete(clave);
    });
}

function marcarLibroLeido(libro, marcado) {
    obtenerListaCapitulos(libro).forEach(capitulo => marcarCapituloLeido(libro, capitulo, marcado));
}

function marcarTestamentoLeido(testamento, marcado) {
    (canonBiblico[testamento] || []).forEach(libro => marcarLibroLeido(libro.nombre, marcado));
}

function iconoLeidoHtml() {
    return `<i class="fas fa-check-circle" aria-hidden="true"></i>`;
}

function actualizarBotonLeido(id, activo, etiquetaActiva, etiquetaInactiva) {
    const boton = document.getElementById(id);
    if (!boton) return;
    boton.classList.toggle('activo', activo);
    boton.setAttribute('aria-pressed', activo ? 'true' : 'false');
    boton.title = activo ? etiquetaActiva : etiquetaInactiva;
    boton.setAttribute('aria-label', activo ? etiquetaActiva : etiquetaInactiva);
    const icono = boton.querySelector('.icono-leido');
    if (icono) {
        icono.classList.toggle('fa-check-circle', activo);
        icono.classList.toggle('fa-circle', !activo);
    }
}

function estaVistaVisible(idVista) {
    const vista = document.getElementById(idVista);
    return !!vista && !vista.classList.contains('hidden');
}

function sanearIdDom(texto) {
    return String(texto).replace(/[^a-zA-Z0-9_-]/g, '_');
}

function actualizarBotonesLeidoVistaLectura() {
    if (!libroActual || !capituloActual) return;

    actualizarBotonLeido(
        'btn-leido-capitulo-vista',
        estaCapituloLeido(libroActual, capituloActual),
        'Marcar como no leído',
        'Marcar como leído'
    );
    const etiquetaCapituloVista = document.querySelector('#btn-leido-capitulo-vista .texto-leido-capitulo');
    if (etiquetaCapituloVista) {
        etiquetaCapituloVista.textContent = estaCapituloLeido(libroActual, capituloActual)
            ? 'CAPÍTULO LEÍDO'
            : 'CAPÍTULO NO LEÍDO';
    }

    document.querySelectorAll('.btn-leido-versiculo').forEach(btn => {
        let libro = btn.dataset.libro;
        let capitulo = parseInt(btn.dataset.capitulo, 10);
        let versiculo = parseFloat(btn.dataset.versiculo);
        if (!libro || Number.isNaN(capitulo) || Number.isNaN(versiculo)) {
            const partes = btn.id.replace(/^read_/, '').split('_');
            if (partes.length >= 3) {
                versiculo = parseFloat(partes.pop());
                capitulo = parseInt(partes.pop(), 10);
                libro = partes.join('_');
            }
        }
        actualizarBotonLeido(
            btn.id,
            esVersiculoLeido(libro, capitulo, versiculo),
            'Marcar como no leído',
            'Marcar como leído'
        );
    });

    document.querySelectorAll('[data-tipo-leido="capitulo"]').forEach(btn => {
        const libro = btn.dataset.libro;
        const capitulo = parseInt(btn.dataset.capitulo, 10);
        actualizarBotonLeido(
            btn.id,
            estaCapituloLeido(libro, capitulo),
            'Marcar como no leído',
            'Marcar como leído'
        );
    });
}

function obtenerProgresoCapitulo(libro, capitulo) {
    const versiculos = obtenerVersiculosLeiblesCapitulo(libro, capitulo);
    const total = versiculos.length;
    const leidos = versiculos.filter(v => esVersiculoLeido(libro, capitulo, v)).length;
    const porcentaje = total > 0 ? Math.round((leidos / total) * 100) : 0;
    return { total, leidos, porcentaje };
}

function limitarPorcentajeBurbuja(porcentaje) {
    return Math.max(4, Math.min(96, porcentaje));
}

function limitarPorcentajePeregrino(porcentaje) {
    return Math.max(5, Math.min(95, porcentaje));
}

function claseBarraProgresoBiblioteca() {
    return 'h-full rounded-full bg-gradient-to-r from-amber-500 via-emerald-500 to-emerald-400 transition-all duration-300';
}

function actualizarProgresoCapituloVista() {
    const contenedor = document.getElementById('progreso-capitulo-vista');
    if (!contenedor || !libroActual || !capituloActual) return;

    const { total, leidos, porcentaje } = obtenerProgresoCapitulo(libroActual, capituloActual);
    const barra = contenedor.querySelector('[data-progreso-barra]');
    const texto = contenedor.querySelector('[data-progreso-texto]');
    const burbuja = contenedor.querySelector('[data-progreso-burbuja]');

    if (barra) {
        barra.style.width = `${porcentaje}%`;
    }

    if (texto) {
        texto.textContent = `${leidos}/${total}`;
    }

    if (burbuja) {
        burbuja.style.left = `${limitarPorcentajeBurbuja(porcentaje)}%`;
        burbuja.textContent = `${porcentaje}%`;
    }
}

function obtenerProgresoLibro(libro) {
    const capitulos = obtenerListaCapitulos(libro);
    const total = capitulos.length;
    const leidos = capitulos.filter(capitulo => estaCapituloLeido(libro, capitulo)).length;
    const porcentaje = total > 0 ? Math.round((leidos / total) * 100) : 0;
    return { total, leidos, porcentaje };
}

function actualizarProgresoLibroVista() {
    const contenedor = document.getElementById('progreso-libro-vista');
    if (!contenedor || !libroActual) return;

    const { total, leidos, porcentaje } = obtenerProgresoLibro(libroActual);
    const barra = contenedor.querySelector('[data-progreso-barra-libro]');
    const texto = contenedor.querySelector('[data-progreso-texto-libro]');
    const burbuja = contenedor.querySelector('[data-progreso-burbuja-libro]');
    const track = contenedor.querySelector('[data-progreso-track-libro]');

    if (barra) {
        barra.style.width = `${porcentaje}%`;
    }

    if (texto) {
        texto.textContent = `${leidos}/${total}`;
    }

    if (burbuja) {
        burbuja.style.left = `${limitarPorcentajeBurbuja(porcentaje)}%`;
        burbuja.textContent = `${porcentaje}%`;
    }

    if (track) {
        track.setAttribute('aria-valuenow', porcentaje);
    }
}

function obtenerProgresoTestamento(testamento) {
    const libros = canonBiblico[testamento] || [];
    const total = libros.length;
    const leidos = libros.filter(libro => estaLibroLeido(libro.nombre)).length;
    const porcentaje = total > 0 ? Math.round((leidos / total) * 100) : 0;
    return { total, leidos, porcentaje };
}

function obtenerProgresoBiblia() {
    const libros = obtenerTodosLosLibros();
    const total = TOTAL_BIBLIA_LUMINA;
    const leidos = libros.filter(libro => estaLibroLeido(libro.nombre)).length;
    const porcentaje = total > 0 ? Math.round((leidos / total) * 100) : 0;
    return { total, leidos, porcentaje };
}

function actualizarProgresoTestamentosVista() {
    Object.keys(canonBiblico).forEach(testamento => {
        const contenedor = document.querySelector(`[data-progreso-testamento="${sanearIdDom(testamento)}"]`);
        if (!contenedor) return;
        const { total, leidos, porcentaje } = obtenerProgresoTestamento(testamento);
        const barra = contenedor.querySelector('[data-progreso-barra-testamento]');
        const texto = contenedor.querySelector('[data-progreso-texto-testamento]');
        const burbuja = contenedor.querySelector('[data-progreso-burbuja-testamento]');
        if (barra) barra.style.width = `${porcentaje}%`;
        if (texto) texto.textContent = `${leidos}/${total}`;
        if (burbuja) {
            burbuja.style.left = `${limitarPorcentajeBurbuja(porcentaje)}%`;
            burbuja.textContent = `${porcentaje}%`;
        }
    });
}

function actualizarProgresoBibliaVista() {
    const contenedor = document.getElementById('progreso-biblia-vista');
    if (!contenedor) return;

    const { total, leidos, porcentaje } = obtenerProgresoBiblia();
    const porcentajeLimitado = limitarPorcentajeBurbuja(porcentaje);
    const porcentajePeregrino = limitarPorcentajePeregrino(porcentaje);
    const tarjetaExistente = contenedor.querySelector('.progreso-biblia-card');

    if (!tarjetaExistente) {
        contenedor.innerHTML = `
            <div class="progreso-biblia-card rounded-3xl p-5 md:p-6">
                <div class="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <div>
                        <div class="text-xs uppercase tracking-wider font-sans font-bold text-gray-500 dark:text-gray-400 mb-1">Progreso bíblico</div>
                    </div>
                    <div data-progreso-texto-biblia class="texto-progreso-biblia text-sm font-sans font-bold text-gray-700 dark:text-gray-200">${leidos}/${total}</div>
                </div>
                <div class="progreso-biblia-track-wrap relative w-full">
                    <div data-progreso-peregrino-biblia class="progreso-peregrino" style="left: ${porcentajePeregrino}%">
                        <div class="progreso-peregrino-figura" aria-hidden="true">
                            <svg viewBox="0 0 32 32" fill="none">
                                <circle cx="17" cy="6.5" r="3.5"></circle>
                                <path d="M17 10.8L15.5 16.2L12.5 19.4"></path>
                                <path d="M16.8 11L21.5 15.2L24.8 13.6"></path>
                                <path d="M15.7 16L19.2 20.2L17.6 27"></path>
                                <path d="M15.2 16.1L10.8 27"></path>
                                <path d="M23.2 11.2L23.8 27"></path>
                            </svg>
                        </div>
                    </div>
                    <div class="w-full h-2 rounded-full overflow-hidden bg-black/10 dark:bg-white/10">
                        <div data-progreso-barra-biblia class="h-full rounded-full bg-gradient-to-r from-amber-500 via-emerald-500 to-emerald-400 transition-all duration-300" style="width: ${porcentaje}%"></div>
                    </div>
                    <div data-progreso-burbuja-biblia class="progreso-burbuja progreso-burbuja-biblia" style="left: ${porcentajeLimitado}%">${porcentaje}%</div>
                </div>
            </div>
        `;
        verificarEventoBibliaCompleta();
        return;
    }

    const texto = tarjetaExistente.querySelector('[data-progreso-texto-biblia]');
    const barra = tarjetaExistente.querySelector('[data-progreso-barra-biblia]');
    const burbuja = tarjetaExistente.querySelector('[data-progreso-burbuja-biblia]');
    const peregrino = tarjetaExistente.querySelector('[data-progreso-peregrino-biblia]');

    if (texto) {
        texto.textContent = `${leidos}/${total}`;
    }

    if (barra) {
        barra.style.width = `${porcentaje}%`;
    }

    if (burbuja) {
        burbuja.style.left = `${porcentajeLimitado}%`;
        burbuja.textContent = `${porcentaje}%`;
    }

    if (peregrino) {
        peregrino.style.left = `${porcentajePeregrino}%`;
    }

    verificarEventoBibliaCompleta();
}

function abrirCelebracionBibliaCompleta() {
    const modal = document.getElementById('modal-biblia-completa');
    if (!modal) return;
    celebracionBibliaPendiente = false;
    actualizarMensajeCelebracionBiblia();
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.classList.add('biblia-completa-activa');
    lanzarEfectoCelebracionBiblia();
    reproducirAudioCelebracion('audio-celebracion-biblia');
}

function cerrarCelebracionBibliaCompleta() {
    const modal = document.getElementById('modal-biblia-completa');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    detenerAudioCelebracion(document.getElementById('audio-celebracion-biblia'));
}

function abrirConfirmacionReinicioBiblia() {
    cerrarCelebracionBibliaCompleta();
    const modal = document.getElementById('modal-confirmacion-biblia');
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function cerrarConfirmacionReinicioBiblia() {
    const modal = document.getElementById('modal-confirmacion-biblia');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    const progreso = obtenerProgresoBiblia();
    if (progreso.total > 0 && progreso.leidos === progreso.total && bibliaCompletaCelebrada) {
        setTimeout(() => {
            abrirCelebracionBibliaCompleta();
        }, 100);
    }
}

function obtenerMensajeCelebracionBiblia() {
    const contador = parseInt(leerPersistencia(CLAVE_CONTADOR_CELEBRACION_BIBLIA, "0") || "0", 10);
    const indice = contador % MENSAJES_CELEBRACION_BIBLIA.length;
    escribirPersistencia(CLAVE_CONTADOR_CELEBRACION_BIBLIA, String(contador + 1));
    return {
        mensaje: MENSAJES_CELEBRACION_BIBLIA[indice],
        fase: indice + 1,
        titulo: TITULOS_CELEBRACION_BIBLIA[indice]
    };
}

function actualizarMensajeCelebracionBiblia() {
    const cuerpo = document.querySelector('#modal-biblia-completa .space-y-5');
    if (!cuerpo) return;
    const modal = document.getElementById('modal-biblia-completa');
    const titulo = modal ? modal.querySelector('h3') : null;
    const botonPrincipal = modal ? modal.querySelector('.mt-8 button') : null;
    const { mensaje, fase, titulo: tituloCelebracion } = obtenerMensajeCelebracionBiblia();
    faseCelebracionBibliaActual = fase;

    if (modal) {
        modal.classList.remove('biblia-celebracion-fase-1', 'biblia-celebracion-fase-2', 'biblia-celebracion-fase-3');
        modal.classList.add(`biblia-celebracion-fase-${fase}`);
    }

    if (titulo) {
        titulo.textContent = tituloCelebracion;
    }

    if (botonPrincipal) {
        botonPrincipal.classList.remove(
            'biblia-celebracion-btn-fase-1',
            'biblia-celebracion-btn-fase-2',
            'biblia-celebracion-btn-fase-3'
        );
        botonPrincipal.classList.add(`biblia-celebracion-btn-fase-${fase}`);
    }

    cuerpo.innerHTML = '';
    const parrafo = document.createElement('p');
    parrafo.textContent = mensaje;
    cuerpo.appendChild(parrafo);
}

function lanzarEfectoCelebracionBiblia() {
    const capaBrillo = document.createElement('div');
    capaBrillo.className = 'biblia-celebracion-brillo';
    document.body.appendChild(capaBrillo);
    setTimeout(() => capaBrillo.remove(), 1700);

    const paletas = {
        1: ['confeti-oro', 'confeti-amber', 'confeti-ivory'],
        2: ['confeti-emerald', 'confeti-oro', 'confeti-ivory'],
        3: ['confeti-rouge', 'confeti-oro', 'confeti-amber']
    };
    const colores = paletas[faseCelebracionBibliaActual] || paletas[1];
    const totalConfeti = 18;

    for (let i = 0; i < totalConfeti; i++) {
        const confeti = document.createElement('div');
        confeti.className = `biblia-confeti ${colores[i % colores.length]}`;
        confeti.style.left = `${Math.random() * 100}%`;
        confeti.style.animationDelay = `${Math.random() * 0.45}s`;
        confeti.style.animationDuration = `${2.2 + Math.random() * 1.4}s`;
        confeti.style.transform = `translateY(-12vh) rotate(${Math.random() * 180}deg)`;
        confeti.style.width = `${0.35 + Math.random() * 0.45}rem`;
        confeti.style.height = `${0.8 + Math.random() * 0.7}rem`;
        document.body.appendChild(confeti);
        setTimeout(() => confeti.remove(), 3800);
    }
}

function obtenerMensajeFelicitacion(nombreLibro) {
    // 1. Buscamos el libro en nuestro diccionario
    const datosLibro = MENSAJES_LIBROS[nombreLibro];

    // 2. Si el libro existe en el diccionario, armamos el mensaje
    if (datosLibro) {
        // Usamos template literals (las comillas invertidas) para inyectar las variables
        const textoFinal = `¡Felicitaciones por completar ${nombreLibro}!\n${datosLibro.mensaje} (${datosLibro.referencia})`;
        return textoFinal;
    } else {
        // Un mensaje por defecto por si hay algún error de tipeo en el nombre del libro
        return `¡Felicitaciones por completar ${nombreLibro}! Has dado un gran paso en tu lectura.`;
    }
}

function estanCuatroEvangeliosLeidos() {
    return EVANGELIOS_CELEBRACION.every(libro => estaLibroLeido(libro));
}

function abrirCelebracionLibroCompleto(nombreLibro, opciones = {}) {
    const modal = document.getElementById('modal-libro-completo');
    const cuerpo = document.getElementById('mensaje-libro-completo');
    if (!modal || !cuerpo) return;

    detenerReproduccionesLuminaActivas();

    const titulo = modal.querySelector('h3');
    const claveMensaje = opciones.claveMensaje || nombreLibro;
    const datosLibro = MENSAJES_LIBROS[claveMensaje] || MENSAJES_LIBROS[nombreLibro];

    if (titulo) {
        titulo.textContent = opciones.titulo || '¡Libro completado!';
    }
    cuerpo.innerHTML = '';

    const intro = document.createElement('p');
    intro.innerHTML = opciones.introHtml || `Caminaste <strong>${nombreLibro}</strong>.`;
    cuerpo.appendChild(intro);

    const mensaje = document.createElement('p');
    mensaje.textContent = datosLibro
        ? datosLibro.mensaje
        : `¡Felicitaciones por completar ${nombreLibro}! Has dado un gran paso en tu lectura.`;
    cuerpo.appendChild(mensaje);

    if (datosLibro?.referencia) {
        const referencia = document.createElement('p');
        referencia.className = 'text-oro font-semibold';
        referencia.textContent = datosLibro.referencia;
        cuerpo.appendChild(referencia);
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.classList.add('libro-completo-activa');
    reproducirAudioCelebracion('audio-celebracion-libro');
}

function verificarCelebracionLibroCompleto(libro, estabaCompletoAntes = false) {
    if (!libro || estabaCompletoAntes) return;

    if (EVANGELIOS_CELEBRACION.includes(libro)) {
        if (estanCuatroEvangeliosLeidos()) {
            abrirCelebracionLibroCompleto(libro, {
                claveMensaje: 'Los Cuatro Evangelios',
                titulo: '¡Evangelistas caminados!',
                introHtml: 'Caminaste el <strong>Evangelio</strong>.'
            });
        }
        return;
    }

    if (estaLibroLeido(libro)) {
        abrirCelebracionLibroCompleto(libro);
    }
}

function cerrarCelebracionLibroCompleto() {
    const modal = document.getElementById('modal-libro-completo');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.classList.remove('libro-completo-activa');
    detenerAudioCelebracion(document.getElementById('audio-celebracion-libro'));

    const progreso = obtenerProgresoBiblia();
    if (celebracionBibliaPendiente && progreso.total > 0 && progreso.leidos === progreso.total && bibliaCompletaCelebrada) {
        setTimeout(() => {
            abrirCelebracionBibliaCompleta();
        }, 100);
    }
}

function verificarEventoBibliaCompleta() {
    const progreso = obtenerProgresoBiblia();
    const completada = progreso.total > 0 && progreso.leidos === progreso.total;

    if (completada) {
        document.body.classList.add('biblia-completa-activa');
        if (!bibliaCompletaCelebrada && leerPersistencia(CLAVE_EVENTO_BIBLIA_COMPLETA) !== "true") {
            bibliaCompletaCelebrada = true;
            escribirPersistencia(CLAVE_EVENTO_BIBLIA_COMPLETA, "true");
            setTimeout(() => {
                const modalLibroCompleto = document.getElementById('modal-libro-completo');
                const hayCelebracionLibroVisible = modalLibroCompleto && !modalLibroCompleto.classList.contains('hidden');

                if (hayCelebracionLibroVisible) {
                    celebracionBibliaPendiente = true;
                    return;
                }

                abrirCelebracionBibliaCompleta();
            }, 250);
        }
    } else {
        bibliaCompletaCelebrada = false;
        celebracionBibliaPendiente = false;
        eliminarPersistencia(CLAVE_EVENTO_BIBLIA_COMPLETA);
        document.body.classList.remove('biblia-completa-activa');
        cerrarCelebracionBibliaCompleta();
        cerrarConfirmacionReinicioBiblia();
    }
}

function crearEntradasResetProgresoLecturaLumina(resetAt) {
    return [
        { key: CLAVE_LEIDOS, value: '[]', deleted: false, updatedAtLocal: resetAt, deviceId: dispositivoNubeLuminaId },
        { key: CLAVE_LEIDOS_RESET_AT, value: resetAt, deleted: false, updatedAtLocal: resetAt, deviceId: dispositivoNubeLuminaId },
        { key: CLAVE_EVENTO_BIBLIA_COMPLETA, value: null, deleted: true, updatedAtLocal: resetAt, deviceId: dispositivoNubeLuminaId }
    ];
}

async function registrarResetProgresoLecturaLumina(resetAt = obtenerMarcaTiempoPersistencia()) {
    leidos = new Set();
    bibliaCompletaCelebrada = false;
    celebracionBibliaPendiente = false;
    document.body.classList.remove('biblia-completa-activa');

    await Promise.all([
        escribirPersistencia(CLAVE_LEIDOS, '[]', resetAt),
        escribirPersistencia(CLAVE_LEIDOS_RESET_AT, resetAt, resetAt),
        eliminarPersistencia(CLAVE_EVENTO_BIBLIA_COMPLETA, resetAt)
    ]);

    return crearEntradasResetProgresoLecturaLumina(resetAt);
}

function refrescarVistaTrasResetProgresoLecturaLumina(mostrarToast = true) {
    actualizarBotonesLeidoLibros();
    cerrarConfirmacionReinicioBiblia();
    cerrarCelebracionBibliaCompleta();

    if (estaVistaVisible('vista-lectura') && libroActual) {
        abrirLectura(capituloActual);
    } else if (estaVistaVisible('vista-capitulos') && libroActual) {
        abrirCapitulos(libroActual, obtenerCantidadCapitulos(libroActual));
    } else {
        inicializarIndice();
    }

    actualizarBotonesLeidoLibros();
    actualizarBotonesLeidoVistaLectura();
    actualizarProgresoCapituloVista();
    actualizarProgresoLibroVista();
    actualizarProgresoTestamentosVista();
    actualizarProgresoBibliaVista();
    if (mostrarToast) {
        lanzarToast('Progreso de lectura reiniciado');
    }
}

function actualizarBotonesLeidoLibros() {
    document.querySelectorAll('[data-tipo-leido="libro"]').forEach(btn => {
        const libro = btn.dataset.libro;
        actualizarBotonLeido(
            btn.id,
            estaLibroLeido(libro),
            'Marcar como no leído',
            'Marcar como leído'
        );
    });

    document.querySelectorAll('[data-libro-principal]').forEach(btn => {
        const libro = btn.dataset.libroPrincipal;
        const leido = estaLibroLeido(libro);
        btn.classList.toggle('libro-leido', leido);
        btn.setAttribute('title', leido ? `${libro} (leído)` : libro);
        btn.setAttribute('aria-label', leido ? `${libro}, libro leído` : `${libro}, libro no leído`);
    });

    const btnLibroVista = document.getElementById('btn-leido-libro-vista');
    if (btnLibroVista && libroActual) {
        const leido = estaLibroLeido(libroActual);
        actualizarBotonLeido(
            btnLibroVista.id,
            leido,
            'Marcar como no leído',
            'Marcar como leído'
        );
        const etiqueta = btnLibroVista.querySelector('.texto-leido-libro');
        if (etiqueta) {
            etiqueta.textContent = leido ? 'LIBRO LEÍDO' : 'LIBRO NO LEÍDO';
        }
    }
}

function toggleLeidoTestamento(testamento) {
    const marcado = !estaTestamentoLeido(testamento);
    marcarTestamentoLeido(testamento, marcado);
    guardarLeidos();
    inicializarIndice();
    lanzarToast(marcado ? `${testamento} marcado como leído` : `${testamento} marcado como no leído`);
}

function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>]/g, function (m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

function renderizarTextoPlanoHtml(texto, preservarSaltos = false) {
    const html = escapeHtml(String(texto || ''));
    return preservarSaltos ? html.replace(/\n/g, '<br>') : html;
}

function obtenerTokensBusquedaResaltables(termino) {
    const terminoNormalizado = normalizarTexto(normalizarTerminoBusqueda(termino)).trim();
    if (!terminoNormalizado) return [];

    const conceptos = normalizarConceptosBusqueda(termino);
    if (conceptos.length > 1) {
        return conceptos.sort((a, b) => b.length - a.length);
    }

    const palabras = extraerPalabras(terminoNormalizado);

    if (palabras.length > 1) {
        return [terminoNormalizado];
    }

    const tokens = new Set();

    palabras.forEach(palabra => {
        if (palabra) tokens.add(palabra);
    });

    if (tokens.size === 0 && terminoNormalizado) {
        tokens.add(terminoNormalizado);
    }

    return Array.from(tokens).sort((a, b) => b.length - a.length);
}

function construirTextoNormalizadoConMapa(texto) {
    const textoPlano = String(texto || '');
    let textoNormalizado = '';
    const mapaIndices = [];
    let indiceOriginal = 0;

    for (const caracter of textoPlano) {
        const caracterNormalizado = normalizarTexto(caracter);

        for (const fragmento of caracterNormalizado) {
            textoNormalizado += fragmento;
            mapaIndices.push({
                inicio: indiceOriginal,
                fin: indiceOriginal + caracter.length
            });
        }

        indiceOriginal += caracter.length;
    }

    return { textoNormalizado, mapaIndices };
}

function esCaracterDePalabraBusqueda(caracter) {
    return Boolean(caracter) && /[\p{L}\p{M}']/u.test(caracter);
}

function tieneLimitesDePalabraBusqueda(textoNormalizado, inicio, fin) {
    const caracterAnterior = inicio > 0 ? textoNormalizado[inicio - 1] : '';
    const caracterSiguiente = fin < textoNormalizado.length ? textoNormalizado[fin] : '';
    return !esCaracterDePalabraBusqueda(caracterAnterior) && !esCaracterDePalabraBusqueda(caracterSiguiente);
}

function fusionarRangosTexto(rangos) {
    if (!Array.isArray(rangos) || rangos.length === 0) return [];

    const ordenados = [...rangos].sort((a, b) => {
        if (a.inicio !== b.inicio) return a.inicio - b.inicio;
        return b.fin - a.fin;
    });

    const fusionados = [ordenados[0]];
    for (let i = 1; i < ordenados.length; i++) {
        const actual = ordenados[i];
        const ultimo = fusionados[fusionados.length - 1];
        if (actual.inicio <= ultimo.fin) {
            ultimo.fin = Math.max(ultimo.fin, actual.fin);
        } else {
            fusionados.push(actual);
        }
    }

    return fusionados;
}

function obtenerRangosResaltadoBusqueda(texto, termino) {
    const tokens = obtenerTokensBusquedaResaltables(termino);
    if (tokens.length === 0) return [];

    const { textoNormalizado, mapaIndices } = construirTextoNormalizadoConMapa(texto);
    if (!textoNormalizado || mapaIndices.length === 0) return [];

    const rangos = [];

    tokens.forEach(token => {
        let desde = 0;
        while (desde < textoNormalizado.length) {
            const indice = textoNormalizado.indexOf(token, desde);
            if (indice === -1) break;

            const fin = indice + token.length;
            if (tieneLimitesDePalabraBusqueda(textoNormalizado, indice, fin)) {
                rangos.push({
                    inicio: mapaIndices[indice].inicio,
                    fin: mapaIndices[fin - 1].fin
                });
            }

            desde = indice + Math.max(1, token.length);
        }
    });

    return fusionarRangosTexto(rangos);
}

function renderizarTextoBusquedaResaltadoHtml(texto, termino = '', opciones = {}) {
    const textoPlano = String(texto || '');
    const preservarSaltos = opciones.preservarSaltos === true;
    const rangos = obtenerRangosResaltadoBusqueda(textoPlano, termino);

    if (rangos.length === 0) {
        return renderizarTextoPlanoHtml(textoPlano, preservarSaltos);
    }

    const partes = [];
    let cursor = 0;

    rangos.forEach(rango => {
        if (rango.inicio > cursor) {
            partes.push(renderizarTextoPlanoHtml(textoPlano.slice(cursor, rango.inicio), preservarSaltos));
        }

        partes.push(`<span class="palabra-resaltada">${renderizarTextoPlanoHtml(textoPlano.slice(rango.inicio, rango.fin), preservarSaltos)}</span>`);
        cursor = rango.fin;
    });

    if (cursor < textoPlano.length) {
        partes.push(renderizarTextoPlanoHtml(textoPlano.slice(cursor), preservarSaltos));
    }

    return partes.join('');
}

function renderizarTextoComentarioHtml(texto, termino = '') {
    return renderizarTextoBusquedaResaltadoHtml(texto, termino, { preservarSaltos: true });
}

function inicializarIndice() {
    return inicializarIndiceV2();
}

function obtenerTodosLosLibros() {
    return [...canonBiblico["Antiguo Testamento"], ...canonBiblico["Nuevo Testamento"]];
}

function poblarSelectoresRapidos() {
    const todosLibros = obtenerTodosLosLibros();
    const selectorCap = document.getElementById('selector-rapido-capitulos');
    const selectorLect = document.getElementById('selector-rapido-lectura');
    const opcionesHtml = '<option value="">Cambiar libro</option>' + todosLibros.map(libro => `<option value="${libro.nombre}">${libro.nombre}</option>`).join('');
    selectorCap.innerHTML = opcionesHtml;
    selectorLect.innerHTML = opcionesHtml;
    selectorCap.addEventListener('change', (e) => {
        let libro = e.target.value;
        if (libro) {
            let encontrado = todosLibros.find(l => l.nombre === libro);
            if (encontrado) abrirCapitulos(encontrado.nombre, encontrado.caps);
            selectorCap.value = "";
        }
    });
    selectorLect.addEventListener('change', (e) => {
        let libro = e.target.value;
        if (libro) {
            let encontrado = todosLibros.find(l => l.nombre === libro);
            if (encontrado) abrirCapitulos(encontrado.nombre, encontrado.caps);
            selectorLect.value = "";
        }
    });
}

let solicitudPanelTradicionLumina = 0;

async function abrirPrefacio(libro, capitulo = 0, opciones = null) {
    const btnComparacion=document.getElementById('btn-comparacion-versiculo');
    if(btnComparacion){btnComparacion.hidden=true;btnComparacion.classList.add('hidden');btnComparacion.onclick=null;}
    const solicitud = ++solicitudPanelTradicionLumina;
    const capituloPrefacio = obtenerCapituloPrefacio(libro, capitulo);
    if (!comentariosDisponiblesParaLibro(libro)) {
        const referenciaCarga = formatearReferenciaPrefacio(libro, capituloPrefacio);
        document.getElementById('titulo-panel-versiculo').innerHTML = referenciaCarga;
        document.getElementById('cita-panel-sticky').innerHTML = '';
        document.getElementById('contenido-panel-tradicion').innerHTML = `
            <div class="text-gray-600 dark:text-gray-400 italic font-sans text-center py-10">
                <i class="fas fa-spinner fa-spin mr-2" aria-hidden="true"></i> Cargando prefacio de la Tradición...
            </div>
        `;
        abrirPanelLateral('panel-comentarios');
        await asegurarComentariosCargados({ silencioso: true, libro });
        if (solicitud !== solicitudPanelTradicionLumina) return;
    }

    const comentarios = obtenerComentariosPrefacio(libro, capituloPrefacio);
    const referenciaPrefacio = formatearReferenciaPrefacio(libro, capituloPrefacio);
    const esPrefacioSalmo = libro === 'Salmos' && capituloPrefacio > 0;
    const terminoBusqueda = normalizarTerminoBusqueda(opciones?.terminoBusqueda || '');

    document.getElementById('titulo-panel-versiculo').innerHTML = referenciaPrefacio;
    document.getElementById('cita-panel-sticky').innerHTML = '';

    const panelHtml = `
        <div class="mb-5 p-4 bg-amber-50/40 dark:bg-gray-700 rounded-lg border-l-4 border-oro">
            <p class="text-sm font-serif italic text-gray-700 dark:text-gray-300">${esPrefacioSalmo
            ? `Antes de entrar versículo por versículo, acá queda lo que San Agustín comenta en general sobre ${libro} ${capituloPrefacio}.`
            : `Comentarios introductorios de los Padres y Doctores sobre ${libro}.`}</p>
        </div>
        <div class="text-xs font-sans text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2"><i class="fas fa-feather-alt"></i> ${esPrefacioSalmo ? 'Tradición sobre el salmo' : EVANGELIOS_CELEBRACION.includes(libro) ? 'Tradición sobre el Evangelio' : 'Tradición sobre el libro'}</div>
    ` + (comentarios.length === 0 ? `<div class="text-gray-600 dark:text-gray-400 italic font-sans text-center py-10">${comentariosDisponiblesParaLibro(libro) ? 'Comentarios del prefacio en preparación.' : 'No se pudieron cargar los comentarios. Volvé a intentarlo con conexión.'}</div>` : comentarios.map((c, idx) => {
                const esFav = esFavoritoComentario(libro, capituloPrefacio, 0, 'tradicion', idx);
                const accionFavorito = esFav ? 'Quitar de favoritos' : 'Agregar a favoritos';
                const identificadorFavorito = obtenerIdentificadorFavoritoComentario(libro, capituloPrefacio, 0, 'tradicion', idx);
                return `
        <div class="comentario-panel-item border-l-4 border-oro/30 pl-4 py-2" data-panel-comentario-idx="${idx}">
            <div class="flex justify-between items-start">
                <h3 class="font-bold text-xs text-oro"><button type="button" class="estudio-autor-enlace" title="Conocer al autor">${escapeHtml(c.autor)}</button></h3>
                <button id="star_com_${libro}_${capituloPrefacio}_0_tradicion_${idx}"
                        data-favorito-comentario="${identificadorFavorito}"
                        onclick="toggleFavoritoComentario('${libro}', ${capituloPrefacio}, 0, 'tradicion', ${idx})"
                        class="estrella-fav-comentario ${esFav ? 'activa' : ''} transition"
                        title="${accionFavorito}"
                        aria-label="${accionFavorito} comentario de ${escapeHtml(referenciaPrefacio)}"
                        aria-pressed="${esFav ? 'true' : 'false'}"><i class="fas fa-star"></i></button>
            </div>
            ${c.obra ? `<div class="text-xs text-gray-600 dark:text-gray-400 mt-1">${escapeHtml(c.obra)}${c.tipo ? ` · ${escapeHtml(c.tipo)}` : ""}</div>` : ""}
            <p class="text-gray-700 dark:text-gray-300 text-sm mt-2">${renderizarTextoComentarioHtml(c.texto, terminoBusqueda)}</p>
            ${c.notaEditorial ? `<p class="text-xs text-gray-600 dark:text-gray-400 mt-2"><strong>Nota editorial:</strong> ${escapeHtml(c.notaEditorial)}</p>` : ""}

            <button class="btn-compartir-comentario mt-2 text-xs text-oro hover:underline flex items-center gap-1"
                    data-libro="${libro.replace(/"/g, '&quot;')}"
                    data-capitulo="${capituloPrefacio}"
                    data-versiculo="0"
                    data-autor="${escapeHtml(c.autor).replace(/"/g, '&quot;')}"
                    data-texto="${escapeHtml(c.texto).replace(/"/g, '&quot;')}">
                <i class="fas fa-share-alt"></i>
            </button>
        </div>
    `}).join(''));
    document.getElementById('contenido-panel-tradicion').innerHTML = panelHtml;
    document.querySelectorAll('.btn-compartir-comentario').forEach(btn => {
        btn.onclick = function (e) {
            e.preventDefault();
            compartirComentario(
                this.dataset.libro,
                parseInt(this.dataset.capitulo),
                parseInt(this.dataset.versiculo),
                this.dataset.autor,
                this.dataset.texto
            );
        };
    });

    const tabTrad = document.getElementById('tab-tradicion');
    const tabRel = document.getElementById('tab-relacionadas');
    const tabPers = document.getElementById('tab-personales');
    const divTrad = document.getElementById('contenido-panel-tradicion');
    const divRel = document.getElementById('contenido-panel-relacionadas');
    const divPers = document.getElementById('contenido-panel-personales');
    tabRel?.classList.add('hidden');
    if (divRel) {
        divRel.innerHTML = '';
        divRel.classList.add('hidden');
    }
    tabTrad.classList.add('border-b-2', 'border-oro', 'text-oro');
    tabTrad.classList.remove('text-gray-500', 'dark:text-gray-400');
    tabRel?.classList.remove('border-b-2', 'border-oro', 'text-oro');
    tabRel?.classList.add('text-gray-500', 'dark:text-gray-400');
    tabPers.classList.remove('border-b-2', 'border-oro', 'text-oro');
    tabPers.classList.add('text-gray-500', 'dark:text-gray-400');
    divTrad.classList.remove('hidden');
    divPers.classList.add('hidden');

    if (Number.isInteger(opciones?.idxLlegada)) {
        requestAnimationFrame(() => resaltarAnotacionPanel('tradicion', opciones.idxLlegada));
    }

    abrirPanelLateral('panel-comentarios');
}

function asegurarBotonPrefacioLectura() {
    const filaAcciones = document.getElementById('subtitulo-capitulo')?.parentElement;
    if (!filaAcciones) return null;

    let boton = document.getElementById('btn-prefacio-lectura');
    if (boton) return boton;

    boton = document.createElement('button');
    boton.type = 'button';
    boton.id = 'btn-prefacio-lectura';
    boton.className = 'btn-leer-capitulo transition-all flex items-center gap-2 text-sm font-bold px-3 py-1 rounded-full hidden';
    boton.innerHTML = '<i class="fas fa-scroll"></i> PREFACIO';
    filaAcciones.appendChild(boton);
    return boton;
}

function actualizarBotonPrefacioLectura(libro, capitulo) {
    const boton = asegurarBotonPrefacioLectura();
    if (!boton) return;

    const capituloPrefacio = obtenerCapituloPrefacio(libro, capitulo);
    const visible = tienePrefacio(libro, capituloPrefacio);
    boton.classList.toggle('hidden', !visible);

    if (!visible) {
        boton.onclick = null;
        return;
    }

    const referencia = formatearReferenciaPrefacio(libro, capituloPrefacio);
    boton.title = `Abrir ${referencia}`;
    boton.setAttribute('aria-label', `Abrir ${referencia}`);
    boton.onclick = () => abrirPrefacio(libro, capituloPrefacio);
}

function abrirCapitulos(nombreLibro, cantidadCapitulos) {
    return abrirCapitulosV2(nombreLibro, cantidadCapitulos);
}

function abrirLibroPendientePortadaRapida() {
    const libroPendiente = String(window.__luminaLibroPendientePortada || '').trim();
    if (!libroPendiente) return false;

    window.__luminaLibroPendientePortada = '';
    abrirCapitulos(libroPendiente, obtenerCantidadCapitulos(libroPendiente));
    return true;
}

function volverAVistaCapitulosActual() {
    if (!libroActual) {
        mostrarVista('vista-libros');
        return;
    }

    abrirCapitulos(libroActual, obtenerCantidadCapitulos(libroActual));

    requestAnimationFrame(() => {
        const botonCapituloActual = document.querySelector(
            `#contenedor-capitulos .btn-capitulo-principal[data-capitulo-principal="${capituloActual}"]`
        );

        if (botonCapituloActual) {
            botonCapituloActual.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
        }
    });
}

function obtenerIdMenuAccionesVersiculo(libro, capitulo, versiculo) {
    return `verse_menu_${sanearIdDom(`${libro}_${capitulo}_${versiculo}`)}`;
}

function limpiarPosicionMenuAccionesVersiculo(menu) {
    if (!menu) return;
    menu.classList.remove('verse-card-menu-upward');
    menu.style.maxHeight = '';
}

function actualizarTarjetasMenuAccionesVersiculo(menuActivoId = null) {
    document.querySelectorAll('.verse-card').forEach(tarjeta => {
        const menu = tarjeta.querySelector('.verse-card-menu');
        const activa = !!menuActivoId && menu?.id === menuActivoId;
        tarjeta.classList.toggle('verse-card-menu-open', activa);
    });
}

function posicionarMenuAccionesVersiculo(menu, boton) {
    if (!menu || menu.classList.contains('hidden')) return;

    limpiarPosicionMenuAccionesVersiculo(menu);

    const contenedorScroll = menu.closest('#scroll-versiculos');
    const limiteRect = contenedorScroll?.getBoundingClientRect?.() || { top: 0, bottom: window.innerHeight };
    const botonRect = boton?.getBoundingClientRect?.() || menu.parentElement?.getBoundingClientRect?.() || menu.getBoundingClientRect();
    const alturaMenu = menu.getBoundingClientRect().height;
    const margen = 16;
    const espacioAbajo = Math.max(0, limiteRect.bottom - botonRect.bottom - margen);
    const espacioArriba = Math.max(0, botonRect.top - limiteRect.top - margen);
    const abrirHaciaArriba = alturaMenu > espacioAbajo && espacioArriba > espacioAbajo;
    const espacioDisponible = abrirHaciaArriba ? espacioArriba : espacioAbajo;

    menu.classList.toggle('verse-card-menu-upward', abrirHaciaArriba);

    if (espacioDisponible > 0 && alturaMenu > espacioDisponible) {
        menu.style.maxHeight = `${Math.max(96, Math.floor(espacioDisponible))}px`;
    }
}

function cerrarMenusAccionesVersiculo(exceptoId = null) {
    document.querySelectorAll('.verse-card-menu').forEach(menu => {
        const mantener = !!exceptoId && menu.id === exceptoId;
        if (!mantener) {
            limpiarPosicionMenuAccionesVersiculo(menu);
        }
        menu.classList.toggle('hidden', !mantener);
    });

    document.querySelectorAll('.btn-verse-menu[aria-controls]').forEach(boton => {
        const expandido = !!exceptoId && boton.getAttribute('aria-controls') === exceptoId;
        boton.setAttribute('aria-expanded', expandido ? 'true' : 'false');
    });

    actualizarTarjetasMenuAccionesVersiculo(exceptoId);
}

function toggleMenuAccionesVersiculo(event, menuId, boton) {
    event?.stopPropagation();
    const menu = document.getElementById(menuId);
    if (!menu) return;

    const estabaOculto = menu.classList.contains('hidden');
    cerrarMenusAccionesVersiculo(estabaOculto ? menuId : null);

    if (estabaOculto) {
        requestAnimationFrame(() => posicionarMenuAccionesVersiculo(menu, boton));
    }

    if (!estabaOculto && boton) {
        boton.setAttribute('aria-expanded', 'false');
    }
}

function construirAccionesVersiculoHtml(libro, capitulo, versiculo, textoOriginal, favorito, leido, esInicio) {
    const menuId = obtenerIdMenuAccionesVersiculo(libro, capitulo, versiculo);
    const referencia = formatearReferenciaCompartida(libro, capitulo, versiculo);
    const libroLiteral = JSON.stringify(libro);
    const textoLiteral = JSON.stringify(textoOriginal || '');
    const menuLiteral = JSON.stringify(menuId);
    const accionFavorito = favorito ? 'Quitar de favoritos' : 'Agregar a favoritos';
    const accionLeido = leido ? 'Marcar como no leído' : 'Marcar como leído';
    const accionInicio = esInicio ? 'Quitar versículo de bienvenida' : 'Usar como versículo de bienvenida';

    return `
        <div class="verse-card-acciones flex gap-1 items-center flex-shrink-0">
            <button type="button"
                class="btn-versiculo-coleccion text-gray-400 hover:text-oro transition"
                onclick='event.stopPropagation(); abrirModalAgregarVersiculoAColeccion(${libroLiteral}, ${capitulo}, ${versiculo}, ${textoLiteral}); return false;'
                title="Agregar a una colección"
                aria-label="Agregar ${escapeHtml(referencia)} a una colección">
                <i class="fas fa-plus"></i>
            </button>
            <button type="button"
                id="star_${libro}_${capitulo}_${versiculo}"
                data-favorito-versiculo="${obtenerIdentificadorFavoritoVersiculo(libro, capitulo, versiculo)}"
                class="estrella-fav ${favorito ? 'activa' : ''} text-gray-400 hover:text-oro transition p-1"
                onclick='event.stopPropagation(); toggleFavoritoVersiculo(${libroLiteral}, ${capitulo}, ${versiculo}); return false;'
                title="${accionFavorito}"
                aria-label="${accionFavorito} ${escapeHtml(referencia)}"
                aria-pressed="${favorito ? 'true' : 'false'}">${favorito ? '★' : '☆'}</button>
            <div class="verse-card-menu-wrap">
                <button type="button"
                    class="btn-verse-menu text-gray-400 hover:text-oro transition"
                    onclick='toggleMenuAccionesVersiculo(event, ${menuLiteral}, this); return false;'
                    title="Más acciones"
                    aria-label="Más acciones para ${escapeHtml(referencia)}"
                    aria-haspopup="menu"
                    aria-controls="${menuId}"
                    aria-expanded="false">
                    <i class="fas fa-ellipsis-h"></i>
                </button>
                <div id="${menuId}" class="verse-card-menu hidden" onclick="event.stopPropagation()">
                    <button type="button"
                        data-versiculo-inicio="${libro}_${capitulo}_${versiculo}"
                        data-libro-versiculo-inicio="${libro.replace(/"/g, '&quot;')}"
                        data-capitulo-versiculo-inicio="${capitulo}"
                        data-versiculo-versiculo-inicio="${versiculo}"
                        class="verse-card-menu-item ${esInicio ? 'activa' : ''}"
                        onclick='event.stopPropagation(); toggleVersiculoInicio(${libroLiteral}, ${capitulo}, ${versiculo}, ${textoLiteral}); cerrarMenusAccionesVersiculo(); return false;'
                        title="${accionInicio}"
                        aria-label="${accionInicio} ${escapeHtml(referencia)}"
                        aria-pressed="${esInicio ? 'true' : 'false'}">
                        <i class="fas fa-door-open menu-item-icono" aria-hidden="true"></i>
                        <span>${esInicio ? 'Quitar versículo de bienvenida' : 'Usar como versículo de bienvenida'}</span>
                    </button>
                    <button type="button"
                        class="verse-card-menu-item"
                        onclick='event.stopPropagation(); cerrarMenusAccionesVersiculo(); guardarPasajeDesdeVersiculo(${libroLiteral}, ${capitulo}, ${versiculo}); return false;'
                        title="Guardar un rango que empieza en este versículo"
                        aria-label="Guardar pasaje desde ${escapeHtml(referencia)}">
                        <i class="fas fa-bookmark menu-item-icono" aria-hidden="true"></i>
                        <span>Guardar pasaje...</span>
                    </button>
                    <button type="button"
                        id="audio_${libro}_${capitulo}_${versiculo}"
                        class="verse-card-menu-item btn-audio-versiculo"
                        onclick='event.stopPropagation(); cerrarMenusAccionesVersiculo(); escucharVersiculo(${libroLiteral}, ${capitulo}, ${versiculo}, ${textoLiteral}, this); return false;'
                        title="Escuchar versículo"
                        aria-label="Escuchar ${escapeHtml(referencia)}"
                        aria-pressed="false">
                        <i class="fas fa-volume-up menu-item-icono text-sm" aria-hidden="true"></i>
                        <span>Escuchar</span>
                    </button>
                    <button type="button"
                        class="verse-card-menu-item"
                        onclick='event.stopPropagation(); cerrarMenusAccionesVersiculo(); agregarVersiculoAColaLectura(${libroLiteral}, ${capitulo}, ${versiculo}, ${textoLiteral}); return false;'
                        title="Añadir a la cola de lectura"
                        aria-label="Añadir ${escapeHtml(referencia)} a la cola de lectura">
                        <i class="fas fa-list-ul menu-item-icono text-sm" aria-hidden="true"></i>
                        <span>Añadir a cola</span>
                    </button>
                    <button type="button"
                        class="verse-card-menu-item"
                        onclick='event.stopPropagation(); cerrarMenusAccionesVersiculo(); compartirVersiculo(${libroLiteral}, ${capitulo}, ${versiculo}, ${textoLiteral}); return false;'
                        title="Compartir versículo o crear tarjeta"
                        aria-label="Compartir ${escapeHtml(referencia)}">
                        <i class="fas fa-share-alt menu-item-icono" aria-hidden="true"></i>
                        <span>Compartir...</span>
                    </button>
                    <button type="button"
                        id="read_${libro}_${capitulo}_${versiculo}"
                        class="verse-card-menu-item btn-leido-versiculo ${leido ? 'activo text-emerald-600 dark:text-emerald-400' : ''}"
                        onclick='event.stopPropagation(); cerrarMenusAccionesVersiculo(); toggleLeidoVersiculo(${libroLiteral}, ${capitulo}, ${versiculo}); return false;'
                        title="${accionLeido}"
                        aria-label="${accionLeido} ${escapeHtml(referencia)}"
                        aria-pressed="${leido ? 'true' : 'false'}">
                        <i class="fas ${leido ? 'fa-check-circle' : 'fa-circle'} icono-leido menu-item-icono text-sm" aria-hidden="true"></i>
                        <span>${leido ? 'Marcar como no leído' : 'Marcar como leído'}</span>
                    </button>
                </div>
            </div>
        </div>
    `;
}

function actualizarGruposTradicionLectura(libro, capitulo) {
    if (libroActual !== libro || Number(capituloActual) !== Number(capitulo)
        || !estaVistaVisible('vista-lectura')) return;
    const grupos = obtenerGruposTradicionCompartidaCapitulo(libro, capitulo);
    const versiculos = Object.keys(bibleContent[libro]?.[capitulo] || {}).map(Number);
    for (const versiculo of versiculos) {
        const tarjeta = document.getElementById(`verse_${libro}_${capitulo}_${versiculo}`);
        if (!tarjeta || !tarjeta.classList.contains('verse-card')) continue;
        const anteriores = Array.from(tarjeta.classList).filter(clase => clase.startsWith('verse-card-tradicion-'));
        if (anteriores.length) tarjeta.classList.remove(...anteriores);
        const marcador = construirMarcadorTradicionCompartidaHtml(grupos, versiculo);
        if (marcador.clasesCard) tarjeta.classList.add(...marcador.clasesCard.split(' '));
        tarjeta.querySelector(':scope > .tradicion-barras')?.remove();
        if (marcador.html) tarjeta.insertAdjacentHTML('afterbegin', marcador.html);
    }
    actualizarBotonPrefacioLectura(libro, capitulo);
}

async function abrirLectura(capitulo) {
    capituloActual = capitulo;
    document.getElementById('titulo-lectura').innerText = libroActual;
    document.getElementById('subtitulo-capitulo').innerHTML = `Capítulo ${capitulo}`;
    actualizarBotonPrefacioLectura(libroActual, capitulo);
    const contenedor = document.getElementById('contenedor-versiculos');
    contenedor.innerHTML = '';
    cerrarMenusAccionesVersiculo();

    const bibliaLista = await asegurarBibliaCargada({
        mostrar: true,
        mensaje: 'Cargando la Palabra para abrir este capítulo...'
    });
    if (!bibliaLista) return;

    contenedor.innerHTML = '';
    const lecturaActualVisible = versiculoActualEnLectura
        && versiculoActualEnLectura.libro === libroActual
        && versiculoActualEnLectura.capitulo === capitulo;

    const capituloLeido = estaCapituloLeido(libroActual, capitulo);
    const capituloGuardadoComoPasaje = esCapituloGuardadoComoPasaje(libroActual, capitulo);
    const libroActualLiteral = JSON.stringify(libroActual);
    const barraCapitulo = document.createElement('div');
    barraCapitulo.className = 'lectura-acciones-capitulo flex flex-wrap justify-center gap-2 mt-6 mb-4';
    barraCapitulo.innerHTML = `
        <button type="button"
                id="btn-leido-capitulo-vista"
                class="btn-leido-capitulo-vista inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-300/60 dark:border-emerald-500/40 bg-emerald-50/80 dark:bg-emerald-900/25 text-emerald-700 dark:text-emerald-300 font-sans font-bold text-sm transition hover:scale-[1.02]"
                onclick='event.stopPropagation(); toggleLeidoCapitulo(${libroActualLiteral}, ${capitulo}); return false;'
                title="${capituloLeido ? 'Marcar como no leído' : 'Marcar como leído'}"
                aria-label="${capituloLeido ? 'Marcar como no leído' : 'Marcar como leído'}"
                aria-pressed="${capituloLeido ? 'true' : 'false'}">
            <i class="fas ${capituloLeido ? 'fa-check-circle' : 'fa-circle'} icono-leido"></i>
            <span class="texto-leido-capitulo">${capituloLeido ? 'CAPÍTULO LEÍDO' : 'CAPÍTULO NO LEÍDO'}</span>
        </button>
        <button type="button"
                id="btn-guardar-capitulo-pasaje"
                class="btn-guardar-capitulo-pasaje ${capituloGuardadoComoPasaje ? 'activo' : ''} inline-flex items-center gap-2 px-4 py-2 rounded-full border border-oro/30 bg-oro/10 text-oro font-sans font-bold text-sm transition hover:scale-[1.02] hover:bg-oro/20"
                onclick='event.stopPropagation(); toggleCapituloActualComoPasaje(${libroActualLiteral}, ${capitulo}); return false;'
                title="${capituloGuardadoComoPasaje ? 'Quitar capítulo de pasajes guardados' : 'Guardar capítulo como pasaje'}"
                aria-label="${capituloGuardadoComoPasaje ? 'Quitar capítulo de pasajes guardados' : 'Guardar capítulo como pasaje'}"
                aria-pressed="${capituloGuardadoComoPasaje ? 'true' : 'false'}">
            <i class="fas fa-bookmark"></i>
            <span data-pasaje-capitulo-texto>${capituloGuardadoComoPasaje ? 'CAPÍTULO GUARDADO' : 'GUARDAR CAPÍTULO'}</span>
        </button>
    `;

    const todosLibros = obtenerTodosLosLibros();
    const indiceLibroActual = todosLibros.findIndex(l => l.nombre === libroActual);
    const esGenesis1 = libroActual === 'Génesis' && capitulo === 1;

    if (!esGenesis1) {
        const botonesNavInicio = document.createElement('div');
        botonesNavInicio.className = 'lectura-nav-inicio flex justify-center gap-3 mb-6';
        botonesNavInicio.innerHTML = `
            <button onclick="irAlCapituloAnterior()" class="btn-nav-lectura px-4 py-2 bg-oro/10 hover:bg-oro/20 text-oro border border-oro/20 rounded-lg font-sans text-sm font-bold transition flex items-center gap-2">
                <i class="fas fa-chevron-left"></i> Anterior
            </button>
        `;
        contenedor.appendChild(botonesNavInicio);
    }

    const progresoCapitulo = obtenerProgresoCapitulo(libroActual, capitulo);
    const cabeceraProgreso = document.getElementById('cabecera-progreso-lectura');
    if (cabeceraProgreso) cabeceraProgreso.innerHTML = '';

    const bloqueProgreso = document.createElement('div');
    bloqueProgreso.id = 'progreso-capitulo-vista';
    bloqueProgreso.className = 'progreso-capitulo-vista mb-5 rounded-2xl p-4';
    bloqueProgreso.innerHTML = `
        <div class="flex items-center justify-between gap-3 mb-2">
            <span class="text-xs uppercase tracking-wider font-sans font-bold text-gray-500 dark:text-gray-400">Progreso de lectura</span>
            <span class="texto-progreso-capitulo text-xs font-sans font-bold text-gray-700 dark:text-gray-200 flex items-center gap-2">
                <span data-progreso-texto>${progresoCapitulo.leidos}/${progresoCapitulo.total}</span>
            </span>
        </div>
        <div class="relative w-full pt-6">
            <div class="w-full h-2 rounded-full overflow-hidden bg-black/10 dark:bg-white/10">
                <div data-progreso-barra class="${claseBarraProgresoBiblioteca()}" style="width: ${progresoCapitulo.porcentaje}%"></div>
            </div>
            <div data-progreso-burbuja class="progreso-burbuja" style="left: ${limitarPorcentajeBurbuja(progresoCapitulo.porcentaje)}%">${progresoCapitulo.porcentaje}%</div>
        </div>
    `;
    if (cabeceraProgreso) {
        cabeceraProgreso.appendChild(bloqueProgreso);
    } else {
        contenedor.appendChild(bloqueProgreso);
    }

    const versiculosObj = bibleContent[libroActual]?.[capitulo] || {};
    const numerosVersiculos = Object.keys(versiculosObj).map(Number).sort((a, b) => a - b);
    const usaAcotacionesEspeciales = libroUsaAcotacionesEspeciales(libroActual);
    const gruposTradicionCompartida = obtenerGruposTradicionCompartidaCapitulo(libroActual, capitulo);
    if (numerosVersiculos.length > 0) {
        const versiculosHtml = [];

        numerosVersiculos.forEach(v => {
            const textoOriginal = versiculosObj[v];
            const textoHTML = resaltarPalabras(textoOriginal);
            const favorito = esFavoritoVersiculo(libroActual, capitulo, v);
            const leido = esVersiculoLeido(libroActual, capitulo, v);
            const esInicio = esVersiculoInicio(libroActual, capitulo, v);
            const accionesVersiculo = construirAccionesVersiculoHtml(libroActual, capitulo, v, textoOriginal, favorito, leido, esInicio);
            const marcadorTradicion = construirMarcadorTradicionCompartidaHtml(gruposTradicionCompartida, v);
            let verseHtml = "";

            if (usaAcotacionesEspeciales && v < 1) {
                verseHtml = `
                    <div id="verse_${libroActual}_${capitulo}_${v}" class="verse-card bg-amber-50/50 dark:bg-gray-700/50 border-l-4 border-oro rounded-xl p-4 shadow-sm mb-6 cursor-pointer" onclick="abrirPanel('${libroActual}', ${capitulo}, ${v}, \`${escapeHtml(textoOriginal)}\`)">
                        <div class="flex items-start gap-3">
                            <span class="verse-card-numero font-sans font-bold text-oro bg-white dark:bg-gray-800 w-8 h-8 flex items-center justify-center rounded-full text-sm shadow-sm flex-shrink-0"><i class="fas fa-info"></i></span>
                            <p class="flex-1 text-gray-700 dark:text-gray-300 leading-relaxed text-base md:text-lg font-serif italic" data-versiculo-texto="${v}">${textoHTML}</p>
                        </div>
                    </div>
                `;
            } else if (usaAcotacionesEspeciales && v % 1 !== 0) {
                verseHtml = `
                    <div id="verse_${libroActual}_${capitulo}_${v}" class="verse-card-aclaracion-wrap my-6 text-center" role="note" aria-label="${escapeHtml(normalizarTextoParaLectura(textoOriginal))}">
                        <span class="verse-card-aclaracion text-xs uppercase tracking-widest text-oro font-sans font-bold bg-santos/40 dark:bg-gray-800 px-4 py-2 rounded-full shadow-sm border border-oro/20" data-versiculo-texto="${v}">${textoHTML}</span>
                    </div>
                `;
            } else {
                verseHtml = `
                    <div id="verse_${libroActual}_${capitulo}_${v}" class="verse-card ${marcadorTradicion.clasesCard} bg-white dark:bg-gray-800 border-l-4 border-gray-200 dark:border-gray-700 rounded-xl p-4 shadow-sm hover:shadow-md transition-all mb-4">
                        ${marcadorTradicion.html}
                        <div class="flex items-start gap-3">
                            <span class="verse-card-numero font-sans font-bold text-oro bg-amber-50 dark:bg-gray-700 w-8 h-8 flex items-center justify-center rounded-full text-sm shadow-inner flex-shrink-0">${v}</span>
                            <div class="flex-1 cursor-pointer" onclick="abrirPanel('${libroActual}', ${capitulo}, ${v}, \`${escapeHtml(textoOriginal)}\`)">
                                <p class="text-gray-700 dark:text-gray-300 leading-relaxed text-base md:text-lg texto-biblico" data-versiculo-texto="${v}">${textoHTML}</p>
                            </div>
                            ${accionesVersiculo}
                        </div>
                    </div>
                `;
            }
            versiculosHtml.push(verseHtml);
        });

        contenedor.insertAdjacentHTML('beforeend', versiculosHtml.join(''));
        contenedor.appendChild(barraCapitulo);

        const esApocalipsis22 = libroActual === 'Apocalipsis' && capitulo === 22;
        if (!esApocalipsis22) {
            const botonesNavFinal = document.createElement('div');
            botonesNavFinal.className = 'lectura-nav-final flex justify-center gap-3 mt-6';
            botonesNavFinal.innerHTML = `
                <button onclick="irAlCapituloSiguiente()" class="btn-nav-lectura px-4 py-2 bg-oro/10 hover:bg-oro/20 text-oro border border-oro/20 rounded-lg font-sans text-sm font-bold transition flex items-center gap-2">
                    Siguiente <i class="fas fa-chevron-right"></i>
                </button>
            `;
            contenedor.appendChild(botonesNavFinal);
        }
    } else {
        contenedor.innerHTML = `<div class="text-center py-16 bg-white/60 dark:bg-gray-800/60 rounded-2xl border border-dashed border-oro/40"><i class="fas fa-scroll text-4xl text-oro/40 mb-4"></i><p class="text-gray-500 dark:text-gray-400">Todavía no hay versículos cargados para ${libroActual} ${capitulo}.</p></div>`;
        contenedor.appendChild(barraCapitulo);
    }
    mostrarVista('vista-lectura');
    if (lecturaActualVisible && versiculoActualEnLectura) {
        const { libro, capitulo: capituloEnLectura, versiculo } = versiculoActualEnLectura;
        versiculoActualEnLectura = null;
        requestAnimationFrame(() => {
            resaltarVersiculo(libro, capituloEnLectura, versiculo);
        });
    }
    actualizarBotonesReproduccionListas();
    actualizarBotonesLeidoVistaLectura();

    const libroTradicion = libroActual;
    if (fuenteTradicionParaLibro(libroTradicion) && !comentariosDisponiblesParaLibro(libroTradicion)) {
        asegurarComentariosCargados({ silencioso: true, libro: libroTradicion })
            .then(disponible => {
                if (disponible) actualizarGruposTradicionLectura(libroTradicion, capitulo);
            })
            .catch(error => console.warn('Lumina no pudo actualizar los grupos de la Tradición:', error));
    }
}

function llevarLecturaAlInicio() {
    const contenedorScroll = document.getElementById('scroll-versiculos');
    if (!contenedorScroll) return;

    requestAnimationFrame(() => {
        contenedorScroll.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    });
}

async function irAlCapituloAnterior() {
    const todosLibros = obtenerTodosLosLibros();
    const indiceLibroActual = todosLibros.findIndex(l => l.nombre === libroActual);

    if (indiceLibroActual === -1) return;

    const cantidadCapitulos = capituloActual > 1 ? capituloActual - 1 : null;

    if (cantidadCapitulos) {
        // Ir al capítulo anterior del mismo libro
        await abrirLectura(cantidadCapitulos);
        llevarLecturaAlInicio();
    } else if (indiceLibroActual > 0) {
        // Ir al último capítulo del libro anterior
        const libroAnterior = todosLibros[indiceLibroActual - 1];
        libroActual = libroAnterior.nombre;
        const ultimoCapitulo = Array.isArray(libroAnterior.caps)
            ? libroAnterior.caps[libroAnterior.caps.length - 1]
            : libroAnterior.caps;
        await abrirLectura(ultimoCapitulo);
        llevarLecturaAlInicio();
    }
}

async function irAlCapituloSiguiente() {
    const todosLibros = obtenerTodosLosLibros();
    const indiceLibroActual = todosLibros.findIndex(l => l.nombre === libroActual);

    if (indiceLibroActual === -1) return;

    const libroActualInfo = todosLibros[indiceLibroActual];
    const cantCapitulos = Array.isArray(libroActualInfo.caps)
        ? libroActualInfo.caps[libroActualInfo.caps.length - 1]
        : libroActualInfo.caps;

    if (capituloActual < cantCapitulos) {
        // Ir al siguiente capítulo del mismo libro
        await abrirLectura(capituloActual + 1);
        llevarLecturaAlInicio();
    } else if (indiceLibroActual < todosLibros.length - 1) {
        // Ir al primer capítulo del siguiente libro
        const libroSiguiente = todosLibros[indiceLibroActual + 1];
        libroActual = libroSiguiente.nombre;
        await abrirLectura(1);
        llevarLecturaAlInicio();
    }
}

function mostrarVista(idVista) {
    cerrarPanel('panel-comentarios');
    cerrarPanel('panel-favoritos');
    cerrarPanel('panel-concordancia');
    cerrarPanel('panel-busqueda');
    document.querySelectorAll('.vista').forEach(v => {
        v.classList.add('hidden');
        v.classList.remove('z-30');
    });
    document.getElementById(idVista).classList.remove('hidden');
    document.getElementById(idVista).classList.add('z-30');
}

function irAlInicio() {
    mostrarVista('vista-libros');

    const selectorCapitulos = document.getElementById('selector-rapido-capitulos');
    const selectorLectura = document.getElementById('selector-rapido-lectura');

    if (selectorCapitulos) selectorCapitulos.value = "";
    if (selectorLectura) selectorLectura.value = "";

    const inputsBusqueda = [
        document.getElementById('busqueda-input'),
        document.getElementById('busqueda-input-movil'),
        document.getElementById('busqueda-panel-input')
    ];

    inputsBusqueda.forEach(input => {
        if (input) input.value = "";
    });
    filtroLibroBusquedaActual = FILTRO_BUSQUEDA_TODOS;
    sincronizarSelectorFiltroLibroBusqueda();

    mostrarBuscadorMovil(false);
    actualizarEstadoControlesBusqueda();
}

function abrirTutorialLumina() {
    const vistaActiva = document.querySelector('.vista:not(.hidden)');
    if (vistaActiva && vistaActiva.id !== 'vista-tutorial') {
        vistaRetornoTutorial = vistaActiva.id;
    }

    mostrarVista('vista-tutorial');
    cerrarPanelLumina();
    ocultarPanelBusquedaCompleto();
    actualizarOverlayPanelesDerecha();

    const vistaTutorial = document.getElementById('vista-tutorial');
    if (vistaTutorial) {
        requestAnimationFrame(() => vistaTutorial.scrollTo({ top: 0, left: 0, behavior: 'auto' }));
    }
}

function volverDesdeTutorial() {
    const destino = vistaRetornoTutorial && vistaRetornoTutorial !== 'vista-tutorial'
        ? vistaRetornoTutorial
        : 'vista-libros';

    if (destino === 'vista-libros') {
        irAlInicio();
        return;
    }

    const vistaDestino = document.getElementById(destino);
    if (vistaDestino) {
        mostrarVista(destino);
        return;
    }

    irAlInicio();
}

async function abrirCapituloTutorialLumina(libro = 'Evangelio según San Juan', capitulo = 1) {
    if (!await asegurarBibliaCargada({
        mostrar: false,
        mensaje: 'Cargando la Palabra para abrir el tutorial...'
    })) {
        return false;
    }

    cerrarPanelLumina();
    libroActual = libro;
    await abrirLectura(capitulo);
    llevarLecturaAlInicio();
    return true;
}

async function abrirTutorialLecturaBasica() {
    if (!await abrirCapituloTutorialLumina()) return;
    lanzarToast('Abrimos un capítulo de ejemplo. Tocá un versículo para ver Tradición, Referencias y notas.');
}

async function abrirTutorialComentariosLumina() {
    const libro = 'Evangelio según San Juan';
    const capitulo = 1;
    const versiculo = 1;

    if (!await abrirCapituloTutorialLumina(libro, capitulo)) return;

    requestAnimationFrame(() => {
        const texto = bibleContent[libro]?.[capitulo]?.[versiculo] || '';
        resaltarVersiculo(libro, capitulo, versiculo);
        abrirPanel(libro, capitulo, versiculo, texto);
        lanzarToast('Este panel reúne Tradición, Referencias y notas personales.');
    });
}

function abrirTutorialGuardadosLumina() {
    cerrarPanelLumina();
    abrirPanelGuardados();
    lanzarToast('Acá vuelven tus favoritos, notas, pasajes, colecciones y Lectio guardadas.');
}

async function abrirTutorialBusquedaLumina() {
    if (!await asegurarBibliaCargada({
        mostrar: false,
        mensaje: 'Cargando la Palabra para probar búsqueda...'
    })) {
        return;
    }

    cerrarPanelLumina();
    mostrarVista('vista-libros');
    filtroLibroBusquedaActual = FILTRO_BUSQUEDA_TODOS;
    sincronizarSelectorFiltroLibroBusqueda();
    sincronizarInputsBusqueda('misericordia');
    mostrarResultadosBusqueda('misericordia');
    lanzarToast('Probamos una búsqueda para ver versículos, comentarios y notas.');
}

async function abrirTutorialConcordanciasLumina() {
    if (!await abrirCapituloTutorialLumina()) return;

    const toggle = document.getElementById('toggle-concordancia');
    if (toggle) {
        toggle.checked = true;
    }

    concordanciaActiva = true;
    escribirPersistencia(CLAVE_CONCORDANCIA, 'true');
    refrescarConcordanciaVistaActual();
    lanzarToast('Concordancias activadas. Tocá una palabra resaltada para seguir el hilo.');
}

function abrirTutorialModosLumina() {
    abrirPanelLumina();
    mostrarSeccionPanelLumina('modos');
}

function abrirTutorialAjustesLumina() {
    abrirPanelLumina();
    mostrarSeccionPanelLumina('ajustes');
}

async function abrirPanel(libro, capitulo, versiculo, textoVersiculo, opciones = null) {
    const btnComparacion=document.getElementById('btn-comparacion-versiculo');
    if(btnComparacion){
        const disponible=['Evangelio según San Mateo','Evangelio según San Marcos','Evangelio según San Lucas','Evangelio según San Juan'].includes(libro)&&Number.isInteger(Number(versiculo))&&Number(versiculo)>0;
        btnComparacion.hidden=!disponible;btnComparacion.classList.toggle('hidden',!disponible);
        btnComparacion.onclick=disponible?()=>{if(typeof window.abrirComparacionLumina==='function')window.abrirComparacionLumina(libro,Number(capitulo),Number(versiculo));}:null;
    }
    const solicitud = ++solicitudPanelTradicionLumina;
    const terminoBusqueda = obtenerTerminoBusquedaLlegada(libro, capitulo, versiculo, opciones?.terminoBusqueda || '');

    const usaAcotacionesEspeciales = libroUsaAcotacionesEspeciales(libro);
    let tituloRef = "";
    if (usaAcotacionesEspeciales && versiculo < 1) tituloRef = `${libro} ${capitulo} (Introducción)`;
    else if (usaAcotacionesEspeciales && versiculo % 1 !== 0) tituloRef = `${libro} ${capitulo} (Acotación)`;
    else tituloRef = `${libro} ${capitulo}, ${versiculo}`;

    document.getElementById('titulo-panel-versiculo').innerHTML = tituloRef;

    document.getElementById('cita-panel-sticky').innerHTML = `
        <div class="cita-versiculo-panel panel-cita-fija p-4 bg-amber-50/40 dark:bg-gray-700 rounded-lg border-l-4 border-oro">
            <p class="cita-versiculo-texto text-sm font-serif italic text-gray-700 dark:text-gray-300">"${renderizarTextoBusquedaResaltadoHtml(textoVersiculo, terminoBusqueda, { preservarSaltos: true })}"</p>
        </div>
    `;

    if (!comentariosDisponiblesParaLibro(libro)) {
        document.getElementById('contenido-panel-tradicion').innerHTML = `
            <div class="text-xs font-sans text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-3">
                <i class="fas fa-feather-alt" aria-hidden="true"></i> Tradición de los Padres y Doctores
            </div>
            <div class="text-gray-600 dark:text-gray-400 italic font-sans text-center py-10">
                <i class="fas fa-spinner fa-spin mr-2" aria-hidden="true"></i> Cargando comentarios de la Tradición...
            </div>
        `;
        document.getElementById('contenido-panel-relacionadas').innerHTML = renderizarReferenciasRelacionadasHtml(libro, capitulo, versiculo, textoVersiculo);
        mostrarNotasPersonales(libro, capitulo, versiculo, terminoBusqueda);
        abrirPanelLateral('panel-comentarios');
        await asegurarComentariosCargados({ silencioso: true, libro });
        if (solicitud !== solicitudPanelTradicionLumina) return;
    }

    const comentarios = obtenerComentarios(libro, capitulo, versiculo);

    let tradicionHtml = `<div class="text-xs font-sans text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-3"><i class="fas fa-feather-alt"></i> Tradición de los Padres y Doctores</div>`;

    if (comentarios.length === 0) {
        tradicionHtml += `<div class="text-gray-600 dark:text-gray-400 italic font-sans text-center py-10">${comentariosDisponiblesParaLibro(libro) ? 'Aún no se han cargado comentarios de la Tradición para este pasaje.<br> Recemos para que un alma caritativa me los haga llegar.' : 'No se pudieron cargar los comentarios. Volvé a intentarlo con conexión.'}</div>`;
    } else {
        tradicionHtml += comentarios.map((c, idx) => {
            const esFav = esFavoritoComentario(libro, capitulo, versiculo, 'tradicion', idx);
            const accionFavorito = esFav ? 'Quitar de favoritos' : 'Agregar a favoritos';
            const identificadorFavorito = obtenerIdentificadorFavoritoComentario(libro, capitulo, versiculo, 'tradicion', idx);
            return `
            <div class="comentario-panel-item border-l-4 border-oro/30 pl-4 py-2 rounded-lg" data-panel-comentario-idx="${idx}">
                <div class="flex justify-between items-start">
                    <h3 class="font-bold text-xs text-oro"><button type="button" class="estudio-autor-enlace" title="Conocer al autor">${escapeHtml(c.autor)}</button></h3>
                    <div class="flex gap-2 items-center">
                        <button class="btn-audio-comentario text-gray-600 dark:text-gray-400 hover:text-oro transition p-1" 
                                data-autor="${escapeHtml(c.autor).replace(/"/g, '&quot;')}"
                                data-texto="${escapeHtml(c.texto).replace(/"/g, '&quot;')}"
                                title="Escuchar comentario">
                            <i class="fas fa-volume-up text-sm"></i>
                        </button>
                        <button id="star_com_${libro}_${capitulo}_${versiculo}_tradicion_${idx}" 
                                data-favorito-comentario="${identificadorFavorito}"
                                onclick="toggleFavoritoComentario('${libro}', ${capitulo}, ${versiculo}, 'tradicion', ${idx})" 
                                class="estrella-fav-comentario ${esFav ? 'activa' : ''} transition"
                                title="${accionFavorito}"
                                aria-label="${accionFavorito} comentario de ${escapeHtml(formatearReferenciaComentarioTradicion(libro, capitulo, versiculo))}"
                                aria-pressed="${esFav ? 'true' : 'false'}">
                            <i class="fas fa-star"></i>
                        </button>
                    </div>
                </div>
                ${c.obra ? `<div class="text-xs text-gray-600 dark:text-gray-400 mt-1">${escapeHtml(c.obra)}${c.tipo ? ` · ${escapeHtml(c.tipo)}` : ""}</div>` : ""}
                <p class="text-gray-700 dark:text-gray-300 text-sm mt-2">${renderizarTextoComentarioHtml(c.texto, terminoBusqueda)}</p>
            ${c.notaEditorial ? `<p class="text-xs text-gray-600 dark:text-gray-400 mt-2"><strong>Nota editorial:</strong> ${escapeHtml(c.notaEditorial)}</p>` : ""}

                <button class="btn-compartir-comentario mt-2 text-xs text-oro hover:underline flex items-center gap-1"
                        data-libro="${libro.replace(/"/g, '&quot;')}"
                        data-capitulo="${capitulo}"
                        data-versiculo="${versiculo}"
                        data-autor="${escapeHtml(c.autor).replace(/"/g, '&quot;')}"
                        data-texto="${escapeHtml(c.texto).replace(/"/g, '&quot;')}">
                    <i class="fas fa-share-alt"></i> Compartir
                </button>
            </div>
            `;
        }).join('');
    }
    document.getElementById('contenido-panel-tradicion').innerHTML = tradicionHtml;
    document.getElementById('contenido-panel-relacionadas').innerHTML = renderizarReferenciasRelacionadasHtml(libro, capitulo, versiculo, textoVersiculo);
    inicializarReferenciasRelacionadasPanel();

    // Event listener para botones de audio de comentarios
    document.querySelectorAll('.btn-audio-comentario').forEach(btn => {
        btn.onclick = function (e) {
            e.preventDefault();
            const autor = this.dataset.autor;
            const texto = this.dataset.texto;
            escucharComentario(autor, texto, this);
        };
    });
    document.querySelectorAll('.btn-compartir-comentario').forEach(btn => {
        btn.onclick = function (e) {
            e.preventDefault();
            compartirComentario(
                this.dataset.libro,
                parseInt(this.dataset.capitulo),
                parseInt(this.dataset.versiculo),
                this.dataset.autor,
                this.dataset.texto
            );
        };
    });

    mostrarNotasPersonales(libro, capitulo, versiculo, terminoBusqueda);
    const guardarBtn = document.getElementById('guardar-nota');
    const textarea = document.getElementById('nota-personal');
    const claveBorrador = 'nota:' + obtenerClaveNotaPersonal(libro,capitulo,versiculo);
    const pendiente = borradorLocalLumina(claveBorrador);
    textarea.value = typeof pendiente === 'string' ? pendiente : '';
    textarea.oninput = () => borradorLocalLumina(claveBorrador,textarea.value || null);
    guardarBtn.onclick = async () => {
        const nota = textarea.value.trim();
        if (!nota || guardarBtn.disabled) return;
        guardarBtn.disabled = true;
        const origen = textarea.oninput;
        try {
            if (await guardarNota(libro,capitulo,versiculo,nota) && origen === textarea.oninput && textarea.value.trim() === nota) {
                textarea.value = '';
                borradorLocalLumina(claveBorrador,null);
            }
        } finally { guardarBtn.disabled = false; }
    };

    const tabTrad = document.getElementById('tab-tradicion');
    const tabRel = document.getElementById('tab-relacionadas');
    const tabPers = document.getElementById('tab-personales');
    const divTrad = document.getElementById('contenido-panel-tradicion');
    const divRel = document.getElementById('contenido-panel-relacionadas');
    const divPers = document.getElementById('contenido-panel-personales');
    tabRel?.classList.remove('hidden');

    const desactivarTabs = () => {
        [tabTrad, tabRel, tabPers].forEach(tab => {
            tab?.classList.remove('border-b-2', 'border-oro', 'text-oro');
            tab?.classList.add('text-gray-500', 'dark:text-gray-400');
        });
        [divTrad, divRel, divPers].forEach(div => div?.classList.add('hidden'));
    };

    const activarTradicion = () => {
        desactivarTabs();
        tabTrad.classList.add('border-b-2', 'border-oro', 'text-oro');
        tabTrad.classList.remove('text-gray-500', 'dark:text-gray-400');
        divTrad.classList.remove('hidden');
        requestAnimationFrame(() => aplicarLlegadaBusquedaPanel(libro, capitulo, versiculo, 'tradicion'));
    };
    const activarRelacionadas = () => {
        desactivarTabs();
        tabRel?.classList.add('border-b-2', 'border-oro', 'text-oro');
        tabRel?.classList.remove('text-gray-500', 'dark:text-gray-400');
        divRel?.classList.remove('hidden');
    };
    const activarPersonales = () => {
        desactivarTabs();
        tabPers.classList.add('border-b-2', 'border-oro', 'text-oro');
        tabPers.classList.remove('text-gray-500', 'dark:text-gray-400');
        divPers.classList.remove('hidden');
        requestAnimationFrame(() => aplicarLlegadaBusquedaPanel(libro, capitulo, versiculo, 'personal'));
    };

    tabTrad.onclick = activarTradicion;
    if (tabRel) tabRel.onclick = activarRelacionadas;
    tabPers.onclick = activarPersonales;

    activarTradicion();

    if (opciones?.tipoLlegada === 'personal') {
        activarPersonales();
        if (opciones?.editarNota) {
            requestAnimationFrame(() => iniciarEdicionNota(libro, capitulo, versiculo, opciones.idxLlegada));
        } else {
            requestAnimationFrame(() => resaltarAnotacionPanel('personal', opciones.idxLlegada));
        }
    } else if (opciones?.tipoLlegada === 'tradicion') {
        requestAnimationFrame(() => resaltarAnotacionPanel('tradicion', opciones.idxLlegada));
    }

    abrirPanelLateral('panel-comentarios');
}

function cerrarPanel(id) {
    if (id === 'panel-comentarios') solicitudPanelTradicionLumina += 1;
    const panel = document.getElementById(id);
    if (!panel) return;

    panel.style.transform = '';
    panel.classList.remove('panel-lateral-arrastrando');

    // El panel de búsqueda tiene un modo "asomado" donde queda un tirador visible
    if (id === 'panel-busqueda') {
        if (tieneResultadosBusquedaActivos() && panel.dataset.abiertoAlMenosUnaVez === 'true') {
            panel.classList.remove('translate-x-full');
            panel.classList.add('panel-busqueda-asomado');

            const tirador = panel.querySelector('.panel-busqueda-tirador');
            if (tirador) tirador.hidden = false;
        } else {
            ocultarPanelBusquedaCompleto();
        }
    } else {
        panel.classList.add('translate-x-full');
    }

    if (esPanelLateralDerecha(id)) {
        actualizarOverlayPanelesDerecha();
    }
}

function abrirPanelLumina() {
    const panel = document.getElementById('panel-lumina');
    const overlay = document.getElementById('overlay-panel-lumina');
    if (!panel || !overlay) return;
    cerrarPanelActivoLateral();
    mostrarBuscadorMovil(false);
    resetPanelLumina();
    overlay.classList.remove('hidden');
    panel.classList.remove('-translate-x-full');
}

function cerrarPanelLumina() {
    const panel = document.getElementById('panel-lumina');
    const overlay = document.getElementById('overlay-panel-lumina');
    if (!panel || !overlay) return;
    panel.classList.add('-translate-x-full');
    overlay.classList.add('hidden');
}

function togglePanelLumina() {
    const panel = document.getElementById('panel-lumina');
    if (!panel) return;
    const abierto = !panel.classList.contains('-translate-x-full');
    if (abierto) cerrarPanelLumina();
    else abrirPanelLumina();
}

function mostrarSeccionPanelLumina(seccion) {
    const contenidos = document.querySelectorAll('[data-lumina-contenido]');
    const enlaces = document.querySelectorAll('[data-lumina-seccion]');
    const placeholder = document.querySelector('[data-lumina-placeholder]');
    const validaciones = document.querySelector('.panel-lumina-validaciones');

    contenidos.forEach(bloque => {
        bloque.classList.toggle('hidden', bloque.id !== `lumina-seccion-${seccion}`);
    });

    enlaces.forEach(enlace => {
        const activo = enlace.dataset.luminaSeccion === seccion;
        enlace.classList.toggle('activa', activo);
    });

    if (placeholder) {
        placeholder.classList.add('hidden');
    }

    if (validaciones) {
        validaciones.classList.add('hidden');
    }

    if (seccion === 'modos' || seccion === 'ajustes') {
        actualizarControlesVersiculoInicio();
    }
}

function resetPanelLumina() {
    const contenidos = document.querySelectorAll('[data-lumina-contenido]');
    const enlaces = document.querySelectorAll('[data-lumina-seccion]');
    const placeholder = document.querySelector('[data-lumina-placeholder]');
    const validaciones = document.querySelector('.panel-lumina-validaciones');

    contenidos.forEach(bloque => bloque.classList.add('hidden'));
    enlaces.forEach(enlace => enlace.classList.remove('activa'));
    if (placeholder) {
        placeholder.classList.remove('hidden');
    }
    if (validaciones) {
        validaciones.classList.remove('hidden');
    }
}

function actualizarUIBotonModoDesierto() {
    const boton = document.getElementById('btn-modo-desierto');
    const titulo = document.getElementById('modo-desierto-titulo');
    const descripcion = document.getElementById('modo-desierto-descripcion');
    const plumaFlotante = document.getElementById('btn-menu-lumina-flotante');

    if (boton) {
        boton.classList.toggle('activa', modoDesiertoActivo);
        boton.setAttribute('aria-pressed', modoDesiertoActivo ? 'true' : 'false');
        boton.setAttribute('title', modoDesiertoActivo ? 'Salir del desierto' : 'Entrar al desierto');
    }

    if (titulo) {
        titulo.textContent = modoDesiertoActivo ? 'Salir del desierto' : 'Entrar al desierto';
    }

    if (descripcion) {
        descripcion.textContent = modoDesiertoActivo
            ? 'Volvé a la versión completa de Lumina con header y footer visibles cuando desees salir del foco de lectura.'
            : 'Ocultá el header y el footer para sumergirte por completo en el texto. La pluma queda visible para volver a verlos cuando desees.';
    }

    if (plumaFlotante) {
        const etiqueta = modoDesiertoActivo
            ? 'Abrir menú Lumina y salir del modo desierto'
            : 'Abrir menú Lumina';
        plumaFlotante.setAttribute('aria-label', etiqueta);
        plumaFlotante.setAttribute('title', etiqueta);
    }
}

function sincronizarClaseTextoCorrido() {
    document.body.classList.toggle('modo-desierto-texto-corrido', modoDesiertoActivo && textoCorridoActivo);
}

function actualizarUIBotonTextoCorrido() {
    const boton = document.getElementById('btn-texto-corrido');
    const titulo = document.getElementById('texto-corrido-titulo');
    const descripcion = document.getElementById('texto-corrido-descripcion');
    const disponible = modoDesiertoActivo;

    if (boton) {
        boton.disabled = !disponible;
        boton.classList.toggle('activa', disponible && textoCorridoActivo);
        boton.setAttribute('aria-pressed', disponible && textoCorridoActivo ? 'true' : 'false');
        boton.setAttribute('aria-disabled', disponible ? 'false' : 'true');
        boton.setAttribute(
            'title',
            !disponible
                ? 'Texto corrido disponible dentro del modo desierto'
                : (textoCorridoActivo ? 'Mostrar referencias y botones' : 'Activar texto corrido')
        );
    }

    if (titulo) {
        titulo.textContent = !disponible
            ? 'Texto corrido'
            : (textoCorridoActivo ? 'Mostrar referencias y botones' : 'Activar texto corrido');
    }

    if (descripcion) {
        descripcion.textContent = !disponible
            ? 'Entrá al desierto para poder ocultar numeración y herramientas para una lectura puramente narrativa.'
            : (
                textoCorridoActivo
                    ? 'Volvé a ver numeritos, favoritos, audio, compartir y marcas de lectura en cada versículo.'
                    : 'Ocultá numeritos, acciones y bloques de apoyo dentro de la lectura para dejar la Palabra más despejada.'
            );
    }
}

function aplicarModoDesierto(activo, opciones = {}) {
    const {
        guardar = true,
        mostrarToast = false,
        cerrarMenu = false
    } = opciones;

    modoDesiertoActivo = !!activo;
    document.body.classList.toggle('modo-desierto-activo', modoDesiertoActivo);

    if (modoDesiertoActivo) {
        mostrarBuscadorMovil(false);
    }

    if (guardar) {
        escribirPersistencia(CLAVE_MODO_DESIERTO, modoDesiertoActivo ? 'true' : 'false');
    }

    sincronizarClaseTextoCorrido();
    actualizarUIBotonModoDesierto();
    actualizarUIBotonTextoCorrido();

    if (cerrarMenu) {
        cerrarPanelLumina();
    }

    if (mostrarToast) {
        lanzarToast(modoDesiertoActivo ? 'Modo desierto activado' : 'Modo desierto desactivado');
    }
}

function aplicarTextoCorrido(activo, opciones = {}) {
    const {
        guardar = true,
        mostrarToast = false,
        cerrarMenu = false
    } = opciones;

    textoCorridoActivo = !!activo;

    if (guardar) {
        escribirPersistencia(CLAVE_TEXTO_CORRIDO, textoCorridoActivo ? 'true' : 'false');
    }

    sincronizarClaseTextoCorrido();
    actualizarUIBotonTextoCorrido();

    if (cerrarMenu) {
        cerrarPanelLumina();
    }

    if (mostrarToast) {
        lanzarToast(textoCorridoActivo ? 'Texto corrido activado' : 'Referencias y botones restaurados');
    }
}

function toggleModoDesierto() {
    aplicarModoDesierto(!modoDesiertoActivo, {
        guardar: true,
        mostrarToast: true,
        cerrarMenu: !modoDesiertoActivo
    });
}

function toggleTextoCorrido() {
    if (!modoDesiertoActivo) {
        lanzarToast('Entrá al desierto para usar texto corrido');
        return;
    }

    aplicarTextoCorrido(!textoCorridoActivo, {
        guardar: true,
        mostrarToast: true,
        cerrarMenu: !textoCorridoActivo
    });
}

function abrirModalBienvenida() {
    const modal = document.getElementById('modal-bienvenida');
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    escribirPersistencia(CLAVE_BIENVENIDA, 'true');
}

function cerrarModalBienvenida(mostrarPendiente = true) {
    const modal = document.getElementById('modal-bienvenida');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');

    if (mostrarPendiente && versiculoInicioPendienteTrasBienvenida) {
        requestAnimationFrame(() => abrirModalVersiculoInicio());
    }
}

function abrirTutorialDesdeBienvenida() {
    versiculoInicioPendienteTrasBienvenida = false;
    cerrarModalBienvenida(false);
    abrirTutorialLumina();
}

function verificarBienvenida() {
    if (leerPersistencia(CLAVE_BIENVENIDA) === 'true') return;

    const controlador = new AbortController();
    const abrir = () => {
        controlador.abort();
        setTimeout(() => abrirModalBienvenida(), 0);
    };

    window.addEventListener('click', abrir, {
        once: true,
        passive: true,
        signal: controlador.signal
    });

    window.addEventListener('keydown', event => {
        if (['Alt', 'Control', 'Escape', 'Meta', 'Shift', 'Tab'].includes(event.key)) return;
        abrir();
    }, {
        passive: true,
        signal: controlador.signal
    });
}

function registrarFirebaseLumina(firebase = window.LuminaFirebase) {
    if (!firebase) return Promise.resolve(null);

    firebaseLumina = firebase;

    if (firebaseLuminaInicializado) {
        if (persistenciaLuminaInicializada) inicializarAuthNubeLumina(firebase);
        actualizarUINubeLumina();
        return Promise.resolve(firebase);
    }

    firebaseLuminaInicializado = true;

    return Promise.all([
        Promise.resolve(firebase.persistenceReady),
        Promise.resolve(firebase.authReady)
    ])
        .then(() => {
            const estado = typeof firebase.getEstado === 'function' ? firebase.getEstado() : {};
            const detalleOffline = estado.firestoreSdk === 'lite'
                ? 'Firestore Lite; persistencia local propia de Lumina'
                : (estado.offlinePersistence === 'enabled'
                    ? 'persistencia offline activa'
                    : 'persistencia offline no disponible');

            console.log(`Firebase conectado para Lumina (${detalleOffline}).`);
            if (persistenciaLuminaInicializada) inicializarAuthNubeLumina(firebase);
            if (!usuarioFirebaseLumina && !unsubscribeAuthLumina) actualizarEstadoNubeLumina(ESTADO_NUBE_LUMINA.sinSesion);
            return firebase;
        })
        .catch(error => {
            console.warn('Firebase se cargó, pero no terminó de inicializarse correctamente:', error);
            actualizarEstadoNubeLumina(ESTADO_NUBE_LUMINA.error);
            return firebase;
        });
}

function cargarFirebaseLumina() {
    if (firebaseLumina || window.LuminaFirebase) {
        return registrarFirebaseLumina(firebaseLumina || window.LuminaFirebase);
    }

    if (!promesaCargaFirebaseLumina) {
        actualizarEstadoNubeLumina(ESTADO_NUBE_LUMINA.conectando);
        promesaCargaFirebaseLumina = import('./firebase-config.js?v=3')
            .then(() => registrarFirebaseLumina(window.LuminaFirebase))
            .catch(error => {
                console.warn('Firebase no pudo cargarse bajo demanda:', error);
                actualizarEstadoNubeLumina(ESTADO_NUBE_LUMINA.error);
                return null;
            })
            .finally(() => {
                promesaCargaFirebaseLumina = null;
            });
    }

    return promesaCargaFirebaseLumina;
}

function leerPreferenciaRestaurarNubeLumina() {
    try { return localStorage.getItem(CLAVE_RESTAURAR_SESION_NUBE); } catch (_) { return null; }
}

function guardarPreferenciaRestaurarNubeLumina(user) {
    try { localStorage.setItem(CLAVE_RESTAURAR_SESION_NUBE, user ? 'true' : 'false'); } catch (_) {}
}

function inicializarFirebaseLumina({ diferido = false } = {}) {
    if (!navigator.onLine && !window.LuminaFirebase) {
        actualizarEstadoNubeLumina(leerPreferenciaRestaurarNubeLumina() === 'true'
            ? ESTADO_NUBE_LUMINA.pendiente : ESTADO_NUBE_LUMINA.sinSesion);
        return Promise.resolve(null);
    }
    if (diferido && !window.LuminaFirebase && leerPreferenciaRestaurarNubeLumina() === 'false') {
        actualizarEstadoNubeLumina(ESTADO_NUBE_LUMINA.sinSesion);
        return Promise.resolve(null);
    }
    return cargarFirebaseLumina();
}

function puedeSincronizarPerfilLumina(uid = usuarioFirebaseLumina?.uid) {
    return Boolean(uid && perfilLuminaVerificado && propietarioPerfilLumina === uid
        && usuarioFirebaseLumina?.uid === uid
        && firebaseLumina?.auth?.currentUser?.uid === uid && !cambiandoPerfilLumina);
}

function invalidarSesionPerfilLumina() {
    revisionSesionNubeLumina++;
    perfilLuminaVerificado = false;
    usuarioFirebaseLumina = null;
    clearTimeout(temporizadorSincronizacionNubeLumina);
    cambiosPendientesNubeLumina.clear();
    sincronizacionSolicitadaNubeLumina = false;
    reintentoNubeLumina = 0;
}

function gestionarSesionPerfilLumina(user) {
    const uid = user?.uid;
    if (!uid) {
        invalidarSesionPerfilLumina();
        uidPerfilNubeEnCurso = null;
        promesaPerfilNubeLumina = null;
        cambiandoPerfilLumina = false;
        guardarPreferenciaRestaurarNubeLumina(null);
        actualizarEstadoNubeLumina(ESTADO_NUBE_LUMINA.sinSesion);
        return Promise.resolve(null);
    }
    if (puedeSincronizarPerfilLumina(uid)) return Promise.resolve(usuarioFirebaseLumina);
    if (promesaPerfilNubeLumina && uidPerfilNubeEnCurso === uid) return promesaPerfilNubeLumina;

    invalidarSesionPerfilLumina();
    const revision = revisionSesionNubeLumina;
    const vigente = () => revisionSesionNubeLumina === revision && firebaseLumina?.auth?.currentUser?.uid === uid;
    uidPerfilNubeEnCurso = uid;
    cambiandoPerfilLumina = true;
    actualizarEstadoNubeLumina(ESTADO_NUBE_LUMINA.conectando);

    const tarea = Promise.resolve().then(async () => {
        const db = await abrirBasePersistenciaLumina();
        if (!vigente()) return null;
        let dueño = await propietarioEnBaseLumina(db);
        if (!vigente()) return null;
        const nombre = user.email || user.displayName || 'esta cuenta de Google';
        if (!dueño && perfilLocalLumina === 'cuenta:' + uid) {
            dueño = await propietarioEnBaseLumina(db,uid);
        } else if (!dueño && perfilLocalLumina === 'legado') {
            const vincular = await confirmarLumina('Vincular datos locales a Google',
                '¿Confirmás que las notas, favoritos, colecciones y demás datos guardados actualmente en este dispositivo te pertenecen y querés sincronizarlos con ' + nombre + '?\n\nSi no te pertenecen, no los vincules: podés abrir un perfil independiente sin transferirlos.',
                {textoConfirmar:'Vincular mis datos',textoCancelar:'No vincular'});
            if (!vigente()) return null;
            if (vincular) dueño = await propietarioEnBaseLumina(db,uid);
        }
        if (!vigente()) return null;
        propietarioPerfilLumina = dueño;
        if (dueño === uid && (perfilLocalLumina === 'legado' || perfilLocalLumina === 'cuenta:' + uid)) {
            usuarioFirebaseLumina = user;
            perfilLuminaVerificado = true;
            cambiandoPerfilLumina = false;
            guardarPreferenciaRestaurarNubeLumina(user);
            actualizarUINubeLumina();
            void sincronizarLuminaConNube();
            return user;
        }

        const aceptar = await confirmarLumina('Abrir un perfil independiente',
            'La cuenta ' + nombre + ' no está vinculada a los datos locales de este perfil. Si continuás, Lumina abrirá su propio espacio y conservará los datos anteriores por separado, sin subirlos a esta cuenta.\n\nPodrás recuperar el perfil anterior al volver a entrar con su cuenta.',
            {textoConfirmar:'Abrir otro perfil',textoCancelar:'Cancelar'});
        if (!vigente()) return null;
        if (!aceptar) {
            await firebaseLumina.signOutGoogle();
            return null;
        }
        const destino = await destinoPerfilCuentaLumina(uid);
        if (!vigente()) return null;
        // Conservar incluso las últimas ediciones offline antes de recargar.
        while (operacionesPerfilLumina.size) {
            await Promise.allSettled([...operacionesPerfilLumina]);
            if (!vigente()) return null;
        }
        // Si falló la persistencia no prometer que el cambio de perfil es seguro.
        if (persistenciaLuminaUsaFallbackLocal) throw new Error('El almacenamiento local no está disponible para cambiar de perfil');
        localStorage.setItem(CLAVE_PERFIL_ACTIVO_LUMINA,destino);
        if (localStorage.getItem(CLAVE_PERFIL_ACTIVO_LUMINA) !== destino) throw new Error('No se pudo seleccionar el perfil');
        guardarPreferenciaRestaurarNubeLumina(user);
        window.location.reload();
        return null;
    }).catch(async error => {
        if (!vigente()) return null;
        console.error('Lumina no pudo verificar el perfil local:',error);
        try { await firebaseLumina.signOutGoogle(); } catch (_) {}
        actualizarEstadoNubeLumina('La sincronización se bloqueó para proteger los datos locales. Revisá el almacenamiento del dispositivo.');
        lanzarToast('No se vincularon ni transfirieron tus datos.');
        return null;
    }).finally(() => {
        if (promesaPerfilNubeLumina === tarea) {
            promesaPerfilNubeLumina = null;
            uidPerfilNubeEnCurso = null;
            cambiandoPerfilLumina = false;
            actualizarUINubeLumina();
        }
    });
    promesaPerfilNubeLumina = tarea;
    return tarea;
}

function inicializarAuthNubeLumina(firebase) {
    if (!firebase || unsubscribeAuthLumina || typeof firebase.observeAuth !== 'function') return;
    unsubscribeAuthLumina = firebase.observeAuth(user => { void gestionarSesionPerfilLumina(user); });
}

function reanudarNubeLumina() {
    if (!navigator.onLine || !persistenciaLuminaInicializada) return;
    if (usuarioFirebaseLumina) void sincronizarLuminaConNube();
    else if (leerPreferenciaRestaurarNubeLumina() !== 'false') void inicializarFirebaseLumina({ diferido: true });
}

function abrirAjustesNubeLumina() {
    abrirPanelLumina();
    mostrarSeccionPanelLumina('ajustes');
    cargarFirebaseLumina();
}

function obtenerNombreUsuarioNubeLumina(user = usuarioFirebaseLumina) {
    if (!user) return '';
    return user.displayName || user.email || 'Cuenta Google';
}

function actualizarEstadoNubeLumina(mensaje) {
    ultimoEstadoNubeLumina = mensaje || ultimoEstadoNubeLumina || ESTADO_NUBE_LUMINA.sinSesion;
    actualizarUINubeLumina();
}

function actualizarUINubeLumina() {
    const status = document.getElementById('lumina-cloud-status');
    const userBox = document.getElementById('lumina-cloud-user');
    const btnLogin = document.getElementById('btn-login-google-lumina');
    const btnSync = document.getElementById('btn-sync-cloud-lumina');
    const btnLogout = document.getElementById('btn-logout-google-lumina');
    const btnHeader = document.getElementById('btn-nube-lumina');
    const btnPerfilAnterior = document.getElementById('btn-perfil-local-anterior-lumina');
    if (btnPerfilAnterior) btnPerfilAnterior.classList.toggle('hidden', !hayPerfilLegadoSinVincularLumina);
    const conectado = puedeSincronizarPerfilLumina();
    const perfil = document.getElementById('lumina-cloud-perfil');
    if (perfil) perfil.textContent = conectado ? 'Este perfil se sincroniza exclusivamente con esta cuenta.' : (propietarioPerfilLumina || perfilLocalLumina !== 'legado' ? 'Los datos de este perfil siguen en el dispositivo. Entrá con su cuenta para sincronizarlos.' : 'Los datos locales no se vincularán a ninguna cuenta sin tu confirmación.');
    const iniciandoSesion = !conectado && ultimoEstadoNubeLumina === ESTADO_NUBE_LUMINA.conectando;

    if (status) status.textContent = ultimoEstadoNubeLumina || (conectado ? ESTADO_NUBE_LUMINA.sincronizado : ESTADO_NUBE_LUMINA.sinSesion);

    if (userBox) {
        userBox.classList.toggle('hidden', !conectado);
        if (conectado) {
            const nombre = obtenerNombreUsuarioNubeLumina();
            const email = usuarioFirebaseLumina.email || '';
            const emailHtml = email && email !== nombre
                ? `<span class="panel-lumina-cloud-user-email">${escapeHtml(email)}</span>`
                : '';
            userBox.innerHTML = `<span class="panel-lumina-cloud-user-name">${escapeHtml(nombre)}</span>${emailHtml}`;
        } else {
            userBox.innerHTML = '';
        }
    }

    if (btnLogin) {
        btnLogin.classList.toggle('hidden', conectado);
        btnLogin.disabled = iniciandoSesion;
    }

    if (btnSync) {
        btnSync.classList.toggle('hidden', !conectado);
        btnSync.disabled = sincronizacionNubeLuminaEnCurso;
    }

    if (btnLogout) {
        btnLogout.classList.toggle('hidden', !conectado);
        btnLogout.disabled = false;
    }

    if (btnHeader) {
        btnHeader.classList.toggle('text-oro', conectado);
        btnHeader.setAttribute('title', conectado ? `Nube conectada: ${obtenerNombreUsuarioNubeLumina()}` : 'Cuenta y nube');
        btnHeader.setAttribute('aria-label', conectado ? 'Abrir cuenta y nube conectada' : 'Abrir cuenta y nube');
    }
}

function obtenerMensajeErrorAuthLumina(error) {
    const codigo = error?.code || 'auth/error-desconocido';
    const dominio = window.location.hostname;

    switch (codigo) {
        case 'auth/unauthorized-domain':
            return `Firebase no autorizó este dominio (${dominio}). Agregá "${dominio}" en Authentication > Settings > Authorized domains.`;
        case 'auth/operation-not-allowed':
            return 'Google todavía no está habilitado como proveedor de acceso en Firebase Authentication.';
        case 'auth/popup-blocked':
            return 'El navegador bloqueó la ventana de Google. Permití popups para Lumina o probá desde el botón otra vez.';
        case 'auth/popup-closed-by-user':
            return 'Se cerró la ventana de Google antes de completar el acceso.';
        case 'auth/cancelled-popup-request':
            return 'Se inició más de un acceso a Google a la vez. Esperá unos segundos y tocá Entrar con Google una sola vez.';
        case 'auth/missing-initial-state':
            return 'El navegador perdió el estado inicial del acceso con Google. Actualizá Lumina y volvé a intentar desde el navegador, no desde una vista interna de otra app.';
        case 'auth/web-storage-unsupported':
            return 'El navegador no permite guardar la sesión de Google. Activá almacenamiento/cookies para Lumina o probá con otro navegador.';
        case 'auth/unauthorized-continue-uri':
        case 'auth/invalid-continue-uri':
            return `Firebase rechazó la URL de retorno (${window.location.origin}). Revisá los dominios autorizados y las URIs de OAuth.`;
        case 'auth/network-request-failed':
            return 'No hubo conexión suficiente para completar el acceso con Google.';
        case 'auth/invalid-api-key':
            return 'Firebase rechazó la API key configurada.';
        default:
            return `No se pudo iniciar sesión con Google (${codigo}).`;
    }
}

function manejarErrorAuthLumina(error) {
    const mensaje = obtenerMensajeErrorAuthLumina(error);
    console.error('Error de autenticación Firebase:', error);
    actualizarEstadoNubeLumina(mensaje);
    lanzarToast(mensaje);
}

function obtenerProyectoFirebaseNubeLumina() {
    return firebaseLumina?.config?.projectId || firebaseLumina?.app?.options?.projectId || 'el proyecto Firebase configurado';
}

function obtenerRutaFirestoreNubeLumina(uid = usuarioFirebaseLumina?.uid) {
    return uid
        ? `users/${uid}/lumina_estado/{clave}`
        : RUTA_FIRESTORE_NUBE_LUMINA;
}

function obtenerDestinoFirestoreNubeLumina() {
    return `${obtenerRutaFirestoreNubeLumina()} en ${obtenerProyectoFirebaseNubeLumina()}`;
}

function obtenerMensajeErrorNubeLumina(error) {
    const codigo = error?.code || '';
    const destino = obtenerDestinoFirestoreNubeLumina();

    switch (codigo) {
        case 'lumina/sync-timeout':
            return `Cloud Firestore tardó demasiado en responder (${Math.round((error?.luminaTimeoutMs || TIMEOUT_OPERACION_NUBE_LUMINA) / 1000)}s). Revisá que Firestore esté creado, publicado y accesible para ${destino}.`;
        case 'permission-denied':
            return `Google inició sesión, pero Cloud Firestore no permitió leer o guardar datos en ${destino}. Revisá las reglas de Firestore, no las de Realtime Database.`;
        case 'failed-precondition':
            if (/longer than\s+\d+\s+bytes|too large|larger than|exceeds/i.test(String(error?.message || ''))) {
                return 'Cloud Firestore rechazó un dato porque superaba el límite por documento. Actualizá Lumina y volvé a sincronizar: esta versión divide los datos grandes en fragmentos.';
            }
            return `Cloud Firestore rechazó la operación en ${destino}. Detalle técnico: ${error?.message || 'failed-precondition'}.`;
        case 'lumina/cloud-conflict':
            return 'Otro dispositivo hizo cambios. Lumina volverá a leerlos y sincronizar automáticamente.';
        case 'lumina/cloud-transaction-too-large':
            return 'Los cambios superan el tamaño seguro de una sincronización. Siguen guardados en este dispositivo; exportá un respaldo antes de continuar.';
        case 'lumina/cloud-chunk-missing':
            return 'Lumina encontró datos de nube incompletos. Esperá unos segundos y volvé a sincronizar.';
        case 'not-found':
            return 'No se encontró la base de Cloud Firestore del proyecto. Creala desde Firebase > Firestore Database.';
        case 'unavailable':
            return 'Google inició sesión, pero Firestore no está disponible ahora. Lumina reintentará cuando haya conexión.';
        case 'resource-exhausted':
            return 'Google inició sesión, pero Firebase rechazó la sincronización por límite de uso.';
        case 'unauthenticated':
            return 'Firebase perdió la sesión antes de sincronizar. Cerrá y volvé a entrar con Google.';
        default:
            return navigator.onLine
                ? ESTADO_NUBE_LUMINA.error
                : ESTADO_NUBE_LUMINA.pendiente;
    }
}

function esperarOperacionNubeLumina(operacion, mensaje = 'La operación de nube tardó demasiado', timeoutMs = TIMEOUT_OPERACION_NUBE_LUMINA) {
    let timeoutId = null;

    const timeout = new Promise((_, reject) => {
        timeoutId = setTimeout(() => {
            const error = new Error(mensaje);
            error.code = 'lumina/sync-timeout';
            error.luminaOperacion = mensaje;
            error.luminaTimeoutMs = timeoutMs;
            reject(error);
        }, timeoutMs);
    });

    return Promise.race([
        Promise.resolve(operacion).finally(() => clearTimeout(timeoutId)),
        timeout
    ]);
}

async function iniciarSesionGoogleLumina() {
    const firebase = firebaseLumina || await cargarFirebaseLumina();
    if (!firebase?.signInWithGoogle) {
        lanzarToast('Firebase todavía no está listo');
        return;
    }

    actualizarEstadoNubeLumina(ESTADO_NUBE_LUMINA.conectando);

    try {
        const credencial = await firebase.signInWithGoogle();
        await gestionarSesionPerfilLumina(credencial?.user || firebase.auth?.currentUser);
    } catch (error) {
        manejarErrorAuthLumina(error);
    }
}

window.addEventListener('lumina:firebase-auth-error', event => {
    if (event.detail) {
        manejarErrorAuthLumina(event.detail);
    }
});

async function cerrarSesionGoogleLumina() {
    if (!firebaseLumina?.signOutGoogle) return;

    try {
        invalidarSesionPerfilLumina();
        actualizarUINubeLumina();
        await firebaseLumina.signOutGoogle();
        guardarPreferenciaRestaurarNubeLumina(null);
        lanzarToast('Sesión de Google cerrada');
    } catch (error) {
        console.error('No se pudo cerrar sesión:', error);
        actualizarEstadoNubeLumina(ESTADO_NUBE_LUMINA.error);
        lanzarToast('No se pudo cerrar la sesión');
    }
}

function esperarFirebaseLuminaDisponible(timeoutMs = 8000) {
    if (firebaseLumina?.cargarCompartidoLumina || window.LuminaFirebase?.cargarCompartidoLumina) {
        return Promise.resolve(firebaseLumina || window.LuminaFirebase);
    }

    cargarFirebaseLumina();

    return new Promise(resolve => {
        let resuelto = false;
        const finalizar = firebase => {
            if (resuelto) return;
            resuelto = true;
            window.removeEventListener('lumina:firebase-ready', onReady);
            clearTimeout(timeoutId);
            resolve(firebase || firebaseLumina || window.LuminaFirebase || null);
        };
        const onReady = event => finalizar(event.detail);
        const timeoutId = setTimeout(() => finalizar(null), timeoutMs);

        window.addEventListener('lumina:firebase-ready', onReady, { once: true });
    });
}

async function asegurarSesionNubeParaCompartirLumina() {
    if (puedeSincronizarPerfilLumina()) return usuarioFirebaseLumina;

    const firebase = await esperarFirebaseLuminaDisponible();
    if (!firebase?.signInWithGoogle) {
        lanzarToast('Firebase todavía no está listo para crear enlaces');
        return null;
    }

    if (!firebaseLumina) {
        firebaseLumina = firebase;
    }

    actualizarEstadoNubeLumina(ESTADO_NUBE_LUMINA.conectando);

    try {
        if (promesaPerfilNubeLumina) return await promesaPerfilNubeLumina;
        const credencial = firebase.auth?.currentUser ? {user:firebase.auth.currentUser} : await firebase.signInWithGoogle();
        return await gestionarSesionPerfilLumina(credencial?.user);
    } catch (error) {
        manejarErrorAuthLumina(error);
        return null;
    }
}

function obtenerMensajeErrorCompartidoLumina(error) {
    const codigo = error?.code || '';

    switch (codigo) {
        case 'permission-denied':
            return 'Firestore no permitió crear o leer este enlace compartido. Revisá las reglas de lumina_compartidos; si era un enlace antiguo, puede haber vencido.';
        case 'not-found':
            return 'No encontramos ese enlace compartido.';
        case 'unauthenticated':
            return 'Entrá con Google para crear enlaces compartidos.';
        case 'lumina/share-expired':
            return 'Este enlace compartido ya venció.';
        case 'lumina/share-invalid':
            return 'El enlace compartido no tiene un formato válido.';
        case 'lumina/share-chunk-missing':
            return 'El enlace compartido todavía se está guardando. Probá abrirlo otra vez en unos segundos.';
        default:
            return error?.message || 'No se pudo completar el enlace compartido.';
    }
}

function obtenerEntradasPersistenciaParaNube() {
    return [...new Set([...persistenciaLuminaCache.keys(), ...persistenciaLuminaMeta.keys()])]
        .filter(esClaveLuminaSincronizable)
        .map(obtenerEntradaLocalNubeLumina);
}

function normalizarEntradaNubeLumina(entrada) {
    if (!entrada || !esClaveLuminaSincronizable(entrada.key)) return null;

    return {
        key: entrada.key,
        value: entrada.deleted ? null : normalizarValorPersistencia(entrada.value ?? ''),
        deleted: Boolean(entrada.deleted),
        updatedAtLocal: entrada.updatedAtLocal || '1970-01-01T00:00:00.000Z'
    };
}

function parsearJSONPersistencia(valor, fallback) {
    try {
        const parsed = JSON.parse(valor);
        return parsed ?? fallback;
    } catch (_) {
        return fallback;
    }
}

function serializarPersistenciaFusionada(valor) {
    return JSON.stringify(valor);
}

function obtenerEntradaLocalNubeLumina(clave) {
    const existe = persistenciaLuminaCache.has(clave);
    return {
        key: clave,
        value: existe ? persistenciaLuminaCache.get(clave) : null,
        deleted: !existe,
        updatedAtLocal: obtenerUpdatedAtPersistencia(clave)
    };
}

function entradasNubeEquivalentes(a, b) {
    return Boolean(a) === Boolean(b)
        && (!a || (
            a.key === b.key
            && Boolean(a.deleted) === Boolean(b.deleted)
            && String(a.value ?? '') === String(b.value ?? '')
            && String(a.updatedAtLocal || '') === String(b.updatedAtLocal || '')
        ));
}

function crearEntradaFusionada(clave, valor, updatedAtLocal = obtenerMarcaTiempoPersistencia()) {
    if (valor === null || typeof valor === 'undefined') {
        return { key: clave, value: null, deleted: true, updatedAtLocal };
    }

    return {
        key: clave,
        value: normalizarValorPersistencia(valor),
        deleted: false,
        updatedAtLocal
    };
}

function maxFechaPersistencia(...fechas) {
    return fechas.reduce((max, fecha) => (
        compararFechasPersistencia(fecha, max) > 0 ? fecha : max
    ), '1970-01-01T00:00:00.000Z');
}

function minFechaPersistencia(...fechas) {
    const validas = fechas.filter(fecha => Date.parse(fecha || ''));
    if (validas.length === 0) return obtenerMarcaTiempoPersistencia();
    return validas.reduce((min, fecha) => (
        compararFechasPersistencia(fecha, min) < 0 ? fecha : min
    ), validas[0]);
}

function fusionarArraysUnicosPersistencia(valorLocal, valorNube) {
    const local = parsearJSONPersistencia(valorLocal || '[]', []);
    const nube = parsearJSONPersistencia(valorNube || '[]', []);
    return Array.from(new Set([
        ...(Array.isArray(local) ? local : []),
        ...(Array.isArray(nube) ? nube : [])
    ].map(item => String(item || '').trim()).filter(Boolean))).sort((a, b) => a.localeCompare(b, 'es'));
}

function obtenerMarcaResetLecturaLocal() {
    return String(leerPersistencia(CLAVE_LEIDOS_RESET_AT, '') || '');
}

function obtenerMarcaResetLecturaNube(entradasNube) {
    const entradaReset = entradasNube?.get?.(CLAVE_LEIDOS_RESET_AT);
    return maxFechaPersistencia(
        entradaReset?.value || '',
        entradaReset?.updatedAtLocal || ''
    );
}

function obtenerMarcaResetLecturaFusion(entradasNube) {
    return maxFechaPersistencia(
        obtenerMarcaResetLecturaLocal(),
        obtenerMarcaResetLecturaNube(entradasNube)
    );
}

function aplicarResetLecturaSiCorresponde(entrada, resetAt) {
    if (!entrada || entrada.key !== CLAVE_LEIDOS) return entrada;
    if (!resetAt || compararFechasPersistencia(resetAt, entrada.updatedAtLocal) <= 0) return entrada;

    return {
        ...entrada,
        value: '[]',
        deleted: false,
        updatedAtLocal: resetAt
    };
}

function normalizarNotaFusionLumina(nota, clave = '', index = 0) {
    if (!nota) return null;

    if (typeof nota === 'string') {
        const texto = nota.trim();
        return texto ? { id: crearIdNotaPersonalLegacy(clave, index), texto, fecha: '' } : null;
    }

    if (typeof nota !== 'object') return null;

    const texto = String(nota.texto || '').trim();
    if (!texto) return null;
    const fecha = String(nota.fecha || '').trim();

    return {
        ...nota,
        id: String(nota.id || '').trim() || crearIdNotaPersonalLegacy(clave, index, { fecha }),
        texto,
        fecha,
        fechaEditada: String(nota.fechaEditada || '').trim()
    };
}

function debeReemplazarNotaFusionLumina(entrante, existente) {
    const entranteEditada = String(entrante?.fechaEditada || '').trim();
    const existenteEditada = String(existente?.fechaEditada || '').trim();

    if (entranteEditada && !existenteEditada) return true;
    if (!entranteEditada && existenteEditada) return false;

    const comparacionEditada = compararFechasPersistencia(entranteEditada, existenteEditada);
    if (comparacionEditada !== 0) return comparacionEditada > 0;

    return compararFechasPersistencia(entrante?.fecha, existente?.fecha) > 0;
}

function fusionarNotasPersistencia(valorLocal, valorNube) {
    const local = parsearJSONPersistencia(valorLocal || '{}', {});
    const nube = parsearJSONPersistencia(valorNube || '{}', {});
    const salida = {};
    const marcas = {};
    for (const origen of [local, nube]) {
        const registro = origen?.[META_NOTAS_ELIMINADAS];
        if (!registro || typeof registro !== 'object' || Array.isArray(registro)) continue;
        for (const [clave, ids] of Object.entries(registro)) {
            if (!Array.isArray(ids) || clave === '__proto__' || clave === 'constructor' || clave === 'prototype') continue;
            marcas[clave] = [...new Set([...(marcas[clave] || []), ...ids.filter(id => typeof id === 'string')])];
        }
    }
    const claves = new Set([...Object.keys(local || {}), ...Object.keys(nube || {})]);
    claves.delete(META_NOTAS_ELIMINADAS);

    claves.forEach(clave => {
        const notas = [
            ...(Array.isArray(local?.[clave]) ? local[clave].map((nota, idx) => normalizarNotaFusionLumina(nota, clave, idx)) : []),
            ...(Array.isArray(nube?.[clave]) ? nube[clave].map((nota, idx) => normalizarNotaFusionLumina(nota, clave, idx)) : [])
        ].filter(nota => nota && !(marcas[clave] || []).includes(nota.id));

        const vistas = new Set();
        const indicesPorId = new Map();
        const fusionadas = [];

        notas.forEach(nota => {
            const id = nota.id || `${nota.texto}__${nota.fecha}`;
            if (vistas.has(id)) {
                const indiceExistente = indicesPorId.get(id);
                if (Number.isInteger(indiceExistente) && debeReemplazarNotaFusionLumina(nota, fusionadas[indiceExistente])) {
                    fusionadas[indiceExistente] = nota;
                }
                return;
            }
            vistas.add(id);
            indicesPorId.set(id, fusionadas.length);
            fusionadas.push(nota);
        });

        if (fusionadas.length > 0) {
            salida[clave] = fusionadas;
        }
    });

    if (Object.keys(marcas).length) salida[META_NOTAS_ELIMINADAS] = marcas;
    return salida;
}

function fusionarBusquedasPersistencia(valorLocal, valorNube) {
    const local = parsearJSONPersistencia(valorLocal || '[]', []);
    const nube = parsearJSONPersistencia(valorNube || '[]', []);
    const mapa = new Map();

    [...(Array.isArray(local) ? local : []), ...(Array.isArray(nube) ? nube : [])]
        .map(normalizarBusquedaReciente)
        .filter(Boolean)
        .forEach(item => {
            const clave = `${item.termino}__${normalizarFiltroLibroBusqueda(item.filtro)}`;
            const existente = mapa.get(clave);
            if (!existente || compararFechasPersistencia(item.updatedAt, existente.updatedAt) > 0) {
                mapa.set(clave, item);
            }
        });

    return ordenarBusquedasRecientes([...mapa.values()]).slice(0, LIMITE_BUSQUEDAS_RECIENTES);
}

function fusionarLectioPersistencia(valorLocal, valorNube) {
    const local = parsearJSONPersistencia(valorLocal || '[]', []);
    const nube = parsearJSONPersistencia(valorNube || '[]', []);
    const mapa = new Map();

    [...(Array.isArray(local) ? local : []), ...(Array.isArray(nube) ? nube : [])]
        .map(normalizarRegistroLectioDivina)
        .filter(Boolean)
        .forEach(registro => {
            const existente = mapa.get(registro.id);
            if (!existente || compararFechasPersistencia(registro.updatedAt, existente.updatedAt) >= 0) {
                mapa.set(registro.id, registro);
            }
        });

    return [...mapa.values()].sort((a, b) => compararFechasPersistencia(b.updatedAt, a.updatedAt));
}

function fusionarColeccionPersistenciaExistente(actual, entrante) {
    const actualizada = compararFechasPersistencia(entrante.updatedAt, actual.updatedAt) >= 0
        ? { ...actual, nombre: entrante.nombre, modoOrden: entrante.modoOrden, updatedAt: entrante.updatedAt }
        : { ...actual };
    const mapaVersiculos = new Map();

    [...actual.versiculos, ...entrante.versiculos].forEach(entrada => {
        const clave = obtenerClaveVersiculoColeccion(entrada.libro, entrada.capitulo, entrada.versiculo);
        const existente = mapaVersiculos.get(clave);
        if (!existente || compararFechasPersistencia(entrada.agregadoEn, existente.agregadoEn) < 0) {
            mapaVersiculos.set(clave, entrada);
        }
    });

    const versiculos = [...mapaVersiculos.values()];
    actualizada.versiculos = coleccionUsaOrdenManual(actualizada)
        ? versiculos
        : ordenarVersiculosColeccionSegunBiblia(versiculos);
    actualizada.createdAt = minFechaPersistencia(actual.createdAt, entrante.createdAt);
    actualizada.updatedAt = maxFechaPersistencia(actual.updatedAt, entrante.updatedAt);
    return actualizada;
}

function fusionarColeccionesPersistencia(valorLocal, valorNube) {
    const local = parsearJSONPersistencia(valorLocal || '[]', []);
    const nube = parsearJSONPersistencia(valorNube || '[]', []);
    const porId = new Map();
    const idPorNombre = new Map();

    [...(Array.isArray(local) ? local : []), ...(Array.isArray(nube) ? nube : [])]
        .map(normalizarColeccionVersiculos)
        .filter(Boolean)
        .forEach(coleccion => {
            const nombreClave = normalizarNombreColeccionVersiculos(coleccion.nombre).toLocaleLowerCase('es');
            const idExistente = porId.has(coleccion.id) ? coleccion.id : idPorNombre.get(nombreClave);

            if (idExistente && porId.has(idExistente)) {
                const fusionada = fusionarColeccionPersistenciaExistente(porId.get(idExistente), coleccion);
                porId.set(idExistente, fusionada);
                idPorNombre.set(normalizarNombreColeccionVersiculos(fusionada.nombre).toLocaleLowerCase('es'), idExistente);
            } else {
                porId.set(coleccion.id, coleccion);
                idPorNombre.set(nombreClave, coleccion.id);
            }
        });

    return [...porId.values()].sort((a, b) => compararFechasPersistencia(b.updatedAt, a.updatedAt) || a.nombre.localeCompare(b.nombre, 'es'));
}

function fusionarPasajesPersistencia(valorLocal, valorNube) {
    const local = parsearJSONPersistencia(valorLocal || '[]', []);
    const nube = parsearJSONPersistencia(valorNube || '[]', []);
    const mapa = new Map();

    [...(Array.isArray(local) ? local : []), ...(Array.isArray(nube) ? nube : [])]
        .map(normalizarPasajeGuardado)
        .filter(Boolean)
        .forEach(pasaje => {
            const clave = pasaje.id || obtenerClavePasajeGuardado(pasaje.libro, pasaje.capitulo, pasaje.desde, pasaje.hasta);
            const claveRango = obtenerClavePasajeGuardado(pasaje.libro, pasaje.capitulo, pasaje.desde, pasaje.hasta);
            const existente = mapa.get(clave) || mapa.get(claveRango);

            if (!existente || compararFechasPersistencia(pasaje.updatedAt, existente.updatedAt) >= 0) {
                mapa.set(clave, pasaje);
                mapa.set(claveRango, pasaje);
            }
        });

    const unicos = new Map();
    mapa.forEach(pasaje => {
        const claveRango = obtenerClavePasajeGuardado(pasaje.libro, pasaje.capitulo, pasaje.desde, pasaje.hasta);
        const existente = unicos.get(claveRango);
        if (!existente || compararFechasPersistencia(pasaje.updatedAt, existente.updatedAt) >= 0) {
            unicos.set(claveRango, pasaje);
        }
    });

    return ordenarPasajesGuardados([...unicos.values()]);
}

function fusionarValorPersistenciaLumina(clave, valorLocal, valorNube) {
    switch (clave) {
        case CLAVE_EVENTOS_ELEMENTOS_NUBE:
            return JSON.stringify(fusionarEventosElementosLumina(valorLocal, valorNube));
        case CLAVE_LEIDOS:
        case CLAVE_FAVORITOS:
            return serializarPersistenciaFusionada(fusionarArraysUnicosPersistencia(valorLocal, valorNube));
        case CLAVE_NOTAS:
            return serializarPersistenciaFusionada(fusionarNotasPersistencia(valorLocal, valorNube));
        case CLAVE_PASAJES_GUARDADOS:
            return serializarPersistenciaFusionada(fusionarPasajesPersistencia(valorLocal, valorNube));
        case CLAVE_COLECCIONES_VERSICULOS:
            return serializarPersistenciaFusionada(fusionarColeccionesPersistencia(valorLocal, valorNube));
        case CLAVE_LECTIO_DIVINA:
            return serializarPersistenciaFusionada(fusionarLectioPersistencia(valorLocal, valorNube));
        case CLAVE_BUSQUEDAS_RECIENTES:
            return serializarPersistenciaFusionada(fusionarBusquedasPersistencia(valorLocal, valorNube));
        case CLAVE_EVENTO_BIBLIA_COMPLETA:
            return String(valorLocal === 'true' || valorNube === 'true');
        case CLAVE_CONTADOR_CELEBRACION_BIBLIA:
            return String(Math.max(parseInt(valorLocal || '0', 10) || 0, parseInt(valorNube || '0', 10) || 0));
        default:
            return null;
    }
}

function clavePersistenciaUsaFusion(clave) {
    return [
        CLAVE_EVENTOS_ELEMENTOS_NUBE,
        CLAVE_LEIDOS,
        CLAVE_FAVORITOS,
        CLAVE_NOTAS,
        CLAVE_PASAJES_GUARDADOS,
        CLAVE_COLECCIONES_VERSICULOS,
        CLAVE_LECTIO_DIVINA,
        CLAVE_BUSQUEDAS_RECIENTES,
        CLAVE_EVENTO_BIBLIA_COMPLETA,
        CLAVE_CONTADOR_CELEBRACION_BIBLIA
    ].includes(clave);
}

function fusionarEntradasPersistenciaLumina(local, nube) {
    if (!local || !nube) return local || nube || null;

    // Una ausencia sin fecha no es una eliminación. Una marca de borrado
    // persistida sí debe competir con la última escritura del otro dispositivo.
    if (local.deleted !== nube.deleted) {
        const eliminada = local.deleted ? local : nube;
        const activa = local.deleted ? nube : local;
        if (compararFechasPersistencia(eliminada.updatedAtLocal, '1970-01-01T00:00:00.000Z') > 0
            && compararFechasPersistencia(eliminada.updatedAtLocal, activa.updatedAtLocal) >= 0) return { ...eliminada };
    }
    if (clavePersistenciaUsaFusion(local.key)) {
        if (local.deleted && nube.deleted) {
            return crearEntradaFusionada(local.key, null, maxFechaPersistencia(local.updatedAtLocal, nube.updatedAtLocal));
        }

        if (local.deleted) {
            return { ...nube };
        }

        if (nube.deleted) {
            return { ...local };
        }

        const valorFusionado = fusionarValorPersistenciaLumina(local.key, local.value, nube.value);
        if (valorFusionado !== null) {
            const cambio = valorFusionado !== String(local.value ?? '') || valorFusionado !== String(nube.value ?? '');
            return crearEntradaFusionada(
                local.key,
                valorFusionado,
                cambio ? obtenerMarcaTiempoPersistencia() : maxFechaPersistencia(local.updatedAtLocal, nube.updatedAtLocal)
            );
        }
    }

    return compararFechasPersistencia(nube.updatedAtLocal, local.updatedAtLocal) >= 0 ? { ...nube } : { ...local };
}

async function guardarEntradaPersistenciaDesdeNube(entrada) {
    const valorNormalizado = normalizarValorPersistencia(entrada.value);
    persistenciaLuminaCache.set(entrada.key, valorNormalizado);
    actualizarMetaPersistencia(entrada.key, entrada.updatedAtLocal);
    limpiarEntradasLocalStorageLumina([entrada.key]);

    if (persistenciaLuminaUsaFallbackLocal) {
        try {
            localStorage.setItem(claveFallbackPerfilLumina(entrada.key), valorNormalizado);
        } catch (error) {
            console.error(`Lumina no pudo guardar ${entrada.key} desde la nube en localStorage:`, error);
        }
        return;
    }

    await guardarEntradasPersistenciaLuminaDB([{
        key: entrada.key,
        value: valorNormalizado,
        updatedAt: entrada.updatedAtLocal
    }]);
}

async function eliminarEntradaPersistenciaDesdeNube(entrada) {
    persistenciaLuminaCache.delete(entrada.key);
    actualizarMetaPersistencia(entrada.key, entrada.updatedAtLocal);
    limpiarEntradasLocalStorageLumina([entrada.key]);

    if (persistenciaLuminaUsaFallbackLocal) {
        try {
            localStorage.removeItem(claveFallbackPerfilLumina(entrada.key));
        } catch (error) {
            console.error(`Lumina no pudo eliminar ${entrada.key} desde la nube en localStorage:`, error);
        }
        return;
    }

    await guardarEntradasPersistenciaLuminaDB([{
        key: entrada.key, value: null, deleted: true, updatedAt: entrada.updatedAtLocal
    }]);
}

function recargarEstadoDesdePersistenciaLumina() {
    cargarFavoritos();
    cargarPasajesGuardados();
    cargarColeccionesVersiculos();
    cargarLectioDivinaRegistros();
    cargarBusquedasRecientes();
    cargarNotasPersonales();
    cargarLeidos();
    cargarVersiculoInicioGuardado();
    cargarConfiguracionVersiculoInicio();
    versiculoInicioActual = null;

    const darkMode = leerPersistencia(CLAVE_DARKMODE);
    aplicarDarkMode(darkMode, { guardar: false });

    concordanciaActiva = leerPersistencia(CLAVE_CONCORDANCIA) === 'true';
    const toggleConcordancia = document.getElementById('toggle-concordancia');
    if (toggleConcordancia) toggleConcordancia.checked = concordanciaActiva;

    aplicarModoDesierto(leerPersistencia(CLAVE_MODO_DESIERTO) === 'true', { guardar: false });
    aplicarTextoCorrido(leerPersistencia(CLAVE_TEXTO_CORRIDO) === 'true', { guardar: false });
    actualizarTabsPanelGuardados();
    inicializarIndice();
    if (libroActual && capituloActual) actualizarBotonesLeidoVistaLectura();
    actualizarProgresoLibroVista();
    actualizarProgresoTestamentosVista();
    actualizarProgresoBibliaVista();
    actualizarControlesVersiculoInicio();
    intentarMostrarVersiculoInicio();
}

async function reiniciarProgresoBiblia() {
    await registrarResetProgresoLecturaLumina();
    refrescarVistaTrasResetProgresoLecturaLumina();
}

async function restablecerProgresoLecturaEnNubeLumina() {
    const confirmar = await confirmarLumina(
        'Restablecer progreso',
        '¿Restablecer solo el progreso de lectura? Se borrarán las marcas de leído en este dispositivo y se subirá una orden de reinicio a tu nube Lumina. Tus notas, favoritos, pasajes, colecciones y Lectio no se tocan.',
        {
            textoConfirmar: 'Restablecer',
            peligro: true
        }
    );

    if (!confirmar) return;

    const usuario = usuarioFirebaseLumina || await asegurarSesionNubeParaCompartirLumina();
    if (!usuario) return;

    const firebase = firebaseLumina || window.LuminaFirebase;
    if (!firebase?.guardarEntradasLumina) {
        lanzarToast('Firebase todavía no está listo para restablecer la lectura');
        return;
    }

    try {
        lanzarToast('Restableciendo progreso de lectura...');
        clearTimeout(temporizadorSincronizacionNubeLumina);

        const resetAt = obtenerMarcaTiempoPersistencia();
        await registrarResetProgresoLecturaLumina(resetAt);
        refrescarVistaTrasResetProgresoLecturaLumina(false);
        const ocupada = Boolean(promesaSincronizacionNubeLumina);
        const sincronizada = await sincronizarLuminaConNube();
        lanzarToast(sincronizada && !ocupada && !cambiosPendientesNubeLumina.size
            ? 'Progreso de lectura restablecido en la nube'
            : 'Progreso restablecido localmente; la sincronización queda pendiente.');
    } catch (error) {
        console.error('No se pudo restablecer el progreso de lectura en la nube:', error);
        lanzarToast('No se pudo restablecer el progreso de lectura');
    }
}

function encolarCambioNubeLumina(entrada) {
    if (!esClaveLuminaSincronizable(entrada.key) || !puedeSincronizarPerfilLumina()) return;
    cambiosPendientesNubeLumina.set(entrada.key, { ...entrada, deviceId: dispositivoNubeLuminaId });
    actualizarEstadoNubeLumina(ESTADO_NUBE_LUMINA.pendiente);
    programarSubidaNubeLumina();
}

function programarSubidaNubeLumina(delay = 2500) {
    clearTimeout(temporizadorSincronizacionNubeLumina);
    if (!navigator.onLine || !puedeSincronizarPerfilLumina()) return;
    temporizadorSincronizacionNubeLumina = setTimeout(() => {
        void subirCambiosPendientesNubeLumina();
    }, delay);
}

// Una sola ruta de lectura/fusión/escritura. Nunca borrar la cola antes
// del acuse de Firestore, ni escribir un lote viejo encima de uno reciente.
function subirCambiosPendientesNubeLumina() {
    if (!cambiosPendientesNubeLumina.size && !sincronizacionSolicitadaNubeLumina) return Promise.resolve(false);
    return sincronizarLuminaConNube();
}

function sincronizarLuminaConNube({ manual = false } = {}) {
    if (!puedeSincronizarPerfilLumina() || !firebaseLumina?.cargarEntradasLumina || !firebaseLumina?.guardarEntradasLumina) return Promise.resolve(false);
    if (!navigator.onLine) {
        actualizarEstadoNubeLumina(ESTADO_NUBE_LUMINA.pendiente);
        if (manual) lanzarToast('Tus datos siguen guardados. Sincronizaremos cuando vuelva Internet.');
        return Promise.resolve(false);
    }
    if (promesaSincronizacionNubeLumina) {
        sincronizacionSolicitadaNubeLumina = true;
        return promesaSincronizacionNubeLumina;
    }
    const uid = usuarioFirebaseLumina.uid;
    const revision = revisionSesionNubeLumina;
    const firebase = firebaseLumina;
    const sesionVigente = () => puedeSincronizarPerfilLumina(uid) && revisionSesionNubeLumina === revision;
    clearTimeout(temporizadorSincronizacionNubeLumina);
    sincronizacionSolicitadaNubeLumina = false;
    sincronizacionNubeLuminaEnCurso = true;
    actualizarEstadoNubeLumina(ESTADO_NUBE_LUMINA.sincronizando);
    let exito = false;
    let reintentar = true;

    promesaSincronizacionNubeLumina = Promise.resolve().then(async () => {
        try {
            if (!sesionVigente()) return false;
            const raw = await esperarOperacionNubeLumina(
                firebase.cargarEntradasLumina(uid),
                'La lectura de la nube tardó demasiado',
                TIMEOUT_LECTURA_NUBE_LUMINA
            );
            if (!sesionVigente()) return false;
            const entradasNube = new Map(raw.map(normalizarEntradaNubeLumina).filter(Boolean).map(e => [e.key, e]));
            const resetAt = obtenerMarcaResetLecturaFusion(entradasNube);
            const eventos = fusionarEventosElementosLumina(leerPersistencia(CLAVE_EVENTOS_ELEMENTOS_NUBE, '[]'),
                entradasNube.get(CLAVE_EVENTOS_ELEMENTOS_NUBE)?.value);
            const claves = new Set([...entradasNube.keys(), ...obtenerEntradasPersistenciaParaNube().map(e => e.key)]);
            const operacionesLocales = [];
            // Aplicar los cambios en memoria sin ceder el control entre claves.
            // Las transacciones locales se esperan antes de enviar el resultado.
            for (const clave of claves) {
                const local = obtenerEntradaLocalNubeLumina(clave);
                const nube = entradasNube.get(clave);
                const fusionada = fusionarEntradasPersistenciaLumina(
                    filtrarElementosEliminadosLumina(aplicarResetLecturaSiCorresponde(local, resetAt), eventos),
                    filtrarElementosEliminadosLumina(aplicarResetLecturaSiCorresponde(nube, resetAt), eventos)
                );
                if (fusionada && !entradasNubeEquivalentes(fusionada, local)) {
                    operacionesLocales.push(fusionada.deleted
                        ? eliminarEntradaPersistenciaDesdeNube(fusionada)
                        : guardarEntradaPersistenciaDesdeNube(fusionada));
                }
            }
            if (operacionesLocales.length) recargarEstadoDesdePersistenciaLumina();
            await Promise.all(operacionesLocales);
            if (!sesionVigente()) return false;
            if (!navigator.onLine) throw Object.assign(new Error('Sin conexión'), {code: 'unavailable'});
            // Incluir las ediciones que ocurrieron durante la lectura/fusión.
            const instantanea = obtenerEntradasPersistenciaParaNube();
            const subidas = instantanea.filter(e => !entradasNubeEquivalentes(e, entradasNube.get(e.key)))
                .map(e => ({ ...e, deviceId: dispositivoNubeLuminaId }));
            const pendientesConfirmables = new Map(cambiosPendientesNubeLumina);
            if (subidas.length) {
                // No usar Promise.race con un temporizador en las escrituras:
                // Firestore Lite no cancela un commit ya iniciado.
                const clavesVigiladas = [...new Set([
                    ...CATEGORIAS_RESPALDO_LUMINA.flatMap(c=>c.claves).filter(esClaveLuminaSincronizable),
                    CLAVE_EVENTOS_ELEMENTOS_NUBE,
                    ...claves,
                    ...instantanea.map(e=>e.key),
                    ...(raw.idsFragmentosActivosLumina || [])
                ])];
                await firebase.guardarEntradasLumina(uid, subidas, raw.revisionesLumina, clavesVigiladas);
            }
            if (!sesionVigente()) return false;
            for (const [clave, entrada] of pendientesConfirmables) {
                if (cambiosPendientesNubeLumina.get(clave) === entrada) cambiosPendientesNubeLumina.delete(clave);
            }
            reintentoNubeLumina = 0;
            ultimaSincronizacionNubeLumina = Date.now();
            exito = true;
            actualizarEstadoNubeLumina(cambiosPendientesNubeLumina.size
                ? ESTADO_NUBE_LUMINA.pendiente : ESTADO_NUBE_LUMINA.sincronizado);
            if (manual) lanzarToast(cambiosPendientesNubeLumina.size ? 'Hay cambios nuevos pendientes.' : 'Lumina sincronizada con la nube');
            return true;
        } catch (error) {
            if (!sesionVigente()) return false;
            console.error('No se pudo sincronizar Lumina con la nube:', error);
            reintentar = !['permission-denied','unauthenticated','resource-exhausted','lumina/cloud-transaction-too-large'].includes(error?.code);
            reintentoNubeLumina = Math.min(reintentoNubeLumina + 1, 4);
            const mensaje = navigator.onLine ? obtenerMensajeErrorNubeLumina(error) : ESTADO_NUBE_LUMINA.pendiente;
            actualizarEstadoNubeLumina(mensaje);
            if (manual) lanzarToast(mensaje);
            return false;
        } finally {
            promesaSincronizacionNubeLumina = null;
            sincronizacionNubeLuminaEnCurso = false;
            aplicandoDatosNubeLumina = false;
            actualizarUINubeLumina();
            if (puedeSincronizarPerfilLumina() && navigator.onLine) {
                if (!sesionVigente()) {
                    sincronizacionSolicitadaNubeLumina = true;
                    programarSubidaNubeLumina(0);
                } else if (exito && (cambiosPendientesNubeLumina.size || sincronizacionSolicitadaNubeLumina)) {
                    programarSubidaNubeLumina();
                } else if (!exito && reintentar) {
                    sincronizacionSolicitadaNubeLumina = true;
                    programarSubidaNubeLumina(Math.min(60000, 4000 * 2 ** reintentoNubeLumina));
                }
            }
        }
    });
    return promesaSincronizacionNubeLumina;
}

async function sincronizarLuminaConNubeManual() {
    await cargarFirebaseLumina();
    return sincronizarLuminaConNube({ manual: true });
}

window.addEventListener('lumina:firebase-ready', event => {
    registrarFirebaseLumina(event.detail);
});

let registroServiceWorkerLumina = null;
let hayNuevaVersionLumina = false;
let recargaPendientePorActualizacion = false;
const RECURSOS_OFFLINE_APP_SHELL = [
    './',
    './index.html'
];
const RECURSOS_OFFLINE_APP_NUCLEO = [
    './estudio.js',
    './lumina.css',
    './style.min.css',
    './script.js'
];
const RECURSOS_OFFLINE_APP_COMPLEMENTARIOS = [
    './assets/vendor/fontawesome/css/lumina-icons.css',
    './assets/vendor/fontawesome/webfonts/lumina-icons-solid.woff2',
    './assets/vendor/fontawesome/webfonts/lumina-icons-brands.woff2'
];
// La comparación debe sobrevivir al cierre de la app, no solo quedar en memoria.
const CACHE_OFFLINE_TRADUCCIONES = 'lumina-traducciones-v2';
const CAPITULOS_OFFLINE_TRADUCCIONES = { Matt: 28, Mark: 16, Luke: 24, John: 21 };
const RECURSOS_OFFLINE_TRADUCCIONES = Object.keys(CAPITULOS_OFFLINE_TRADUCCIONES)
    .flatMap(codigo => ['./traducciones/' + codigo + '.json', './traducciones/pddpt/' + codigo + '.json']);
let preparacionTraduccionesOffline = null;
let descargandoTraduccionesOffline = false;
let revisionIndicadorOffline = 0;
// Preferencia local del dispositivo, independiente de la cuenta y de la sincronización.
const CLAVE_DESCARGA_TRADUCCIONES_OFFLINE = 'lumina_descarga_traducciones_offline_v1';
let descargaTraduccionesSolicitada = false;
try {
    descargaTraduccionesSolicitada = localStorage.getItem(CLAVE_DESCARGA_TRADUCCIONES_OFFLINE) === 'true';
} catch (_) {}

function cambiarPreferenciaTraduccionesOffline(solicitada) {
    descargaTraduccionesSolicitada = solicitada;
    try { localStorage.setItem(CLAVE_DESCARGA_TRADUCCIONES_OFFLINE, String(solicitada)); } catch (_) {}
}

function solicitarTraduccionesOfflineLumina() {
    cambiarPreferenciaTraduccionesOffline(true);
    if (!navigator.onLine) lanzarToast('La descarga comenzará cuando recuperes la conexión.');
    void actualizarIndicadorConexion();
    return prepararTraduccionesOfflineLumina();
}

function pausarTraduccionesOfflineLumina() {
    cambiarPreferenciaTraduccionesOffline(false);
    lanzarToast('Descarga automática desactivada. Se conservan los textos ya guardados.');
    void actualizarIndicadorConexion();
}

function urlTraduccionOffline(ruta) {
    return new URL(ruta, registroServiceWorkerLumina?.scope || document.baseURI).href;
}

async function respuestaTraduccionOfflineValida(respuesta, ruta) {
    if (!respuesta?.ok) return false;
    try {
        const codigo = ruta.split('/').pop().replace('.json', '');
        const total = CAPITULOS_OFFLINE_TRADUCCIONES[codigo];
        const datos = await respuesta.json();
        if (!total || datos.libro !== codigo || datos.version !== 1) return false;
        const colecciones = ruta.includes('/pddpt/') ? [datos.versiculos] : [datos.sblgnt, datos.vulgata];
        return colecciones.every(libro => libro && Object.keys(libro).length === total &&
            Array.from({ length: total }, (_, i) => i + 1).every(c => libro[c] && Object.keys(libro[c]).length > 0));
    } catch (_) {
        return false;
    }
}

async function obtenerEstadoTraduccionesOfflineLumina() {
    let faltantes = [...RECURSOS_OFFLINE_TRADUCCIONES];
    if ('caches' in window) {
        try {
            const cache = await caches.open(CACHE_OFFLINE_TRADUCCIONES);
            const estados = await Promise.all(RECURSOS_OFFLINE_TRADUCCIONES.map(async ruta =>
                respuestaTraduccionOfflineValida(await cache.match(urlTraduccionOffline(ruta)), ruta)));
            faltantes = RECURSOS_OFFLINE_TRADUCCIONES.filter((_, i) => !estados[i]);
        } catch (error) {
            console.warn('Lumina: no se pudo verificar la caché de traducciones.', error);
        }
    }
    const total = Object.keys(CAPITULOS_OFFLINE_TRADUCCIONES).length;
    const evangeliosListos = Object.keys(CAPITULOS_OFFLINE_TRADUCCIONES).filter(codigo =>
        !faltantes.some(ruta => ruta.endsWith('/' + codigo + '.json'))).length;
    return { disponible: faltantes.length === 0, faltantes, evangeliosListos, total };
}

function prepararTraduccionesOfflineLumina() {
    if (!descargaTraduccionesSolicitada || !navigator.onLine || !('caches' in window) || !('serviceWorker' in navigator)) return Promise.resolve();
    if (preparacionTraduccionesOffline) return preparacionTraduccionesOffline;
    preparacionTraduccionesOffline = (async () => {
        const estado = await obtenerEstadoTraduccionesOfflineLumina();
        if (estado.disponible || !descargaTraduccionesSolicitada) return;
        descargandoTraduccionesOffline = true;
        void actualizarIndicadorConexion();
        const cache = await caches.open(CACHE_OFFLINE_TRADUCCIONES);
        for (let i = 0; i < estado.faltantes.length && navigator.onLine && descargaTraduccionesSolicitada; i += 2) {
            await Promise.allSettled(estado.faltantes.slice(i, i + 2).map(async ruta => {
                const url = urlTraduccionOffline(ruta);
                if (await respuestaTraduccionOfflineValida(await cache.match(url), ruta)) return;
                await cache.delete(url);
                const abortador = new AbortController();
                const temporizador = setTimeout(() => abortador.abort(), 25000);
                try {
                    const respuesta = await fetch(url, { cache: 'reload', signal: abortador.signal });
                    if (!await respuestaTraduccionOfflineValida(respuesta.clone(), ruta)) {
                        await cache.delete(url);
                        throw Error('Archivo de traducción inválido: ' + ruta);
                    }
                    // Guardar explícitamente aunque el primer documento todavía no esté controlado por el SW.
                    await cache.put(url, respuesta);
                } finally {
                    clearTimeout(temporizador);
                }
            }));
            void actualizarIndicadorConexion();
        }
        const final = await obtenerEstadoTraduccionesOfflineLumina();
        if (final.disponible) lanzarToast('Las traducciones de los cuatro Evangelios ya están disponibles sin conexión.');
    })().catch(error => console.warn('Lumina: preparación de traducciones offline:', error))
        .finally(() => {
            descargandoTraduccionesOffline = false;
            preparacionTraduccionesOffline = null;
            void actualizarIndicadorConexion();
        });
    return preparacionTraduccionesOffline;
}

function describirTraduccionesOffline(traducciones) {
    const progreso = traducciones.evangeliosListos + '/' + traducciones.total;
    const archivos = RECURSOS_OFFLINE_TRADUCCIONES.length - traducciones.faltantes.length;
    if (traducciones.disponible) return 'Comparación bíblica: todas las ediciones de los cuatro Evangelios están disponibles sin conexión.';
    const estado = !descargaTraduccionesSolicitada
        ? 'Descarga completa opcional.'
        : descargandoTraduccionesOffline
            ? 'Descargando los archivos pendientes.'
            : navigator.onLine ? 'Descarga pendiente; podés reintentar.' : 'La descarga continuará al recuperar la conexión.';
    return 'Comparación bíblica: ' + progreso + ' Evangelios completos guardados (' +
        archivos + '/' + RECURSOS_OFFLINE_TRADUCCIONES.length + ' archivos). ' + estado;
}

function completarEstadoIndicadorTraducciones(detalle, disponibilidad) {
    const traducciones = disponibilidad.traducciones;
    const descripcion = describirTraduccionesOffline(traducciones);
    const resultado = { ...detalle, tooltip: detalle.tooltip + ' ' + descripcion, toast: detalle.toast + ' ' + descripcion };
    if (disponibilidad.appLista && disponibilidad.bibliotecaLista) {
        if (traducciones.disponible) {
            resultado.texto = navigator.onLine ? 'Offline listo · comparación lista (en línea)' : 'Sin conexión · comparación lista';
        } else if (descargaTraduccionesSolicitada) {
            const progreso = traducciones.evangeliosListos + '/' + traducciones.total;
            resultado.texto = navigator.onLine ? 'Offline listo · comparación ' + progreso : 'Sin conexión · comparación ' + progreso;
            // La biblioteca esencial sigue disponible: solo se indica descarga del complemento si está en curso.
            if (navigator.onLine && descargandoTraduccionesOffline) resultado.estado = 'online-data-syncing';
        } else {
            resultado.texto = navigator.onLine ? 'Offline listo · comparación opcional (en línea)' : 'Sin conexión · comparación opcional';
        }
    }
    return resultado;
}

function actualizarPanelTraduccionesOffline(traducciones) {
    const panel = document.getElementById('panel-traducciones-offline');
    if (!panel) return;
    const estado = panel.querySelector('[data-traducciones-estado]');
    const instalar = panel.querySelector('[data-traducciones-instalar]');
    const pausar = panel.querySelector('[data-traducciones-pausar]');
    estado.textContent = describirTraduccionesOffline(traducciones);
    instalar.hidden = traducciones.disponible || descargandoTraduccionesOffline;
    instalar.textContent = descargaTraduccionesSolicitada ? 'Reintentar descarga' : 'Descargar para usar sin conexión';
    if (!navigator.onLine && descargaTraduccionesSolicitada) instalar.hidden = true;
    pausar.hidden = traducciones.disponible || !descargaTraduccionesSolicitada;
}

const RECURSOS_OFFLINE_BIBLIOTECA = [
    './Biblia_Catolica_Completa.json',
    './Catena_Aurea_Completa.json',
    './agustin_salmos.json',
    ...Object.values(FUENTES_TRADICION_ADICIONALES).map(fuente => fuente.ruta)
];
let inventarioCacheLuminaMemo = null;
let inventarioCacheLuminaMemoAt = 0;

function marcarNuevaVersionLuminaDisponible(disponible) {
    hayNuevaVersionLumina = disponible;
    actualizarAvisoNuevaVersionLumina();
}

function actualizarAvisoNuevaVersionLumina(actualizando = false) {
    const aviso = document.getElementById('aviso-nueva-version-lumina');
    if (!aviso) return;

    actualizando = actualizando || recargaPendientePorActualizacion;
    const visible = hayNuevaVersionLumina || actualizando;
    const titulo = aviso.querySelector('[data-aviso-version-titulo]');
    const detalle = aviso.querySelector('[data-aviso-version-detalle]');

    aviso.hidden = !visible;
    aviso.classList.toggle('hidden', !visible);
    aviso.disabled = actualizando;
    aviso.dataset.updateState = actualizando ? 'updating' : 'ready';

    if (titulo) {
        titulo.textContent = actualizando ? 'Actualizando Lumina...' : 'Nueva versión disponible';
    }

    if (detalle) {
        detalle.textContent = actualizando
            ? 'Preparando la versión más reciente.'
            : 'Tocá para actualizar Lumina.';
    }
}

async function actualizarLuminaDesdeAviso() {
    if (recargaPendientePorActualizacion) return;
    const registro = registroServiceWorkerLumina;
    if (!registro?.waiting) { marcarNuevaVersionLuminaDisponible(false); return; }
    if (!navigator.onLine) { lanzarToast('Volvé a conectarte para actualizar Lumina.'); return; }
    recargaPendientePorActualizacion = true;
    actualizarAvisoNuevaVersionLumina(true);
    const worker = registro.waiting;
    worker.postMessage({ type: 'SKIP_WAITING' });
    // No borrar cachés ni datos para instalar una versión ya preparada.
    setTimeout(() => {
        if (!recargaPendientePorActualizacion) return;
        recargaPendientePorActualizacion = false;
        marcarNuevaVersionLuminaDisponible(Boolean(registro.waiting));
        if (worker.state === 'activated' && navigator.serviceWorker.controller === worker) {
            window.location.reload();
        } else {
            lanzarToast('No se completó la actualización. Podés volver a intentarlo.');
        }
    }, 20000);
}

async function estaRecursoDisponibleEnCache(ruta) {
    if (!('caches' in window)) return false;

    const scope = registroServiceWorkerLumina?.scope || navigator.serviceWorker?.controller?.scriptURL || window.location.href;
    const candidatos = [
        ruta,
        String(ruta || '').replace(/^\.\//, ''),
        new URL(ruta, window.location.href).href,
        new URL(ruta, document.baseURI || window.location.href).href,
        new URL(ruta, scope).href
    ];

    for (const candidato of candidatos) {
        if (!candidato) continue;
        const respuesta = await caches.match(candidato, { ignoreSearch: true });
        if (respuesta) return true;
    }

    const inventario = await obtenerInventarioCacheLumina();
    const rutaNormalizada = normalizarRutaCacheLumina(ruta);
    if (rutaNormalizada && inventario.rutas.has(rutaNormalizada)) return true;

    return false;
}

async function recursosOfflineDisponibles(recursos) {
    if (!('caches' in window)) return false;

    for (const recurso of recursos) {
        if (!(await estaRecursoDisponibleEnCache(recurso))) {
            return false;
        }
    }

    return true;
}

function normalizarRutaCacheLumina(ruta) {
    try {
        const url = new URL(ruta, registroServiceWorkerLumina?.scope || window.location.href);
        return url.pathname.toLowerCase().replace(/\/index\.html$/, '/');
    } catch (_) {
        return '';
    }
}

async function obtenerInventarioCacheLumina({ refrescar = false } = {}) {
    const ahora = Date.now();
    if (!refrescar && inventarioCacheLuminaMemo && ahora - inventarioCacheLuminaMemoAt < 2000) {
        return inventarioCacheLuminaMemo;
    }

    const inventario = {
        caches: [],
        rutas: new Set()
    };

    if (!('caches' in window)) return inventario;

    try {
        const nombres = await caches.keys();
        inventario.caches = nombres.filter(nombre => nombre.startsWith('lumina-'));

        await Promise.all(inventario.caches.map(async nombre => {
            const cache = await caches.open(nombre);
            const solicitudes = await cache.keys();
            solicitudes.forEach(solicitud => {
                const url = new URL(solicitud.url);
                inventario.rutas.add(url.pathname.toLowerCase().replace(/\/index\.html$/, '/'));
            });
        }));
    } catch (error) {
        console.warn('Lumina no pudo inspeccionar el inventario de caché:', error);
    }

    inventarioCacheLuminaMemo = inventario;
    inventarioCacheLuminaMemoAt = ahora;
    return inventario;
}

async function obtenerEstadoRecursosOffline(recursos) {
    const faltantes = [];

    if (!('caches' in window)) {
        return {
            disponibles: false,
            faltantes: [...recursos]
        };
    }

    for (const recurso of recursos) {
        if (!(await estaRecursoDisponibleEnCache(recurso))) {
            faltantes.push(recurso);
        }
    }

    return {
        disponibles: faltantes.length === 0,
        faltantes
    };
}

async function obtenerEstadoShellOfflineLumina() {
    const shell = await obtenerEstadoRecursosOffline(RECURSOS_OFFLINE_APP_SHELL);
    const nucleo = await obtenerEstadoRecursosOffline(RECURSOS_OFFLINE_APP_NUCLEO);
    const complementarios = await obtenerEstadoRecursosOffline(RECURSOS_OFFLINE_APP_COMPLEMENTARIOS);
    const shellHtmlDisponible = shell.faltantes.length < RECURSOS_OFFLINE_APP_SHELL.length;

    return {
        disponible: shellHtmlDisponible && nucleo.disponibles,
        parcial: shellHtmlDisponible || nucleo.faltantes.length < RECURSOS_OFFLINE_APP_NUCLEO.length,
        faltantes: [
            ...(shellHtmlDisponible ? [] : ['index.html']),
            ...nucleo.faltantes
        ],
        complementariosFaltantes: complementarios.faltantes
    };
}

async function obtenerEstadoBibliotecaOfflineLumina() {
    const archivos = await obtenerEstadoRecursosOffline(RECURSOS_OFFLINE_BIBLIOTECA);
    const bibliaNormalizadaLista = esBibliaNormalizadaValida(bibleContent)
        || esBibliaNormalizadaValida(await leerContenidoNormalizadoLumina(CLAVE_CONTENIDO_BIBLIA_LUMINA));
    const comentariosNormalizadosListos = datosComentariosCargados
        || esComentariosNormalizadosValidos(await leerContenidoNormalizadoLumina(CLAVE_CONTENIDO_COMENTARIOS_LUMINA));

    return {
        disponible: archivos.disponibles || (bibliaNormalizadaLista && comentariosNormalizadosListos),
        archivosDisponibles: archivos.disponibles,
        normalizadaDisponible: bibliaNormalizadaLista && comentariosNormalizadosListos,
        faltantes: archivos.faltantes,
        bibliaNormalizadaLista,
        comentariosNormalizadosListos
    };
}

async function obtenerDisponibilidadOfflineLumina() {
    const app = await obtenerEstadoShellOfflineLumina();
    const biblioteca = await obtenerEstadoBibliotecaOfflineLumina();
    const traducciones = await obtenerEstadoTraduccionesOfflineLumina();

    return {
        appLista: app.disponible,
        appParcial: app.parcial,
        bibliotecaLista: biblioteca.disponible,
        listoParaOffline: app.disponible && biblioteca.disponible,
        traducciones,
        app,
        biblioteca
    };
}

async function offlineEsencialDisponible() {
    const estado = await obtenerDisponibilidadOfflineLumina();
    return estado.listoParaOffline;
}

function obtenerEstadoIndicadorConexion(disponibilidad) {
    const appLista = !!disponibilidad?.appLista;
    const appParcial = !!disponibilidad?.appParcial;
    const bibliotecaLista = !!disponibilidad?.bibliotecaLista;
    const listoParaOffline = appLista && bibliotecaLista;

    if (navigator.onLine) {
        if (listoParaOffline) {
            return {
                texto: "Modo sin conexión disponible (en línea)",
                tooltip: "Lumina ya guardó en este dispositivo la app y los datos esenciales para usarla sin internet.",
                toast: "En línea. El modo sin conexión ya está listo en este dispositivo.",
                estado: "online-ready"
            };
        }

        if (appLista && !bibliotecaLista) {
            return {
                texto: "App offline lista, guardando biblioteca...",
                tooltip: "La app ya quedó guardada para abrirse sin internet. Lumina está terminando de conservar Biblia, Catena y Agustín.",
                toast: "La app offline ya está lista. La biblioteca todavía se está guardando.",
                estado: "online-data-syncing"
            };
        }

        if (appParcial) {
            return {
                texto: "Completando caché offline...",
                tooltip: "Lumina ya tiene parte de la app guardada y está completando los archivos que faltan para futuras aperturas sin internet.",
                toast: "Lumina está completando la caché offline. Podés seguir usando la app.",
                estado: "online-app-syncing"
            };
        }

        return {
            texto: "Preparando app sin conexión...",
            tooltip: "Lumina sigue guardando los archivos de la app para poder abrirse sin internet en este dispositivo.",
            toast: "En línea. Lumina todavía está preparando la app para abrirse sin conexión.",
            estado: "online-app-syncing"
        };
    }

    if (listoParaOffline) {
        return {
            texto: "Sin conexión: Lumina offline lista",
            tooltip: "Sin conexión. Lumina está usando la app y la biblioteca guardadas en este dispositivo.",
            toast: "Sin conexión. Lumina está funcionando con la app y la biblioteca guardadas.",
            estado: "offline-ready"
        };
    }

    if (appLista && !bibliotecaLista) {
        return {
            texto: "Sin conexión: falta biblioteca guardada",
            tooltip: "La app está guardada, pero faltan Biblia, Catena o Agustín para usar Lumina plenamente sin internet.",
            toast: "Sin conexión. La app abre, pero todavía falta guardar la biblioteca completa.",
            estado: "offline-data-missing"
        };
    }

    if (appParcial) {
        return {
            texto: "Sin conexión: Lumina abierta con caché parcial",
            tooltip: "Lumina está funcionando ahora, pero no pudimos confirmar todos los archivos necesarios para abrirla desde cero sin internet.",
            toast: "Sin conexión. Lumina está funcionando; cuando vuelva internet completará la caché que falte.",
            estado: "offline-partial"
        };
    }

    return {
        texto: "Sin conexión: caché offline no confirmada",
        tooltip: "Sin conexión. Lumina está abierta, pero no pudimos confirmar una copia local completa para próximas aperturas.",
        toast: "Sin conexión. Lumina está abierta; al volver internet revisará y completará la caché offline.",
        estado: "offline-app-missing"
    };
}

function formatearRecursosFaltantesCache(recursos, limite = 3) {
    if (!Array.isArray(recursos) || recursos.length === 0) return '';

    const nombres = recursos
        .map(recurso => String(recurso || '').replace(/^\.\//, ''))
        .filter(Boolean);

    const visibles = nombres.slice(0, limite).join(', ');
    const restantes = nombres.length > limite ? ` y ${nombres.length - limite} más` : '';
    return `${visibles}${restantes}`;
}

function obtenerDetalleDiagnosticoCache(disponibilidad) {
    const detalles = [];
    const faltantesApp = disponibilidad?.app?.faltantes || [];
    const faltantesBiblioteca = disponibilidad?.biblioteca?.faltantes || [];
    const faltantesComplementarios = disponibilidad?.app?.complementariosFaltantes || [];

    if (faltantesApp.length > 0) {
        detalles.push(`app: ${formatearRecursosFaltantesCache(faltantesApp)}`);
    }

    if (!disponibilidad?.biblioteca?.normalizadaDisponible && faltantesBiblioteca.length > 0) {
        detalles.push(`biblioteca: ${formatearRecursosFaltantesCache(faltantesBiblioteca)}`);
    }

    if (!disponibilidad?.appLista && faltantesComplementarios.length > 0) {
        detalles.push(`extras: ${formatearRecursosFaltantesCache(faltantesComplementarios, 2)}`);
    }

    return detalles.join(' | ');
}

async function actualizarIndicadorConexion() {
    const badge = document.getElementById("estado-offline");
    if (!badge) return;

    badge.classList.remove("hidden");
    badge.classList.add("inline-flex");

    const textoEl = badge.querySelector(".header-offline-text");
    const iconoEl = badge.querySelector(".header-offline-icon i");
    if (!textoEl) return;

    const revision = ++revisionIndicadorOffline;
    const disponibilidad = await obtenerDisponibilidadOfflineLumina();
    if (revision !== revisionIndicadorOffline) return;
    const detalle = completarEstadoIndicadorTraducciones(obtenerEstadoIndicadorConexion(disponibilidad), disponibilidad);
    actualizarPanelTraduccionesOffline(disponibilidad.traducciones);
    const diagnosticoCache = obtenerDetalleDiagnosticoCache(disponibilidad);

    textoEl.textContent = detalle.texto;
    badge.dataset.offlineState = detalle.estado;
    badge.dataset.traduccionesOffline = String(disponibilidad.traducciones.disponible);
    badge.dataset.toastMessage = detalle.toast;
    badge.dataset.cacheDetail = diagnosticoCache;
    badge.setAttribute("title", diagnosticoCache ? `${detalle.tooltip} ${diagnosticoCache}` : detalle.tooltip);
    badge.setAttribute("aria-label", detalle.toast);

    if (iconoEl) {
        iconoEl.className = "fas fa-wifi";
    }
}

async function mostrarEstadoOfflineDisponible() {
    await actualizarIndicadorConexion();
}

async function mostrarDetalleEstadoConexion() {
    await actualizarIndicadorConexion();

    const badge = document.getElementById("estado-offline");
    if (!badge) return;

    
    const mensaje = badge.dataset.toastMessage || badge.getAttribute("title");
    const diagnostico = badge.dataset.cacheDetail || '';
    if (badge.dataset.traduccionesOffline !== 'true' && !descargaTraduccionesSolicitada) {
        const aceptado = await confirmarLumina('Traducciones opcionales', mensaje + '\n\n¿Querés guardar las tres ediciones adicionales de los cuatro Evangelios en este dispositivo? Podés seguir usando Lumina sin descargarlas.', { textoConfirmar: 'Descargar', textoCancelar: 'Ahora no' });
        if (aceptado) void solicitarTraduccionesOfflineLumina();
        return;
    }
    if (navigator.onLine && badge.dataset.traduccionesOffline !== 'true') void prepararTraduccionesOfflineLumina();
    if (mensaje) {
        lanzarToast(diagnostico ? `${mensaje} (${diagnostico})` : mensaje);
    }
}

async function registrarServiceWorker() {
    if (!('serviceWorker' in navigator)) {
        console.warn('Service Worker no soportado en este navegador.');
        await actualizarIndicadorConexion();
        return false;
    }

    try {
        const registro = await navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' });
        registroServiceWorkerLumina = registro;
        console.log('Service Worker registrado con scope:', registro.scope);
        await navigator.serviceWorker.ready;

        if (registro.waiting) {
            marcarNuevaVersionLuminaDisponible(true);
        }

        const revisarActualizacion = () => {
            const disponible = Boolean(registro.waiting && navigator.serviceWorker.controller);
            marcarNuevaVersionLuminaDisponible(disponible);
            if (disponible && recargaPendientePorActualizacion) {
                registro.waiting.postMessage({ type: 'SKIP_WAITING' });
            }
        };
        const vigilarActualizacion = (worker) => {
            if (worker) worker.addEventListener('statechange', revisarActualizacion);
            revisarActualizacion();
        };
        registro.addEventListener('updatefound', () => vigilarActualizacion(registro.installing));
        vigilarActualizacion(registro.installing);
        navigator.serviceWorker.addEventListener('controllerchange', () => {
            const recargar = recargaPendientePorActualizacion;
            recargaPendientePorActualizacion = false;
            revisarActualizacion();
            if (recargar) { window.location.reload(); return; }
            void prepararTraduccionesOfflineLumina();
            void actualizarIndicadorConexion();
        });
        let ultimaConsultaActualizacion = 0;
        const comprobarActualizacion = () => {
            revisarActualizacion();
            if (!navigator.onLine || Date.now() - ultimaConsultaActualizacion < 30000) return;
            ultimaConsultaActualizacion = Date.now();
            void registro.update().then(revisarActualizacion).catch(revisarActualizacion);
        };
        window.addEventListener('focus', comprobarActualizacion);
        window.addEventListener('online', comprobarActualizacion);
        document.addEventListener('visibilitychange', () => { if (!document.hidden) comprobarActualizacion(); });
        comprobarActualizacion();

        await mostrarEstadoOfflineDisponible();
        void prepararTraduccionesOfflineLumina();
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') {
                void actualizarIndicadorConexion();
                void prepararTraduccionesOfflineLumina();
            }
        });

        window.addEventListener('online', () => {
            console.log('Conexión restaurada.');
            void prepararTraduccionesOfflineLumina();
            actualizarIndicadorConexion();
        });

        window.addEventListener('offline', () => {
            console.log('Sin conexión. Usando cache.');
            actualizarIndicadorConexion();
        });

        await actualizarIndicadorConexion();

        return true;
    } catch (error) {
        console.error('No se pudo registrar el Service Worker:', error);
        await actualizarIndicadorConexion();
        return false;
    }
}

// --------------------------------------------------------------
// 11. INICIO
// --------------------------------------------------------------
async function iniciarLumina() {
    inicializarIndice();
    poblarSelectoresRapidos();
    mostrarVista('vista-libros');
    actualizarTabsPanelGuardados();
    abrirLibroPendientePortadaRapida();

    await inicializarPersistenciaLumina();
    actualizarEstadoNubeLumina(leerPreferenciaRestaurarNubeLumina() === 'true'
        ? ESTADO_NUBE_LUMINA.pendiente : ESTADO_NUBE_LUMINA.sinSesion);
    document.getElementById('aviso-nueva-version-lumina')?.addEventListener('click', () => actualizarLuminaDesdeAviso());
    actualizarAvisoNuevaVersionLumina();

    cargarFavoritos();
    cargarColeccionesVersiculos();
    cargarLectioDivinaRegistros();
    cargarBusquedasRecientes();
    cargarNotasPersonales();
    cargarLeidos();
    cargarVersiculoInicioGuardado();
    cargarConfiguracionVersiculoInicio();
    actualizarBotonesLeidoLibros();
    actualizarProgresoTestamentosVista();
    actualizarProgresoBibliaVista();

    const diferirInicio = (tarea) => setTimeout(tarea, 6000);

    // Registramos Service Worker para modo sin conexión después de pintar la vista inicial.
    registrarServiceWorker().catch(error => console.warn('Lumina: registro offline:', error));
    diferirInicio(() => actualizarIndicadorConexion());
    diferirInicio(() => inicializarFirebaseLumina({ diferido: true }));
    window.addEventListener('online', reanudarNubeLumina);
    // Al volver a una pestaña abierta, recuperar cambios de otros equipos.
    // No consultar en cada foco ni mantener un sondeo continuo de Firestore.
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && usuarioFirebaseLumina &&
            Date.now() - ultimaSincronizacionNubeLumina >= 60000) reanudarNubeLumina();
    });
    window.addEventListener('offline', () => {
        if (usuarioFirebaseLumina || leerPreferenciaRestaurarNubeLumina() === 'true') {
            actualizarEstadoNubeLumina(ESTADO_NUBE_LUMINA.pendiente);
        }
    });

    initSettingsMenu();
    aplicarModoDesierto(leerPersistencia(CLAVE_MODO_DESIERTO) === 'true', { guardar: false });
    aplicarTextoCorrido(leerPersistencia(CLAVE_TEXTO_CORRIDO) === 'true', { guardar: false });
    actualizarBotonPdfLectioSegunDispositivo();
    await procesarEnlaceCompartidoLumina();

    const toggle = document.getElementById('toggle-concordancia');
    const saved = leerPersistencia(CLAVE_CONCORDANCIA);
    if (saved === 'true') {
        toggle.checked = true;
        concordanciaActiva = true;
    }
    toggle.addEventListener('change', async () => {
        if (!await asegurarBibliaCargada({
            mostrar: false,
            mensaje: 'Cargando la Palabra para activar concordancias...'
        })) {
            toggle.checked = false;
            concordanciaActiva = false;
            return;
        }
        concordanciaActiva = toggle.checked;
        escribirPersistencia(CLAVE_CONCORDANCIA, String(concordanciaActiva));
        refrescarConcordanciaVistaActual();
    });

    document.getElementById('btn-favoritos').addEventListener('click', () => abrirPanelGuardados());
    document.getElementById('btn-nube-lumina')?.addEventListener('click', () => abrirAjustesNubeLumina());
    document.getElementById('estado-offline')?.addEventListener('click', () => mostrarDetalleEstadoConexion());
    document.getElementById('tab-guardados-favoritos')?.addEventListener('click', () => mostrarPanelFavoritos());
    document.getElementById('tab-guardados-pasajes')?.addEventListener('click', () => mostrarPanelPasajes());
    document.getElementById('tab-guardados-colecciones')?.addEventListener('click', () => mostrarPanelColecciones(coleccionAbiertaPanelId));
    document.getElementById('btn-crear-coleccion-modal')?.addEventListener('click', () => crearColeccionDesdeModal());
    document.getElementById('input-nueva-coleccion')?.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            crearColeccionDesdeModal();
        }
    });
    document.getElementById('selector-lectio-libro')?.addEventListener('change', (event) => {
        const libro = event.target.value;
        const capitulo = obtenerListaCapitulos(libro)[0];
        const versiculos = obtenerVersiculosLeiblesCapitulo(libro, capitulo);
        aplicarSeleccionLectio(libro, capitulo, versiculos[0] || 1, versiculos[Math.min(versiculos.length - 1, 4)] || (versiculos[0] || 1));
    });
    document.getElementById('selector-lectio-capitulo')?.addEventListener('change', (event) => {
        const libro = document.getElementById('selector-lectio-libro')?.value || '';
        const capitulo = Number(event.target.value);
        const versiculos = obtenerVersiculosLeiblesCapitulo(libro, capitulo);
        aplicarSeleccionLectio(libro, capitulo, versiculos[0] || 1, versiculos[Math.min(versiculos.length - 1, 4)] || (versiculos[0] || 1));
    });
    document.getElementById('selector-lectio-desde')?.addEventListener('change', () => {
        const { libro, capitulo, desde, hasta } = obtenerSeleccionLectioActual();
        poblarSelectoresLectioVersiculos(libro, capitulo, desde, hasta);
        actualizarAyudaPasajeLectio();
    });
    document.getElementById('selector-lectio-hasta')?.addEventListener('change', () => actualizarAyudaPasajeLectio());
    document.getElementById('btn-abrir-pasaje-lectio')?.addEventListener('click', () => renderizarPasajeLectioSeleccionado());
    document.getElementById('btn-escuchar-pasaje-lectio')?.addEventListener('click', (event) => escucharPasajeLectio(event.currentTarget));
    document.getElementById('btn-guardar-lectio')?.addEventListener('click', () => guardarLectioActual());
    document.getElementById('btn-compartir-lectio-pdf')?.addEventListener('click', () => exportarLectioComoPDF());
    document.getElementById('btn-compartir-lectio-link')?.addEventListener('click', () => abrirModalCompartirLectioActual());
    for (const id of camposBorradorLectio) document.getElementById('lectio-'+id)?.addEventListener('input',conservarLectio);
    for (const id of ['libro','capitulo','desde','hasta']) document.getElementById('selector-lectio-'+id)?.addEventListener('change', () => {
        if (borradorLocalLumina(claveBorradorLectio())) conservarLectio();
    });
    document.getElementById('btn-nueva-lectio')?.addEventListener('click', async () => {
        if (!lectioRegistroActivoId && borradorLocalLumina(claveBorradorLectio())) {
            if (!await confirmarLumina('Nueva Lectio','¿Descartar el borrador de esta Lectio?')) return;
            borradorLocalLumina(claveBorradorLectio(),null);
        }
        limpiarHojaLectio(true);
        recuperarLectio();
    });
    document.getElementById('btn-lectio-usar-contexto')?.addEventListener('click', () => usarContextoActualEnLectio());
    document.addEventListener('click', () => cerrarMenusAccionesVersiculo());
    document.getElementById('scroll-versiculos')?.addEventListener('scroll', () => cerrarMenusAccionesVersiculo());
    window.addEventListener('resize', () => cerrarMenusAccionesVersiculo());

    const busquedaInput = document.getElementById('busqueda-input');
    const busquedaInputMovil = document.getElementById('busqueda-input-movil');
    const busquedaPanelInput = document.getElementById('busqueda-panel-input');
    const filtroLibroBusquedaSelect = document.getElementById('busqueda-filtro-libro');
    const filtroLibroFavoritosSelect = document.getElementById('favoritos-filtro-libro');
    const btnBuscarMovil = document.getElementById('btn-buscar-movil');
    const btnEjecutarBusquedaMovil = document.getElementById('btn-ejecutar-busqueda-movil');
    const btnEjecutarBusquedaPanel = document.getElementById('btn-ejecutar-busqueda-panel');
    const btnLimpiarBusquedaMovil = document.getElementById('btn-limpiar-busqueda-movil');
    const btnLimpiarPanelBusqueda = document.getElementById('btn-limpiar-panel-busqueda');
    const btnLimpiarFiltroFavoritos = document.getElementById('btn-limpiar-filtro-favoritos');
    const btnCompartirImportableQr = document.getElementById('btn-compartir-importable-qr');
    const btnCompartirImportableEnlace = document.getElementById('btn-compartir-importable-enlace');
    const btnCopiarCompartirImportable = document.getElementById('btn-copiar-compartir-importable');
    const btnCompartirImportableEnlaceQr = document.getElementById('btn-compartir-importable-enlace-qr');

    poblarSelectorFiltroLibroBusqueda();
    poblarSelectorFiltroLibroFavoritos();

    const realizarBusqueda = (terminoPreferido = '') => {
        filtroLibroBusquedaActual = normalizarFiltroLibroBusqueda(filtroLibroBusquedaSelect?.value || filtroLibroBusquedaActual);
        sincronizarSelectorFiltroLibroBusqueda();
        const termino = normalizarTerminoBusqueda(terminoPreferido || obtenerTerminoBusquedaActual());
        mostrarResultadosBusqueda(termino);
    };

    [busquedaInput, busquedaInputMovil, busquedaPanelInput].forEach(input => {
        if (!input) return;

        input.addEventListener('input', (event) => {
            sincronizarInputsBusqueda(event.target.value, event.target);
        });

        input.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                event.preventDefault();
                realizarBusqueda(event.target.value);
            }
        });
    });

    if (btnBuscarMovil) {
        btnBuscarMovil.addEventListener('click', () => mostrarBuscadorMovil());
    }

    if (btnEjecutarBusquedaMovil) {
        btnEjecutarBusquedaMovil.addEventListener('click', () => realizarBusqueda(busquedaInputMovil?.value));
    }

    if (btnEjecutarBusquedaPanel) {
        btnEjecutarBusquedaPanel.addEventListener('click', () => realizarBusqueda(busquedaPanelInput?.value));
    }

    if (filtroLibroBusquedaSelect) {
        filtroLibroBusquedaSelect.addEventListener('change', (event) => {
            filtroLibroBusquedaActual = normalizarFiltroLibroBusqueda(event.target.value);
            sincronizarSelectorFiltroLibroBusqueda();
            realizarBusqueda();
        });
    }

    if (filtroLibroFavoritosSelect) {
        filtroLibroFavoritosSelect.addEventListener('change', (event) => {
            filtroLibroFavoritosActual = normalizarFiltroLibroBusqueda(event.target.value);
            sincronizarSelectorFiltroLibroFavoritos();
            renderizarPanelFavoritosGuardados();
        });
    }

    if (btnLimpiarBusquedaMovil) {
        btnLimpiarBusquedaMovil.addEventListener('click', () => {
            limpiarBusqueda();
            if (busquedaInputMovil) busquedaInputMovil.focus();
        });
    }

    if (btnLimpiarPanelBusqueda) {
        btnLimpiarPanelBusqueda.addEventListener('click', () => {
            limpiarBusqueda();
            if (busquedaPanelInput) busquedaPanelInput.focus();
        });
    }

    if (btnLimpiarFiltroFavoritos) {
        btnLimpiarFiltroFavoritos.addEventListener('click', () => {
            limpiarFiltroFavoritos();
            if (filtroLibroFavoritosSelect) filtroLibroFavoritosSelect.focus();
        });
    }

    btnCompartirImportableQr?.addEventListener('click', () => mostrarQrCompartirImportableLumina());
    btnCompartirImportableEnlace?.addEventListener('click', () => compartirEnlaceDesdeModalImportableLumina(true));
    btnCopiarCompartirImportable?.addEventListener('click', () => copiarEnlaceDesdeModalImportableLumina());
    btnCompartirImportableEnlaceQr?.addEventListener('click', () => compartirEnlaceDesdeModalImportableLumina(false));

    const contenedorBusqueda = document.getElementById('contenido-busqueda');
    if (contenedorBusqueda) {
        actualizarVistaBusquedaSinResultados('', filtroLibroBusquedaActual);
    }
    const contadorBusqueda = document.getElementById('contador-busqueda');
    if (contadorBusqueda) {
        contadorBusqueda.textContent = obtenerTextoContadorBusqueda('', 0, filtroLibroBusquedaActual);
    }
    actualizarEstadoControlesBusqueda();
    inicializarControlesVersiculoInicio();

    const observer = setInterval(() => {
        if (datosBibliaCargados && indiceBusqueda.length === 0) {
            construirIndiceBusqueda();
            clearInterval(observer);
        }
    }, 500);

    verificarBienvenida();
    intentarMostrarVersiculoInicio();
    inicializarTiradorPanelBusqueda();
    inicializarGestosPanelesLaterales();
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            versiculoInicioPendienteTrasBienvenida = false;
            cerrarModalBienvenida(false);
            cerrarModalVersiculoInicio();
            cerrarModalColecciones();
            cerrarModalRespaldoLumina();
            cerrarModalCompartirVersiculo();
            cerrarModalCompartirImportableLumina();
            cerrarMenusAccionesVersiculo();
            cerrarPanelLumina();
            cerrarPanelActivoLateral();
        }
    });


    // Listener para voces en m?viles (pueden cargarse de forma as?ncrona)
    if (navegadorSoportaLectura()) {
        window.speechSynthesis.getVoices();
        sincronizarVozEspanol();
        registrarActualizacionVocesLectura();
    }
}

function iniciarLuminaCuandoDomEsteListo() {
    if (window.luminaInicioPromise) return window.luminaInicioPromise;

    window.luminaInicioPromise = iniciarLumina().catch(error => {
        console.error('No se pudo iniciar Lumina:', error);
    });

    return window.luminaInicioPromise;
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciarLuminaCuandoDomEsteListo, { once: true });
} else {
    iniciarLuminaCuandoDomEsteListo();
}

// 1. Abre el modal y genera el QR
async function abrirModalCompartir() {
    const modal = document.getElementById('modal-compartir');
    const contenedorQR = document.getElementById('contenedor-qr');

    // Mostramos el modal
    modal.classList.remove('hidden');

    // Solo generamos el QR si está vacío (para no dibujarlo 20 veces)
    if (contenedorQR.innerHTML === "") {
        const qrListo = await cargarGeneradorQrLumina();
        if (!qrListo) {
            contenedorQR.textContent = 'No se pudo cargar el código QR.';
            return;
        }

        new QRCode(contenedorQR, {
            text: "https://nachomartinez1996.github.io/Lumina/",
            width: 200,
            height: 200,
            colorDark: "#000000",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H // Alta corrección para que se lea fácil
        });
    }
}

// 2. Cierra el modal
function cerrarModalCompartir() {
    document.getElementById('modal-compartir').classList.add('hidden');
}

const enlaceAplicacionLumina = 'https://nachomartinez1996.github.io/Lumina/';
const invitacionLumina = 'Estoy leyendo la Palabra con los comentarios de los Padres de la Iglesia. ¡Te invito a descubrir Lumina!';
async function copiarInvitacionLumina(conTexto) {
    const valor = (conTexto ? invitacionLumina+'\n' : '') + enlaceAplicacionLumina;
    const estado = document.getElementById('estado-invitacion');
    try {
        await navigator.clipboard.writeText(valor);
        estado.textContent = conTexto ? 'Mensaje y enlace copiados.' : 'Enlace copiado.';
    } catch {
        estado.textContent = 'Copiá manualmente el texto seleccionado.';
        const campo = document.createElement('textarea');
        campo.readOnly = true;
        campo.value = valor;
        campo.setAttribute('aria-label','Texto para copiar');
        estado.append(campo);
        campo.focus();
        campo.select();
    }
}
async function compartirEnlaceLumina() {
    if (!navigator.share) return copiarInvitacionLumina(true);
    try {
        await navigator.share({title:'Lumina', text:invitacionLumina, url:enlaceAplicacionLumina});
    } catch (error) {
        if (error.name !== 'AbortError') await copiarInvitacionLumina(true);
    }
}
// ========== FUNCIONES PARA RESALTAR VERSÍCULOS EN REPRODUCCIÓN ==========
function resaltarVersiculo(libro, capitulo, versiculo) {
    if (
        versiculoActualEnLectura &&
        versiculoActualEnLectura.libro === libro &&
        versiculoActualEnLectura.capitulo === capitulo &&
        versiculoActualEnLectura.versiculo === versiculo
    ) {
        return;
    }

    // Limpiar resaltado anterior
    limpiarResaltadoVersiculo();

    // Crear ID para la tarjeta del versículo
    const verseId = `verse_${libro}_${capitulo}_${versiculo}`;
    const verseCard = document.getElementById(verseId);

    if (verseCard) {
        verseCard.classList.add('verse-card-leyendo');
        versiculoActualEnLectura = { libro, capitulo, versiculo };

        asegurarVersiculoVisible(verseCard);
    } else {
        console.warn(`Tarjeta de versículo no encontrada: ${verseId}`);
    }
}

function limpiarResaltadoVersiculo() {
    if (versiculoActualEnLectura) {
        const { libro, capitulo, versiculo } = versiculoActualEnLectura;
        const verseActual = document.getElementById(`verse_${libro}_${capitulo}_${versiculo}`);
        if (verseActual) {
            verseActual.classList.remove('verse-card-leyendo');
        }
    } else {
        document.querySelectorAll('.verse-card-leyendo').forEach(card => {
            card.classList.remove('verse-card-leyendo');
        });
    }
    versiculoActualEnLectura = null;
}

function asegurarVersiculoVisible(verseCard) {
    const contenedor = document.getElementById('scroll-versiculos');
    if (!contenedor || !verseCard) return;

    const margen = 24;
    const rectVersiculo = verseCard.getBoundingClientRect();
    const rectContenedor = contenedor.getBoundingClientRect();
    const estaFueraPorArriba = rectVersiculo.top < rectContenedor.top + margen;
    const estaFueraPorAbajo = rectVersiculo.bottom > rectContenedor.bottom - margen;

    if (estaFueraPorArriba || estaFueraPorAbajo) {
        verseCard.scrollIntoView({ behavior: 'auto', block: 'nearest' });
    }
}

function construirListaVersiculosCapitulo(libro, capitulo) {
    const versiculosObj = bibleContent[libro]?.[capitulo] || {};
    const numerosVersiculos = obtenerVersiculosNarrablesCapitulo(libro, capitulo);

    listaVersiculosEnCapitulo = numerosVersiculos.map(v => ({
        libro,
        capitulo,
        versiculo: v,
        texto: versiculosObj[v]
    }));

    return listaVersiculosEnCapitulo;
}

// Función para construir lista de todos los versículos de un libro
function construirListaVersiculosLibro(libroNombre) {
    const libroContenido = bibleContent[libroNombre];
    if (!libroContenido) return [];

    const listaCompleta = [];
    const capitulosSorted = Object.keys(libroContenido).map(Number).sort((a, b) => a - b);

    capitulosSorted.forEach(capitulo => {
        const versiculosObj = libroContenido[capitulo];
        const numerosVersiculos = obtenerVersiculosNarrablesCapitulo(libroNombre, capitulo);

        numerosVersiculos.forEach(v => {
            listaCompleta.push({
                libro: libroNombre,
                capitulo,
                versiculo: v,
                texto: versiculosObj[v]
            });
        });
    });

    return listaCompleta;
}

function construirSecuenciaLecturaLibro(libroNombre) {
    const libroContenido = bibleContent[libroNombre];
    if (!libroContenido) return [];

    const secuencia = [];
    const capitulosSorted = Object.keys(libroContenido).map(Number).sort((a, b) => a - b);

    capitulosSorted.forEach(capitulo => {
        const versiculos = construirListaVersiculosCapitulo(libroNombre, capitulo);
        if (versiculos.length === 0) return;

        secuencia.push({ texto: `Capítulo ${capitulo}.` });
        versiculos.forEach(versiculo => secuencia.push(versiculo));
    });

    return secuencia;
}

function refrescarEstadoLecturaTrasCambio(libro) {
    actualizarBotonesLeidoLibros();
    actualizarBotonesLeidoVistaLectura();
    actualizarProgresoCapituloVista();
    actualizarProgresoLibroVista();
    actualizarProgresoTestamentosVista();
    actualizarProgresoBibliaVista();
    actualizarBotonesReproduccionListas();

    if (estaVistaVisible('vista-capitulos') && libroActual === libro) {
        abrirCapitulos(libro, obtenerCantidadCapitulos(libro));
    }
}

function toggleLeidoVersiculo(libro, capitulo, versiculo) {
    if (!esVersiculoLeible(versiculo)) {
        lanzarToast('Esta entrada no cuenta como versículo leído');
        return;
    }

    const libroCompletoAntes = estaLibroLeido(libro);
    const clave = claveLeidoVersiculo(libro, capitulo, versiculo);
    const marcado = !leidos.has(clave);

    if (marcado) leidos.add(clave);
    else leidos.delete(clave);

    guardarLeidos();
    refrescarEstadoLecturaTrasCambio(libro);
    actualizarBotonLeido(`read_${libro}_${capitulo}_${versiculo}`, marcado, 'Marcar como no leído', 'Marcar como leído');
    lanzarToast(marcado ? 'Versículo marcado como leído' : 'Versículo marcado como no leído');
    verificarCelebracionLibroCompleto(libro, libroCompletoAntes);
}

function toggleLeidoCapitulo(libro, capitulo) {
    const libroCompletoAntes = estaLibroLeido(libro);
    const marcado = !estaCapituloLeido(libro, capitulo);

    marcarCapituloLeido(libro, capitulo, marcado);
    guardarLeidos();
    refrescarEstadoLecturaTrasCambio(libro);
    lanzarToast(marcado ? 'Capítulo marcado como leído' : 'Capítulo marcado como no leído');
    verificarCelebracionLibroCompleto(libro, libroCompletoAntes);
}

function toggleLeidoLibro(libro) {
    const libroCompletoAntes = estaLibroLeido(libro);
    const marcado = !libroCompletoAntes;

    marcarLibroLeido(libro, marcado);
    guardarLeidos();
    refrescarEstadoLecturaTrasCambio(libro);

    if (!estaVistaVisible('vista-capitulos') || libroActual !== libro) {
        inicializarIndice();
    }

    lanzarToast(marcado ? 'Libro marcado como leído' : 'Libro marcado como no leído');
    verificarCelebracionLibroCompleto(libro, libroCompletoAntes);
}

function obtenerResumenCategoriaRespaldo(categoria, mapa, categoriasExplicitas = []) {
    const clavesPresentes = categoria.claves.filter(clave => mapa.has(clave));
    const categoriaExplicita = Array.isArray(categoriasExplicitas) && categoriasExplicitas.includes(categoria.id);

    if (clavesPresentes.length === 0) {
        return categoriaExplicita
            ? 'Esta categoría viene vacía en este respaldo.'
            : 'Sin datos guardados por ahora.';
    }

    try {
        switch (categoria.id) {
            case 'progreso': {
                const items = JSON.parse(mapa.get(CLAVE_LEIDOS) || '[]');
                return `${Array.isArray(items) ? items.length : 0} marca${Array.isArray(items) && items.length === 1 ? '' : 's'} de lectura.`;
            }
            case 'notas': {
                const notas = JSON.parse(mapa.get(CLAVE_NOTAS) || '{}');
                const total = Object.values(notas).reduce((acumulado, item) => acumulado + (Array.isArray(item) ? item.length : 0), 0);
                return `${total} nota${total === 1 ? '' : 's'} personal${total === 1 ? '' : 'es'}.`;
            }
            case 'favoritos': {
                const items = JSON.parse(mapa.get(CLAVE_FAVORITOS) || '[]');
                return `${Array.isArray(items) ? items.length : 0} favorito${Array.isArray(items) && items.length === 1 ? '' : 's'}.`;
            }
            case 'colecciones': {
                const items = JSON.parse(mapa.get(CLAVE_COLECCIONES_VERSICULOS) || '[]');
                return `${Array.isArray(items) ? items.length : 0} colección${Array.isArray(items) && items.length === 1 ? '' : 'es'} temática${Array.isArray(items) && items.length === 1 ? '' : 's'}.`;
            }
            case 'lectio': {
                const items = JSON.parse(mapa.get(CLAVE_LECTIO_DIVINA) || '[]');
                return `${Array.isArray(items) ? items.length : 0} Lectio${Array.isArray(items) && items.length === 1 ? '' : 's'} guardada${Array.isArray(items) && items.length === 1 ? '' : 's'}.`;
            }
            case 'busquedas': {
                const items = JSON.parse(mapa.get(CLAVE_BUSQUEDAS_RECIENTES) || '[]');
                return `${Array.isArray(items) ? items.length : 0} búsqueda${Array.isArray(items) && items.length === 1 ? '' : 's'} reciente${Array.isArray(items) && items.length === 1 ? '' : 's'}.`;
            }
            case 'preferencias':
                return `${clavesPresentes.length} ajuste${clavesPresentes.length === 1 ? '' : 's'} personal${clavesPresentes.length === 1 ? '' : 'es'}.`;
            default:
                return categoria.descripcion;
        }
    } catch (_) {
        return categoria.descripcion;
    }
}

function obtenerDatosBackupLumina(categoriasSeleccionadas) {
    const mapaActual = obtenerMapaPersistenciaLuminaActual();
    const clavesSeleccionadas = new Set(obtenerClavesCategoriasRespaldo(categoriasSeleccionadas));
    const data = {};

    mapaActual.forEach((valor, clave) => {
        if (clavesSeleccionadas.has(clave)) {
            data[clave] = valor;
        }
    });

    return {
        app: 'Lumina',
        format: 'lumina-backup',
        version: VERSION_RESPALDO_LUMINA,
        exportedAt: new Date().toISOString(),
        storage: persistenciaLuminaUsaFallbackLocal ? 'localStorage-fallback' : 'indexeddb',
        categories: categoriasSeleccionadas,
        data
    };
}

function validarEntradaRespaldoLumina(clave, valor) {
    if (typeof valor !== 'string') return false;
    const objeto = v => v && typeof v === 'object' && !Array.isArray(v);
    const texto = v => typeof v === 'string' && v.trim().length > 0;
    const lista = validar => {
        const items = JSON.parse(valor);
        return Array.isArray(items) && items.every(validar);
    };
    switch (clave) {
        case CLAVE_LEIDOS:
        case CLAVE_FAVORITOS: return lista(texto);
        case CLAVE_NOTAS: {
            const notas = JSON.parse(valor);
            return objeto(notas) && Object.entries(notas).every(([id,grupo]) =>
                id === META_NOTAS_ELIMINADAS
                    ? objeto(grupo) && Object.values(grupo).every(ids => Array.isArray(ids) && ids.every(texto))
                    : !Object.hasOwn(Object.prototype,id) && Array.isArray(grupo) &&
                        grupo.every(n => texto(n) || (objeto(n) && texto(n.texto))));
        }
        case CLAVE_COLECCIONES_VERSICULOS:
            return lista(c => objeto(c) && texto(c.nombre) && Array.isArray(c.versiculos) &&
                c.versiculos.every(v => normalizarEntradaColeccionVersiculos(v)));
        case CLAVE_PASAJES_GUARDADOS: return lista(p => texto(p?.libro) && normalizarPasajeGuardado(p));
        case CLAVE_LECTIO_DIVINA: return lista(l => texto(l?.libro) && normalizarRegistroLectioDivina(l));
        case CLAVE_BUSQUEDAS_RECIENTES: return lista(b => texto(b?.termino || b?.texto || b?.query));
        case CLAVE_ULTIMA_COLECCION_VERSICULOS: return texto(valor);
        case CLAVE_LEIDOS_RESET_AT: return Number.isFinite(Date.parse(valor));
        case CLAVE_CONTADOR_CELEBRACION_BIBLIA: return /^\d+$/.test(valor);
        case CLAVE_VELOCIDAD_LECTURA: return Number.isFinite(Number(valor)) && Number(valor) > 0;
        case CLAVE_VERSICULO_INICIO:
        case CLAVE_CONFIG_VERSICULO_INICIO:
        case CLAVE_CONTINUAR_LECTURA: return objeto(JSON.parse(valor));
        case CLAVE_DARKMODE: return ['true','false','system'].includes(valor);
        case CLAVE_CONCORDANCIA:
        case CLAVE_MODO_DESIERTO:
        case CLAVE_TEXTO_CORRIDO:
        case CLAVE_BIENVENIDA:
        case CLAVE_EVENTO_BIBLIA_COMPLETA: return ['true','false'].includes(valor);
        default: return false;
    }
}

function extraerDatosRespaldoLumina(payload) {
    const valido = v => v && typeof v === 'object' && !Array.isArray(v);
    if (!valido(payload)) throw new Error('Formato inválido');
    const moderno = 'format' in payload || 'app' in payload;
    const data = moderno ? payload.data : payload;
    if (!valido(data) || (moderno && (
        (payload.format !== undefined && payload.format !== 'lumina-backup') ||
        (payload.app !== undefined && payload.app !== 'Lumina') ||
        ![1, VERSION_RESPALDO_LUMINA].includes(payload.version ?? 1)
    ))) throw new Error('Formato o versión incompatible');
    const categoriasExplicitas = moderno ? payload.categories ?? [] : [];
    if (!Array.isArray(categoriasExplicitas) || !categoriasExplicitas.every(obtenerDefinicionCategoriaRespaldo)) {
        throw new Error('Categorías inválidas');
    }
    const permitidas = new Set(obtenerClavesCategoriasRespaldo(categoriasExplicitas.length
        ? categoriasExplicitas : CATEGORIAS_RESPALDO_LUMINA.map(c => c.id)));
    const mapa = new Map();
    for (const [clave,valor] of Object.entries(data)) {
        // Las copias antiguas incluían preferencias del dispositivo. Nunca se importan.
        if (!moderno && !permitidas.has(clave)) continue;
        if (!permitidas.has(clave) || !validarEntradaRespaldoLumina(clave,valor)) {
            throw new Error('Datos de respaldo inválidos');
        }
        mapa.set(clave,valor);
    }
    // Una categoría declarada pero ausente no puede borrar datos locales.
    const categoriasDisponibles = obtenerCategoriasRespaldoPresentesEnMapa(mapa);
    if (!categoriasDisponibles.length) throw new Error('Sin categorías válidas');
    return {mapa, categoriasDisponibles, categoriasExplicitas, nombreApp:'Lumina'};
}

function descargarBackupLumina(jsonBackup, nombreArchivo = null) {
    const blob = new Blob([jsonBackup], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement('a');
    const fecha = new Date().toISOString().slice(0, 10);

    enlace.href = url;
    enlace.download = nombreArchivo || `lumina_backup_${fecha}.json`;
    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function actualizarEstadoAccionModalRespaldoLumina() {
    const botonPrincipal = document.getElementById('btn-confirmar-respaldo-lumina');
    const botonTodo = document.getElementById('btn-respaldo-marcar-todo');
    const botonNada = document.getElementById('btn-respaldo-limpiar');
    const botonFusionar = document.getElementById('btn-importacion-fusionar-lumina');
    const botonReemplazar = document.getElementById('btn-importacion-reemplazar-lumina');
    if (!botonPrincipal || !contextoModalRespaldoLumina) return;

    const cantidadSeleccionadas = contextoModalRespaldoLumina.categoriasSeleccionadas.size;
    const deshabilitado = accionRespaldoLuminaEnCurso || cantidadSeleccionadas === 0;

    botonPrincipal.disabled = deshabilitado;
    botonPrincipal.classList.toggle('opacity-60', deshabilitado);
    botonPrincipal.classList.toggle('cursor-not-allowed', deshabilitado);

    [botonTodo, botonNada, botonFusionar, botonReemplazar].forEach(boton => {
        if (!boton) return;
        boton.disabled = accionRespaldoLuminaEnCurso;
        boton.classList.toggle('opacity-60', accionRespaldoLuminaEnCurso);
    });
}

function renderizarModalRespaldoLumina() {
    const modal = document.getElementById('modal-respaldo-lumina');
    const etiqueta = document.getElementById('respaldo-lumina-etiqueta');
    const titulo = document.getElementById('respaldo-lumina-titulo');
    const subtitulo = document.getElementById('respaldo-lumina-subtitulo');
    const detalle = document.getElementById('respaldo-lumina-detalle');
    const lista = document.getElementById('lista-categorias-respaldo-lumina');
    const botonPrincipal = document.getElementById('btn-confirmar-respaldo-lumina');
    const botonTodo = document.getElementById('btn-respaldo-marcar-todo');
    const botonNada = document.getElementById('btn-respaldo-limpiar');
    const bloqueModoImportacion = document.getElementById('bloque-modo-importacion-respaldo-lumina');
    const botonFusionar = document.getElementById('btn-importacion-fusionar-lumina');
    const botonReemplazar = document.getElementById('btn-importacion-reemplazar-lumina');

    if (!modal || !etiqueta || !titulo || !subtitulo || !detalle || !lista || !botonPrincipal || !contextoModalRespaldoLumina) {
        return;
    }

    const esExportacion = contextoModalRespaldoLumina.modo === 'exportar';
    const estrategiaImportacion = contextoModalRespaldoLumina.estrategiaImportacion === 'reemplazar'
        ? 'reemplazar'
        : 'fusionar';
    const categoriasRender = esExportacion
        ? CATEGORIAS_RESPALDO_LUMINA.map(categoria => categoria.id)
        : contextoModalRespaldoLumina.categoriasDisponibles;

    etiqueta.textContent = esExportacion ? 'Respaldo' : 'Restauración';
    titulo.textContent = esExportacion ? 'Elegí qué querés exportar' : 'Elegí qué querés restaurar';
    subtitulo.textContent = esExportacion
        ? 'Podés guardar solo las partes de Lumina que te importan hoy.'
        : 'Podés fusionar el archivo con este dispositivo o reemplazar las categorías marcadas.';
    detalle.textContent = esExportacion
        ? 'El respaldo nuevo se guarda como archivo JSON estructurado y sigue siendo legible por Lumina.'
        : (estrategiaImportacion === 'reemplazar'
            ? `Archivo cargado: ${contextoModalRespaldoLumina.archivoNombre || 'respaldo externo'}. Reemplazar borra en este dispositivo las categorías marcadas y carga las del archivo.`
            : `Archivo cargado: ${contextoModalRespaldoLumina.archivoNombre || 'respaldo externo'}. Fusionar suma datos compatibles y conserva tus ajustes locales cuando hay conflicto.`);
    botonPrincipal.textContent = esExportacion
        ? 'Exportar selección'
        : (estrategiaImportacion === 'reemplazar' ? 'Reemplazar selección' : 'Fusionar selección');

    if (bloqueModoImportacion) {
        bloqueModoImportacion.classList.toggle('hidden', esExportacion);
    }

    [
        [botonFusionar, 'fusionar'],
        [botonReemplazar, 'reemplazar']
    ].forEach(([boton, estrategia]) => {
        if (!boton) return;
        const activo = estrategiaImportacion === estrategia;
        boton.classList.toggle('respaldo-import-mode-option-active', activo);
        boton.setAttribute('aria-pressed', String(activo));
        boton.onclick = () => cambiarEstrategiaImportacionRespaldoLumina(estrategia);
    });

    lista.innerHTML = '';

    categoriasRender.forEach(id => {
        const categoria = obtenerDefinicionCategoriaRespaldo(id);
        if (!categoria) return;

        const disponible = esExportacion
            ? contextoModalRespaldoLumina.categoriasDisponibles.includes(id)
            : true;
        const seleccionada = contextoModalRespaldoLumina.categoriasSeleccionadas.has(id);

        const item = document.createElement('label');
        item.className = `flex items-start gap-3 rounded-2xl border px-4 py-4 transition ${disponible ? 'border-oro/20 bg-white/80 dark:bg-gray-800/60' : 'border-gray-200/70 bg-gray-100/70 dark:bg-gray-900/40 opacity-70'}`;

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'mt-1 h-4 w-4';
        checkbox.style.accentColor = '#b8860b';
        checkbox.checked = seleccionada;
        checkbox.disabled = !disponible || accionRespaldoLuminaEnCurso;
        checkbox.addEventListener('change', () => {
            if (!contextoModalRespaldoLumina) return;
            if (checkbox.checked) {
                contextoModalRespaldoLumina.categoriasSeleccionadas.add(id);
            } else {
                contextoModalRespaldoLumina.categoriasSeleccionadas.delete(id);
            }
            actualizarEstadoAccionModalRespaldoLumina();
        });

        const copy = document.createElement('div');
        copy.className = 'min-w-0 flex-1';
        copy.innerHTML = `
            <div class="flex flex-wrap items-center gap-2">
                <strong class="text-gray-900 dark:text-gray-100">${escapeHtml(categoria.titulo)}</strong>
                ${!disponible ? '<span class="text-[11px] uppercase tracking-wide text-gray-500 dark:text-gray-400">Sin datos</span>' : ''}
            </div>
            <p class="mt-1 text-sm text-gray-600 dark:text-gray-300">${escapeHtml(categoria.descripcion)}</p>
            <p class="mt-2 text-xs uppercase tracking-[0.18em] text-oro">${escapeHtml(obtenerResumenCategoriaRespaldo(categoria, contextoModalRespaldoLumina.mapa, contextoModalRespaldoLumina.categoriasExplicitas))}</p>
        `;

        item.appendChild(checkbox);
        item.appendChild(copy);
        lista.appendChild(item);
    });

    botonPrincipal.onclick = () => ejecutarAccionModalRespaldoLumina();
    botonTodo.onclick = () => seleccionarCategoriasRespaldoLumina(true);
    botonNada.onclick = () => seleccionarCategoriasRespaldoLumina(false);

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    actualizarEstadoAccionModalRespaldoLumina();
}

function cerrarModalRespaldoLumina() {
    const modal = document.getElementById('modal-respaldo-lumina');
    if (!modal) return;

    modal.classList.add('hidden');
    modal.classList.remove('flex');
    contextoModalRespaldoLumina = null;
    accionRespaldoLuminaEnCurso = false;
}

function seleccionarCategoriasRespaldoLumina(marcarTodo) {
    if (!contextoModalRespaldoLumina) return;

    const disponibles = contextoModalRespaldoLumina.categoriasDisponibles;
    contextoModalRespaldoLumina.categoriasSeleccionadas = marcarTodo
        ? new Set(disponibles)
        : new Set();

    renderizarModalRespaldoLumina();
}

function cambiarEstrategiaImportacionRespaldoLumina(estrategia) {
    if (!contextoModalRespaldoLumina || contextoModalRespaldoLumina.modo !== 'importar') return;

    contextoModalRespaldoLumina.estrategiaImportacion = estrategia === 'reemplazar'
        ? 'reemplazar'
        : 'fusionar';

    renderizarModalRespaldoLumina();
}

async function ejecutarExportacionRespaldoLumina(categoriasSeleccionadas) {
    const backup = obtenerDatosBackupLumina(categoriasSeleccionadas);
    const jsonBackup = JSON.stringify(backup, null, 2);
    const fecha = new Date().toISOString().slice(0, 10);
    const nombreArchivo = `lumina_backup_${fecha}.json`;

    if (navigator.share) {
        try {
            const archivo = new File([jsonBackup], nombreArchivo, { type: 'application/json' });

            if (navigator.canShare && navigator.canShare({ files: [archivo] })) {
                await navigator.share({
                    title: 'Mi respaldo de Lumina',
                    text: 'Copia de seguridad de mis datos de Lumina.',
                    files: [archivo]
                });
                lanzarToast('Respaldo de Lumina listo para compartir');
                return true;
            }
        } catch (error) {
            if (error && error.name === 'AbortError') {
                return false;
            }
            console.log('Error al compartir respaldo:', error);
        }
    }

    descargarBackupLumina(jsonBackup, nombreArchivo);
    lanzarToast('Respaldo de Lumina descargado');
    return true;
}

async function ejecutarImportacionRespaldoLumina(categoriasSeleccionadas) {
    if (!contextoModalRespaldoLumina) return false;

    const estrategiaImportacion = contextoModalRespaldoLumina.estrategiaImportacion === 'reemplazar'
        ? 'reemplazar'
        : 'fusionar';

    if (estrategiaImportacion === 'reemplazar') {
        const contexto = contextoModalRespaldoLumina;
        const aceptar = await confirmarLumina('¿Reemplazar las categorías seleccionadas?',
            'Se perderán los datos actuales de esas categorías. Si sincronizás, el cambio puede llegar a otros dispositivos. Podés cancelar y exportar una copia primero.',
            {textoConfirmar:'Reemplazar', textoCancelar:'Cancelar'});
        if (!aceptar || contexto !== contextoModalRespaldoLumina) return false;
        await reemplazarPersistenciaPorCategorias(contexto.mapa, categoriasSeleccionadas);
        lanzarToast('Datos reemplazados. Recargando Lumina...');
    } else {
        await fusionarPersistenciaPorCategorias(contextoModalRespaldoLumina.mapa, categoriasSeleccionadas);
        lanzarToast('Datos fusionados. Recargando Lumina...');
    }

    setTimeout(() => window.location.reload(), 350);
    return true;
}

async function ejecutarAccionModalRespaldoLumina() {
    if (!contextoModalRespaldoLumina) return;

    const categoriasSeleccionadas = Array.from(contextoModalRespaldoLumina.categoriasSeleccionadas);
    if (categoriasSeleccionadas.length === 0) {
        lanzarToast('Elegí al menos una categoría');
        return;
    }

    accionRespaldoLuminaEnCurso = true;
    actualizarEstadoAccionModalRespaldoLumina();

    try {
        const completo = contextoModalRespaldoLumina.modo === 'exportar'
            ? await ejecutarExportacionRespaldoLumina(categoriasSeleccionadas)
            : await ejecutarImportacionRespaldoLumina(categoriasSeleccionadas);

        if (completo) {
            cerrarModalRespaldoLumina();
        }
    } catch (error) {
        console.error('No se pudo completar la operación de respaldo de Lumina:', error);
        lanzarToast(contextoModalRespaldoLumina.modo === 'exportar'
            ? 'No se pudo exportar la selección'
            : 'No se pudo restaurar la selección');
    } finally {
        if (contextoModalRespaldoLumina) {
            accionRespaldoLuminaEnCurso = false;
            actualizarEstadoAccionModalRespaldoLumina();
        }
    }
}

async function exportarDatosLumina() {
    const mapaActual = obtenerMapaPersistenciaLuminaActual();
    const categoriasDisponibles = obtenerCategoriasRespaldoPresentesEnMapa(mapaActual);

    if (categoriasDisponibles.length === 0) {
        lanzarToast('No hay datos de Lumina para exportar todavía');
        return;
    }

    contextoModalRespaldoLumina = {
        modo: 'exportar',
        mapa: mapaActual,
        categoriasDisponibles,
        categoriasExplicitas: [],
        categoriasSeleccionadas: new Set(categoriasDisponibles),
        estrategiaImportacion: 'fusionar',
        archivoNombre: ''
    };

    renderizarModalRespaldoLumina();
}

function abrirSelectorImportacionLumina() {
    const input = document.getElementById('archivoBackup');
    if (!input) return;
    input.value = '';
    input.click();
}

async function limpiarCacheLumina() {
    try {
        if (!('serviceWorker' in navigator)) {
            window.location.reload();
            return;
        }

        const registro = registroServiceWorkerLumina || await navigator.serviceWorker.getRegistration('./');

        if (registro) {
            registroServiceWorkerLumina = registro;
            recargaPendientePorActualizacion = true;

            await registro.update();

            if (registro.waiting) {
                marcarNuevaVersionLuminaDisponible(true);
                registro.waiting.postMessage({ type: 'SKIP_WAITING' });
                lanzarToast('Actualizando Lumina a la versión más reciente...');
                return;
            }

            if (registro.installing) {
                lanzarToast('Buscando la versión más reciente de Lumina...');
                return;
            }
        }

        const cachesLumina = await caches.keys();
        await Promise.all(
            cachesLumina
                .filter(nombre => nombre.startsWith('lumina-') && !nombre.startsWith('lumina-data-') && nombre !== CACHE_OFFLINE_TRADUCCIONES && !nombre.startsWith('lumina-fonts-'))
                .map(nombre => caches.delete(nombre))
        );

        marcarNuevaVersionLuminaDisponible(false);
        recargaPendientePorActualizacion = false;
        lanzarToast('Caché de Lumina refrescado. Recargando...');
        window.location.reload();
    } catch (error) {
        console.error('No se pudo limpiar/actualizar la caché de Lumina:', error);
        recargaPendientePorActualizacion = false;
        lanzarToast('No se pudo actualizar automáticamente. Recargando la app...');
        window.location.reload();
    }
}

async function importarProgreso(evento) {
    const archivo = evento.target.files?.[0];
    if (!archivo) return;

    try {
        const contenido = await archivo.text();
        const datosRestaurados = JSON.parse(contenido);
        const respaldo = extraerDatosRespaldoLumina(datosRestaurados);

        contextoModalRespaldoLumina = {
            modo: 'importar',
            mapa: respaldo.mapa,
            categoriasDisponibles: respaldo.categoriasDisponibles,
            categoriasExplicitas: respaldo.categoriasExplicitas,
            categoriasSeleccionadas: new Set(respaldo.categoriasDisponibles),
            estrategiaImportacion: 'fusionar',
            archivoNombre: archivo.name || 'respaldo_lumina.json'
        };

        renderizarModalRespaldoLumina();
    } catch (error) {
        console.error('No se pudo leer el respaldo seleccionado:', error);
        mostrarAlertaLumina('Respaldo inválido', 'Mmm... Parece que el archivo está corrupto o no es un backup válido.');
    } finally {
        const input = document.getElementById('archivoBackup');
        if (input) input.value = '';
    }
}

function abrirConfirmacionResetLumina() {
    const modal = document.getElementById('modal-confirmacion-reset-lumina');
    const btnConfirmar = document.getElementById('btn-confirmar-reset-lumina');
    if (!modal || !btnConfirmar) return;

    modal.classList.remove('hidden');
    btnConfirmar.classList.add('animacion-alerta');

    setTimeout(() => {
        btnConfirmar.classList.remove('animacion-alerta');
    }, 500);

    btnConfirmar.onclick = ejecutarResetLumina;
}

function cerrarModalConfirmacionResetLumina() {
    const modal = document.getElementById('modal-confirmacion-reset-lumina');
    if (!modal) return;
    modal.classList.add('hidden');
}

async function ejecutarResetLumina() {
    cerrarModalConfirmacionResetLumina();

    try {
        await vaciarPersistenciaLuminaCompleta();
        await eliminarCacheContenidoLumina();

        notasPersonales = {};
        favoritos = new Set();
        leidos = new Set();
        pasajesGuardados = [];
        coleccionesVersiculos = [];
        ultimaColeccionVersiculosId = null;
        lectioDivinaRegistros = [];
        lectioRegistroActivoId = null;
        busquedasRecientes = [];
        concordanciaActiva = false;
        bibliaCompletaCelebrada = false;
        modoDesiertoActivo = false;
        textoCorridoActivo = false;
        versiculoInicioGuardado = null;
        versiculoInicioActual = null;
        configuracionVersiculoInicio = {
            modo: MODO_VERSICULO_INICIO_NINGUNO,
            coleccionId: ''
        };
        marcarNuevaVersionLuminaDisponible(false);

        if ('caches' in window) {
            const cachesLumina = await caches.keys();
            await Promise.all(
                cachesLumina
                    .filter(nombre => nombre.startsWith('lumina-'))
                    .map(nombre => caches.delete(nombre))
            );
        }

        lanzarToast('Lumina fue restablecida en este dispositivo');
        setTimeout(() => {
            window.location.reload();
        }, 350);
    } catch (error) {
        console.error('No se pudo restablecer Lumina por completo:', error);
        lanzarToast('No se pudo completar el restablecimiento');
    }
}
