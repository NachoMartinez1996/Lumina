/* Lumina: modo de estudio. Los comentarios conservan su fuente y rango originales. */
(() => {
    'use strict';
    const norm = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g,' ').trim();
    const perfiles = [
        {nombre:'Santo Tomás de Aquino', alias:['Tomás de Aquino','Santo Tomás','Tomás','Tomás de Aquino O.P.'], fechas:'1224/1225–1274', clase:'Doctor de la Iglesia · Compilador de la Catena Aurea', memoria:'28 de enero', compilador:true, bio:'Fraile dominico, sacerdote, maestro de teología y Doctor Angélico. Articuló la fe y la razón en diálogo con la filosofía de Aristóteles y la tradición cristiana. La Catena Aurea reúne y ordena testimonios de autores antiguos y medievales sobre los cuatro Evangelios: es fruto de su trabajo de selección, organización y transmisión de la Tradición, no una colección de comentarios escritos íntegramente por él.', obras:'Catena Aurea; Suma de teología; Suma contra los gentiles; comentarios a la Sagrada Escritura.', fuente:'20100602'},
        {nombre:'San Agustín de Hipona', alias:['San Agustín','Agustín','Agustín de Hipona'], fechas:'354–430', clase:'Padre y Doctor de la Iglesia', memoria:'28 de agosto', bio:'Obispo de Hipona, en el norte de África. Tras su conversión y bautismo en Milán, desarrolló una extensa labor pastoral y teológica. Su lectura de la Escritura subraya la gracia, la caridad y la unidad de Cristo con la Iglesia.', obras:'Confesiones; La ciudad de Dios; Tratados sobre el Evangelio de Juan; Comentarios a los Salmos.', fuente:'20080109'},
        {nombre:'San Juan Crisóstomo', alias:['Crisóstomo','Juan Crisóstomo','San Crisóstomo'], fechas:'c. 347–407', clase:'Padre y Doctor de la Iglesia', memoria:'13 de septiembre', bio:'Predicador de Antioquía y obispo de Constantinopla. Sus homilías atienden al sentido del texto y sus consecuencias morales, con especial preocupación por la vida cristiana y los pobres.', obras:'Homilías sobre Mateo; Homilías sobre Juan; Sobre el sacerdocio.', fuente:'20070919'},
        {nombre:'San Jerónimo', alias:['Jerónimo'], fechas:'c. 347–420', clase:'Padre y Doctor de la Iglesia', memoria:'30 de septiembre', bio:'Exegeta y traductor nacido en Estridón. Estudió las lenguas bíblicas y trabajó en Belén. Su labor de traducción y revisión de textos latinos contribuyó decisivamente a la Vulgata.', obras:'Comentarios bíblicos; Cartas; Sobre los hombres ilustres.', fuente:'20071107'},
        {nombre:'San Gregorio Magno', alias:['Gregorio Magno','San Gregorio Papa','Gregorio Papa'], fechas:'c. 540–604', clase:'Padre y Doctor de la Iglesia', memoria:'3 de septiembre', bio:'Monje y obispo de Roma desde 590. Unió el gobierno pastoral con la enseñanza espiritual y la lectura moral de la Escritura.', obras:'Regla pastoral; Morales sobre Job; Homilías sobre los Evangelios; Diálogos.', fuente:'20080604'},
        {nombre:'San Ambrosio de Milán', alias:['San Ambrosio','Ambrosio','Ambrosio de Milán'], fechas:'c. 339–397', clase:'Padre y Doctor de la Iglesia', memoria:'7 de diciembre', bio:'Obispo de Milán, defensor de la fe nicena y maestro de la interpretación espiritual de la Escritura. Su predicación acompañó el camino de conversión de Agustín.', obras:'Exposición del Evangelio según Lucas; Sobre los misterios; Sobre los sacramentos.', fuente:'20071024'},
        {nombre:'San Hilario de Poitiers', alias:['San Hilario','Hilario','Hilario de Poitiers'], fechas:'c. 315–367', clase:'Padre y Doctor de la Iglesia', memoria:'13 de enero', bio:'Obispo de Poitiers y defensor de la divinidad del Hijo durante las controversias arrianas. Su exégesis enlaza el misterio de Cristo con la unidad de la Escritura.', obras:'Sobre la Trinidad; Comentario a Mateo; Tratados sobre los Salmos.', fuente:'20071010'},
        {nombre:'San Cirilo de Alejandría', alias:['Cirilo de Alejandría','San Cirilo Alejandrino','Cirilo Alejandrino'], fechas:'c. 376–444', clase:'Padre y Doctor de la Iglesia', memoria:'27 de junio', bio:'Obispo de Alejandría y protagonista de las controversias cristológicas del siglo V. Destacó la unidad personal de Cristo y la confesión de María como Madre de Dios.', obras:'Comentario al Evangelio de Juan; escritos cristológicos; cartas.', fuente:'20071003'},
        {nombre:'San Beda el Venerable', alias:['Beda','San Beda','Beda el Venerable','Venerable Beda'], fechas:'c. 673–735', clase:'Padre y Doctor de la Iglesia (tradición latina)', memoria:'25 de mayo', bio:'Monje y erudito de Northumbria. Su trabajo reunió la explicación del texto bíblico, la historia eclesiástica y la enseñanza de los Padres anteriores.', obras:'Historia eclesiástica del pueblo inglés; comentarios a los Evangelios; homilías.', fuente:'20090218'},
        {nombre:'Orígenes', alias:[], fechas:'c. 185–c. 253', clase:'Autor eclesiástico antiguo', bio:'Exegeta de Alejandría y Cesarea. Investigó las variantes del texto bíblico y desarrolló una interpretación que considera sus dimensiones literal, moral y espiritual. No es un santo canonizado; algunas doctrinas vinculadas a su legado fueron objeto de controversia.', obras:'Hexapla; Sobre los principios; Contra Celso; comentarios y homilías.', fuente:'20070425'},
        {nombre:'Rabano Mauro', alias:['Rábano Mauro','Rabano','Rábano','San Rabano Mauro','San Rábano Mauro'], fechas:'c. 780–856', clase:'Autor eclesiástico medieval', bio:'Monje, abad de Fulda y arzobispo de Maguncia. Transmitió la tradición exegética antigua mediante compilaciones, comentarios y enseñanza en el ámbito carolingio.', obras:'Sobre la formación de los clérigos; comentarios bíblicos; Sobre el universo.', fuente:'20090603'}
    ];
    const mapaAlias = new Map();
    perfiles.forEach(p => [p.nombre,...p.alias].forEach(a => mapaAlias.set(norm(a), p)));
    // Las etiquetas del JSON mezclan nombres y referencias a obras. No son personas distintas.
    const identidades = new Map([...mapaAlias].map(([a,p])=>[a,p.nombre]));
    const autoresAdicionales = [
        ['Alcuino','Alcuino de York'],['Teofilacto','Teofilacto de Bulgaria','Teofilacto de Ocrida'],
        ['San Atanasio','Atanasio','Atanasio de Alejandría'],['San Basilio Magno','Basilio','San Basilio','Basilio Magno'],
        ['San Gregorio Nacianceno','Gregorio Nacianceno'],['San Gregorio de Nisa','Gregorio de Nisa'],
        ['San Cirilo de Jerusalén','Cirilo de Jerusalén'],['San Isidoro de Sevilla','Isidoro de Sevilla'],
        ['San León Magno','León Magno','San León Papa','León Papa'],['San Juan Damasceno','Juan Damasceno','Damasceno'],
        ['San Efrén de Siria','Efrén','San Efrén'],['San Ireneo de Lyon','Ireneo','San Ireneo'],
        ['San Cipriano de Cartago','Cipriano','San Cipriano'],['Tertuliano'],['Eusebio de Cesarea','Eusebio Cesariense'],
        ['Eusebio de Emesa'],['San Juan Casiano','Juan Casiano','Casiano'],['San Máximo el Confesor','Máximo el Confesor'],
        ['San Pedro Crisólogo','Pedro Crisólogo'],['San Anselmo de Canterbury','Anselmo de Canterbury'],
        ['San Bernardo de Claraval','Bernardo de Claraval','San Bernardo'],['San Remigio','Remigio'],
        ['San Isidoro de Pelusio','Isidoro de Pelusio'],['Abad Isidoro'],
        ['Apollinar de Laodicea','Apolinar de Laodicea','Apolinar'],['Dídimo el Ciego','Dídimo'],
        ['Severiano de Gábala','Severiano'],['Tito de Bostra','Tito Bostrense'],
        ['Víctor de Antioquía','Víctor Antioqueno'],['Ammonio','Amonio'],
        ['San Fulgencio de Ruspe','Fulgencio de Ruspe'],['Hugo de San Víctor'],
        ['Ricardo de San Víctor'],['Nicolás de Lira'],['Pedro Lombardo'],
        ['Pseudo-Crisóstomo','Pseudo Crisóstomo','Pseudo Juan Crisóstomo','Pseudo San Juan Crisóstomo','Pseudo-Chrysostomus'],
        ['Pseudo-Agustín','Pseudo Agustín','Pseudo San Agustín'],['Pseudo-Jerónimo','Pseudo Jerónimo','Pseudo San Jerónimo'],
        ['Pseudo-Ambrosio','Pseudo Ambrosio'],['Glosa','Glossa'],['Glosa ordinaria','Glossa ordinaria'],
        ['Glosa interlineal'],['Anónimo','Anónimo de la Catena']
    ];
    autoresAdicionales.forEach(([nombre,...alias])=>[nombre,...alias].forEach(a=>identidades.set(norm(a),nombre)));
    const aliasOrdenados=[...identidades].sort((a,b)=>b[0].length-a[0].length);
    // Revisión editorial de etiquetas reales de la Catena. Se conserva siempre c.autor.
    // Índices: https://gloss-e.irht.cnrs.fr/php/page.php?id=82 y https://www.ecatholic2000.com/catena/untitled-05.shtml
    const atribucionesRevisadas = new Map(Object.entries({
    "abad isidoro, ad atribium presbiterum, epist. 41,2": {
        "nombre": "San Isidoro de Pelusio",
        "reconocido": true
    },
    "actas del concilio de efeso": {
        "nombre": "Concilio de Éfeso",
        "reconocido": true
    },
    "alcuino y beda": {
        "nombre": "Alcuino y Beda (atribución conjunta)",
        "reconocido": true
    },
    "alli mismo, cap. 11": {
        "nombre": "San Agustín de Hipona",
        "reconocido": true
    },
    "ambrosiaster, comentario a las epistolas paulinas, 1 cor 11, 26": {
        "nombre": "Ambrosiaster",
        "reconocido": true
    },
    "ambrosiaster, comm. in tim 4,8": {
        "nombre": "Ambrosiaster",
        "reconocido": true
    },
    "ambrosiaster, commentario de 1 cor 12,3": {
        "nombre": "Ambrosiaster",
        "reconocido": true
    },
    "ambrosiaster, quaestiones novi et veteri testamenti, q. 45": {
        "nombre": "Ambrosiaster",
        "reconocido": true
    },
    "ambrosiaster, quaestiones novi et veteri testamenti, q. 49": {
        "nombre": "Ambrosiaster",
        "reconocido": true
    },
    "ambrosiaster, quaestiones novi et veteri testamenti, q. 52": {
        "nombre": "Ambrosiaster",
        "reconocido": true
    },
    "ambrosiaster, quaestiones novi et veteri testamenti, q. 62": {
        "nombre": "Ambrosiaster",
        "reconocido": true
    },
    "ambrosiaster, quaestiones novi et veteri testamenti, q. 63": {
        "nombre": "Ambrosiaster",
        "reconocido": true
    },
    "ambrosiaster, quaestiones novi et veteri testamenti, q. 85": {
        "nombre": "Ambrosiaster",
        "reconocido": true
    },
    "an gregorio magno, moralia, 10, 30": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "bed": {
        "nombre": "San Beda el Venerable",
        "reconocido": true
    },
    "bed, cap.9": {
        "nombre": "San Beda el Venerable",
        "reconocido": true
    },
    "bed, super lucam, cap. 4": {
        "nombre": "San Beda el Venerable",
        "reconocido": true
    },
    "chris., in cat. graec. patr., ex-homiliis in joannem.": {
        "nombre": "San Juan Crisóstomo",
        "reconocido": true
    },
    "cirilo": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "cirilo, thesaurus de sancta et consubstantiali trinitate": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "concilio de efeso, c. 6": {
        "nombre": "Concilio de Éfeso",
        "reconocido": true
    },
    "criostomo": {
        "nombre": "San Juan Crisóstomo",
        "reconocido": true
    },
    "crisologo salmo 75": {
        "nombre": "San Pedro Crisólogo",
        "reconocido": true
    },
    "crisologo, sermon 50": {
        "nombre": "San Pedro Crisólogo",
        "reconocido": true
    },
    "crisologo, sermon 74": {
        "nombre": "San Pedro Crisólogo",
        "reconocido": true
    },
    "crisologo, sermon 75": {
        "nombre": "San Pedro Crisólogo",
        "reconocido": true
    },
    "crisologo, sermon 76": {
        "nombre": "San Pedro Crisólogo",
        "reconocido": true
    },
    "crisologo, sermon 77": {
        "nombre": "San Pedro Crisólogo",
        "reconocido": true
    },
    "crisologo, sermon 77 y 74": {
        "nombre": "San Pedro Crisólogo",
        "reconocido": true
    },
    "crisologus, serm. 102": {
        "nombre": "San Pedro Crisólogo",
        "reconocido": true
    },
    "crisosostomo, in ioannem, hom. 81": {
        "nombre": "San Juan Crisóstomo",
        "reconocido": true
    },
    "crisostomo homil. 82, in joan": {
        "nombre": "San Juan Crisóstomo",
        "reconocido": true
    },
    "crisostomo homil. in acta": {
        "nombre": "San Juan Crisóstomo",
        "reconocido": true
    },
    "crisostomo iterum ut supra.": {
        "nombre": "San Juan Crisóstomo",
        "reconocido": true
    },
    "crisostomo ut sup": {
        "nombre": "San Juan Crisóstomo",
        "reconocido": true
    },
    "crisostomo ut supra": {
        "nombre": "San Juan Crisóstomo",
        "reconocido": true
    },
    "crisostomo ut supra.": {
        "nombre": "San Juan Crisóstomo",
        "reconocido": true
    },
    "crisostomos": {
        "nombre": "San Juan Crisóstomo",
        "reconocido": true
    },
    "damascenus in homil. de sabato sancto post medium": {
        "nombre": "San Juan Damasceno",
        "reconocido": true
    },
    "de lo ocurrido en el concilio de efeso": {
        "nombre": "Concilio de Éfeso",
        "reconocido": true
    },
    "dionisio, de caelesti hierarchia, 4": {
        "nombre": "Pseudo-Dionisio Areopagita",
        "reconocido": true
    },
    "dionisio, de divinis nominibus, 1": {
        "nombre": "Pseudo-Dionisio Areopagita",
        "reconocido": true
    },
    "dionisio, epistola, 7": {
        "nombre": "Pseudo-Dionisio Areopagita",
        "reconocido": true
    },
    "eda, in marcum, 3,27": {
        "nombre": "San Beda el Venerable",
        "reconocido": true
    },
    "euseb., hist. eccl., lib. 2, cap. 15": {
        "nombre": "Eusebio de Cesarea",
        "reconocido": true
    },
    "eusebio": {
        "nombre": "Eusebio (identidad no precisada)",
        "reconocido": false
    },
    "eusebio in lucam 1, 5 praefat": {
        "nombre": "Eusebio (identidad no precisada)",
        "reconocido": false
    },
    "eusebio, hist. eccl., lib. 7, cap. 14": {
        "nombre": "Eusebio de Cesarea",
        "reconocido": true
    },
    "eusebio, in cat. graec. patr": {
        "nombre": "Eusebio (identidad no precisada)",
        "reconocido": false
    },
    "eutimio": {
        "nombre": "Eutimio (identidad no precisada)",
        "reconocido": false
    },
    "ex sententiis constantin. concilii, syn. 5": {
        "nombre": "Concilio de Constantinopla (V ecuménico)",
        "reconocido": true
    },
    "expositor griego": {
        "nombre": "Expositor griego (anónimo)",
        "reconocido": true
    },
    "flavio josefo, antiquitates iudaias, 17,2; de bello iudaeorum, 1,18": {
        "nombre": "Flavio Josefo",
        "reconocido": true
    },
    "genadio, de ecclesia dogma, 71": {
        "nombre": "Genadio de Marsella",
        "reconocido": true
    },
    "genadio, de ecclesiasticis dogmatibus, 10,2": {
        "nombre": "Genadio de Marsella",
        "reconocido": true
    },
    "glosa ordin": {
        "nombre": "Glosa ordinaria",
        "reconocido": true
    },
    "glosa, ordin": {
        "nombre": "Glosa ordinaria",
        "reconocido": true
    },
    "graec., vel geometer, in cat. graec. patr": {
        "nombre": "Expositor griego o Geómetra (atribución alternativa)",
        "reconocido": false
    },
    "grec. vel severus in cat. graec": {
        "nombre": "Expositor griego o Severo (atribución alternativa)",
        "reconocido": false
    },
    "greek, ex": {
        "nombre": "Expositor griego (anónimo)",
        "reconocido": true
    },
    "greg., ut sup.": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "gregorio nacianceno orat. in sanct. lavcr": {
        "nombre": "San Gregorio Nacianceno",
        "reconocido": true
    },
    "gregorio niceno": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "grieg": {
        "nombre": "Expositor griego (anónimo)",
        "reconocido": true
    },
    "griego": {
        "nombre": "Expositor griego (anónimo)",
        "reconocido": true
    },
    "griego o asterio, in cat. graec. patr": {
        "nombre": "Expositor griego o Asterio (atribución alternativa)",
        "reconocido": false
    },
    "griego, id est, servus antiochenus, in cat. graec. patr": {
        "nombre": "Expositor griego (anónimo)",
        "reconocido": true
    },
    "griego, id est, severus antiochenus, in cat. graec. patr": {
        "nombre": "Expositor griego (anónimo)",
        "reconocido": true
    },
    "griego, in cat. graec. patr": {
        "nombre": "Expositor griego (anónimo)",
        "reconocido": true
    },
    "griego, in cat. graec. patrum": {
        "nombre": "Expositor griego (anónimo)",
        "reconocido": true
    },
    "griego, in cat., graec. patr": {
        "nombre": "Expositor griego (anónimo)",
        "reconocido": true
    },
    "griego, o geometra": {
        "nombre": "Expositor griego o Geómetra (atribución alternativa)",
        "reconocido": false
    },
    "griego.": {
        "nombre": "Expositor griego (anónimo)",
        "reconocido": true
    },
    "haymo": {
        "nombre": "Haymo (atribución de la Catena)",
        "reconocido": true
    },
    "hilar., de la trin., lib. 2 ante medium.": {
        "nombre": "San Hilario de Poitiers",
        "reconocido": true
    },
    "introduccion general": {
        "nombre": "Introducción general de la Catena Aurea",
        "reconocido": true
    },
    "isidoro abad": {
        "nombre": "San Isidoro de Pelusio",
        "reconocido": true
    },
    "isidoro, abad": {
        "nombre": "San Isidoro de Pelusio",
        "reconocido": true
    },
    "juan episcopo": {
        "nombre": "Juan Epíscopo (identidad no precisada)",
        "reconocido": false
    },
    "judas": {
        "nombre": "Judas (etiqueta de origen dudosa)",
        "reconocido": false
    },
    "la glosa": {
        "nombre": "Glosa",
        "reconocido": true
    },
    "la glosa interlineal, sobre el cap. 40 de isaias": {
        "nombre": "Glosa interlineal",
        "reconocido": true
    },
    "la glosa ordinaria": {
        "nombre": "Glosa ordinaria",
        "reconocido": true
    },
    "la glosa, sobre el cap. 1 de ezequiel": {
        "nombre": "Glosa",
        "reconocido": true
    },
    "maximo": {
        "nombre": "Máximo (identidad no precisada)",
        "reconocido": false
    },
    "maximo, in cat. graec. patr": {
        "nombre": "Máximo (identidad no precisada)",
        "reconocido": false
    },
    "maximus, ut sup": {
        "nombre": "Máximo (identidad no precisada)",
        "reconocido": false
    },
    "origenes ut sup": {
        "nombre": "Orígenes",
        "reconocido": true
    },
    "origenes ut supra": {
        "nombre": "Orígenes",
        "reconocido": true
    },
    "origenes ut supra.": {
        "nombre": "Orígenes",
        "reconocido": true
    },
    "origines, in matthaeum, 12, 39": {
        "nombre": "Orígenes",
        "reconocido": true
    },
    "origines, in matthaeum, 3": {
        "nombre": "Orígenes",
        "reconocido": true
    },
    "pedro alfonso, in dialogo contra iudaeos": {
        "nombre": "Pedro Alfonso",
        "reconocido": true
    },
    "prospero, ad agustinum hipponensem, epistolas, 318": {
        "nombre": "Próspero (atribución de la Catena)",
        "reconocido": true
    },
    "pseudo - agustin, de quoest. nov. et vet. test. cap. 65": {
        "nombre": "Pseudo-Agustín",
        "reconocido": true
    },
    "pseudo - crisostomo": {
        "nombre": "Pseudo-Crisóstomo",
        "reconocido": true
    },
    "pseudo - dionisio, de diuinis nominibus, 2": {
        "nombre": "Pseudo-Dionisio Areopagita",
        "reconocido": true
    },
    "pseudo - jeronimo": {
        "nombre": "Pseudo-Jerónimo",
        "reconocido": true
    },
    "pseudo crisostomo vict. ant. e cat in marc": {
        "nombre": "Pseudo-Crisóstomo / Víctor de Antioquía (atribución compuesta)",
        "reconocido": false
    },
    "pseudo- crisostomo": {
        "nombre": "Pseudo-Crisóstomo",
        "reconocido": true
    },
    "pseudo-crisostomo cat. in marc. oxon": {
        "nombre": "Pseudo-Crisóstomo",
        "reconocido": true
    },
    "pseudo-crosostomo, opus imperfectum super matthaeum, hom. 9": {
        "nombre": "Pseudo-Crisóstomo",
        "reconocido": true
    },
    "pseudo-origenes, hom. 7": {
        "nombre": "Pseudo-Orígenes",
        "reconocido": true
    },
    "pseudo-origenes, hom. in liv. 5": {
        "nombre": "Pseudo-Orígenes",
        "reconocido": true
    },
    "s. agustin, sermones, 373,3": {
        "nombre": "San Agustín de Hipona",
        "reconocido": true
    },
    "s. jeronimo": {
        "nombre": "San Jerónimo",
        "reconocido": true
    },
    "sam juan crisostomo, homiliae in matthaeum, hom. 19,1": {
        "nombre": "San Juan Crisóstomo",
        "reconocido": true
    },
    "san agustin 69.": {
        "nombre": "San Agustín de Hipona",
        "reconocido": true
    },
    "san agustin contra arianos cap. 11.": {
        "nombre": "San Agustín de Hipona",
        "reconocido": true
    },
    "san agustin contra arianos cap. 13.": {
        "nombre": "San Agustín de Hipona",
        "reconocido": true
    },
    "san agustin contra arianos cap. 19.": {
        "nombre": "San Agustín de Hipona",
        "reconocido": true
    },
    "san agustin contra arianos cap.19": {
        "nombre": "San Agustín de Hipona",
        "reconocido": true
    },
    "san agustin contra faustum 16, 9": {
        "nombre": "San Agustín de Hipona",
        "reconocido": true
    },
    "san agustin contra faustum, 19, 25": {
        "nombre": "San Agustín de Hipona",
        "reconocido": true
    },
    "san agustin contra serm. arian, cap. 14": {
        "nombre": "San Agustín de Hipona",
        "reconocido": true
    },
    "san agustin hypognosticon lib. 3": {
        "nombre": "San Agustín de Hipona",
        "reconocido": true
    },
    "san agustin lip 83 quaest qu 65.": {
        "nombre": "San Agustín de Hipona",
        "reconocido": true
    },
    "san agustin ut sup": {
        "nombre": "San Agustín de Hipona",
        "reconocido": true
    },
    "san agustin ut supra": {
        "nombre": "San Agustín de Hipona",
        "reconocido": true
    },
    "san agustin ut supra.": {
        "nombre": "San Agustín de Hipona",
        "reconocido": true
    },
    "san agustinde sermone domini, 2,3": {
        "nombre": "San Agustín de Hipona",
        "reconocido": true
    },
    "san ambrosio sal. 5": {
        "nombre": "San Ambrosio de Milán",
        "reconocido": true
    },
    "san anselmo": {
        "nombre": "San Anselmo de Canterbury",
        "reconocido": true
    },
    "san atanasio orat in pasionem vel in crucem domini": {
        "nombre": "San Atanasio",
        "reconocido": true
    },
    "san atanasio ut supra": {
        "nombre": "San Atanasio",
        "reconocido": true
    },
    "san basilio ex illius ethicis": {
        "nombre": "San Basilio Magno",
        "reconocido": true
    },
    "san basilio ubi sup": {
        "nombre": "San Basilio Magno",
        "reconocido": true
    },
    "san basilio ut sup": {
        "nombre": "San Basilio Magno",
        "reconocido": true
    },
    "san basilio ut sup, ad interrog. 8": {
        "nombre": "San Basilio Magno",
        "reconocido": true
    },
    "san cirilo": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo in cat. graec patr": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo in cat. graec. patr": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo in tesauro, lib. 12 cap 14": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo in thesauro lib. 2. cap. 4": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo in thesauro, lib. 12, cap. 14": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo in thesaurus ut sup": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo in thesaurus, ut sup": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo vel anonimus in cat. graec": {
        "nombre": "Cirilo o autor anónimo (atribución alternativa)",
        "reconocido": false
    },
    "san cirilo vel anonymus in cat. graec": {
        "nombre": "Cirilo o autor anónimo (atribución alternativa)",
        "reconocido": false
    },
    "san cirilo, ad nestorium, epist. 8": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo, contra juliano, 8": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo, de fidei ad theod": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo, de incarnationis unigenitis, 1": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo, epistula ad joannem antiochenum, 28": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo, ex thesauri, lib. 12, cap. 14": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo, homilia 17": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo, homilia, 17": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo, in cat graec": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo, in cat graec. patr": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo, in cat. grac. patr": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo, in cat. graec": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo, in cat. graec. patr": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo, in cat. graec. patr. et contra julianum": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo, in cat. graec. patrum": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo, in cat. graec. ubi sup": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo, in eadem cat. graec": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo, in eadem cat. graec. patr": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo, in joan, lib. 10, cap. 11": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo, in joan., cap. 10, libro 6": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo, in thesauro": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo, in thesauro, lib. 13, cap. 2": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo, lib. 3, in isai. 40": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo, lib. 3, in isai., 40": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo, sicut supra v.2": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo, ubi sup": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo, ubi supr": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo, ubi supra": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo, ut sup": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo.": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo. in oratione catechetica.": {
        "nombre": "San Cirilo de Jerusalén",
        "reconocido": true
    },
    "san cirilo. incat. grace. patr": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san cirilo., in cat. graec. patr.": {
        "nombre": "San Cirilo de Alejandría",
        "reconocido": true
    },
    "san dionisio ad policarpum epist. 7": {
        "nombre": "Pseudo-Dionisio Areopagita",
        "reconocido": true
    },
    "san dionisio alejandrino. in cat. graec. patr": {
        "nombre": "San Dionisio de Alejandría",
        "reconocido": true
    },
    "san dionisio, de ecclesiastica hierarchia 3": {
        "nombre": "Pseudo-Dionisio Areopagita",
        "reconocido": true
    },
    "san dionisio, in epist. 9 ad titum": {
        "nombre": "Pseudo-Dionisio Areopagita",
        "reconocido": true
    },
    "san epifanio": {
        "nombre": "San Epifanio de Salamina",
        "reconocido": true
    },
    "san epifanio, adversus haereses, 30": {
        "nombre": "San Epifanio de Salamina",
        "reconocido": true
    },
    "san epifanio, contra haer. lib. 1, haer. 30": {
        "nombre": "San Epifanio de Salamina",
        "reconocido": true
    },
    "san epifanio, contra haer., lib. 2, haer. 30": {
        "nombre": "San Epifanio de Salamina",
        "reconocido": true
    },
    "san epifanio. contra haeres. i, 30. num. 22": {
        "nombre": "San Epifanio de Salamina",
        "reconocido": true
    },
    "san eusebio": {
        "nombre": "Eusebio (identidad no precisada)",
        "reconocido": false
    },
    "san eusebio cesarea, historia ecclesiastica, 1,6": {
        "nombre": "Eusebio de Cesarea",
        "reconocido": true
    },
    "san eusebio in cat. graec. patr": {
        "nombre": "Eusebio (identidad no precisada)",
        "reconocido": false
    },
    "san eusebio,": {
        "nombre": "Eusebio (identidad no precisada)",
        "reconocido": false
    },
    "san eusebio, eccles. hist. 3, 24": {
        "nombre": "Eusebio de Cesarea",
        "reconocido": true
    },
    "san eusebio, hist. ecl., lib. 3, cap. 4": {
        "nombre": "Eusebio de Cesarea",
        "reconocido": true
    },
    "san eusebio, hist. ecl., ut sup": {
        "nombre": "Eusebio de Cesarea",
        "reconocido": true
    },
    "san eusebio, in cat. graec. patr": {
        "nombre": "Eusebio (identidad no precisada)",
        "reconocido": false
    },
    "san eusebio, ut sup": {
        "nombre": "Eusebio (identidad no precisada)",
        "reconocido": false
    },
    "san eusebio. in cat graec. patr": {
        "nombre": "Eusebio (identidad no precisada)",
        "reconocido": false
    },
    "san eusebio., in cat. graec. patr.": {
        "nombre": "Eusebio (identidad no precisada)",
        "reconocido": false
    },
    "san gregorio": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio in evang hom 27.": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio in evang hom. 27.": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio in evang hom. 30.": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio in evang. hom 30.": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio in evang. hom. 15": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio in evang. hom. 17": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio in evang. hom. 22": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio in evang. hom. 23": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio in evang. hom. 3": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio in evang. hom. 32": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio in evang. hom. 33": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio in homil. 31, in evang": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio in homil. pentec": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio in matthaeu, in evang hom. 40": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio in moral. 25. cap. 13": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio moralia, 1, 10": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio moralium 10, 30": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio moralium 12, 4": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio moralium 12, 7": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio moralium 13.": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio moralium 15, 1 super iob 34,19": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio moralium 15, 2": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio moralium 18, 25": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio moralium 2, 2": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio moralium 22, 12, super iob 31,24": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio moralium 22, 16": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio moralium 23, 26": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio moralium 25, 26": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio moralium 27, 12": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio moralium 28, 13 vel 6, super iob 38,5": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio moralium 28, 2": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio moralium 3, 12": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio moralium 3, 14 super job 2, 9": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio moralium 3, 17": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio moralium 35, 24": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio moralium 4, 29": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio moralium 4, 41": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio moralium 5, 20": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio moralium 6, 13": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio moraluim 27, 26": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio moralyum 13, 51": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio nac., orat. in sanct. lavacr.": {
        "nombre": "San Gregorio Nacianceno",
        "reconocido": true
    },
    "san gregorio nacianceno orat. 1": {
        "nombre": "San Gregorio Nacianceno",
        "reconocido": true
    },
    "san gregorio naz., or. 28.": {
        "nombre": "San Gregorio Nacianceno",
        "reconocido": true
    },
    "san gregorio niceno": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno de homini opificio": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno ex homilis in cant": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno hom. de muliere peccatrice": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno in orat. dom. serm. 1": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno orat 1 de resurrexit": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno orat 1, de resurect. christ": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno orat catequetica magna, cap. 23": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno orat. 1 de resurrect. prope finem": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno tract. de anima et resurrectione, post medim": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno ubi sup": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno, de beatitudinibus, orat. 4": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno, de opificio hominis, 1, 4, 6, 7": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno, de proposito secundum deum, sive de scopo christiani": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno, de virg. cap. 18": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno, de virginitate, 6": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno, hom. 7, in cant. 1": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno, homiliae in canticum, 3": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno, in cat. graec. patr": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno, in cat. graec. patr., ex illius orat., vel. hom. 11, in cant": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno, in ecclesiastem, hom. 5": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno, in orat. dom. serm. 1": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno, in orat. dom., serm 5": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno, in orat. dom., serm. 2": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno, in orat. dom., serm. 4": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno, lib. de hominis creat., cap. 8": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno, orat de abraham": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno, orat. 1 contra usurarios": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno, orat. 1, in resur. christi": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno, ubi sup": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno. orat. in diem natalem christi": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niceno. vel isidorus in cat. graec. patr": {
        "nombre": "Gregorio de Nisa o Isidoro (atribución alternativa)",
        "reconocido": false
    },
    "san gregorio niceno., orat. de baptismo vel in baptismum chisti.": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niseno": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niseno,": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niseno, in diem nat. christi": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niseno, in homilia de occursu domini": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niseno, lib. de vita moysis": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niseno, orat. in christi nativit": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niseno, orat. in diem nat. christi": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio niseno, orat. in diem nat. domini": {
        "nombre": "San Gregorio de Nisa",
        "reconocido": true
    },
    "san gregorio reg. pastor part. 3, cap. 26": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio super ezech hom 16.": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio super ezech hom. 9.": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio ut sup": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio ut supra": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio ut supra.": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, , in evang hom. 13, ut sup": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, , in evang hom. 31, in evang": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, 1, moral, praefat., cap. 2, job": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, 11, moral., cap. 28. super iob 14,2": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, 19 moral., cap. 18": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, 2,4 moral., super iob 1,7": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, 20, moral., cap. 8 super job 29, 25": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, 31 mor., cap. 19, super job 39, 20": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, 6 moral., cap. 28": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, dialog. 4,44": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, dialogorum libri, 4,34": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, hom 1": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, hom. 15, in evang": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, hom. 17, in evang": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, hom. 33, in evang": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, hom. 6, in evang": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, hom. 7, sobre el evang": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, homil. 33, in evang": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, homil. 37, in evang": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, homilia in evangelia 20": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, homilia in evangelia, 8": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, homiliae in evangelia, 11": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, homiliae in evangelia, 11,2": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, homiliae in evangelia, 11,4": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, homiliae in evangelia, 12": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, homiliae in evangelia, 21": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, homiliae in evangelia, 3,2": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, homiliae in evangelia, 34,3": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, homiliae in evangelia. 12": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, homiliae in hiezechihelem prophetam, 17": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, homiliae in hiezechihelem prophetam, 9": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, homiliae in hiezechihelem prophetam, hom. 7,4": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in evang hom 14": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in evang hom, 13": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in evang hom. 13": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in evang hom. 2": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in evang hom. 21": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in evang hom. 34": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in evang hom. 36": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in evang hom. 37": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in evang hom. 40": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in evang. hom 14": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in evang. hom 7": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in evang. hom. 1": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in evang. hom. 15": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in evang. hom. 17": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in evang. hom. 18": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in evang. hom. 22": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in evang. hom. 24": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in evang. hom. 25": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in evang. hom. 26": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in evang. hom. 33": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in evang. hom. 35": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in evang. hom. 39": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in evang. hom. 6": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in evang. hom. 7": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in evang. hom., 28": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in hom. 36, in evang": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in homil. 13, in evang": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in homil. 13, ut sup": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in homil. 31": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in homil. 31, ut sup": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, in matthaeum, 17,4": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, magno, homiliae in evangelia, 20": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moral. 1, 3": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moral. 14,1 super iob 18,9": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralia 14, 31": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralia 18, 34": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralia, 1,4": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralia, 21, 2": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralia, 8, 30": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium 1, 2": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium 1, super iob 1,5": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium 1,22": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium 14, 15": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium 18, 37": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium 18,11 super iob 27,19": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium 19, 20": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium 19,17, super iob 29,14": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium 2, 3": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium 21,24": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium 23,7": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium 24, 7 super job 32, 8": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium 26, 24": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium 27, 1": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium 27, 8": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium 30, 8": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium 6, 17 super job 5, 26": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium 8, 21": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium praef. c. 5": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium, 11, 3": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium, 13, 31": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium, 18, 20": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium, 18, 38": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium, 2, 41": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium, 25, 20": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium, 26, 11": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium, 28, 4": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium, 3, 9": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium, 4, 42": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium, 8, 17": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moralium, 8, 32": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, moraluim 5,14": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, registrum epistularum": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, regula pastoralis, 1, 2": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, sup. ezech., hom. 12": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, super ez. hom. 10": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, super ezech. hom 13": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, super ezech. hom 9": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, ut sup": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio, ut supra": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregorio., 24 moral., cap. 17.": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san gregoriomagno, homiliae in evangelia, 19,1": {
        "nombre": "San Gregorio Magno",
        "reconocido": true
    },
    "san hilari, in matthaeum, 19": {
        "nombre": "San Hilario de Poitiers",
        "reconocido": true
    },
    "san hilario ut supra.": {
        "nombre": "San Hilario de Poitiers",
        "reconocido": true
    },
    "san hilarioin matthaeum. 4": {
        "nombre": "San Hilario de Poitiers",
        "reconocido": true
    },
    "san isidoro": {
        "nombre": "Isidoro (identidad no precisada)",
        "reconocido": false
    },
    "san isidoro in cat. graec. patr": {
        "nombre": "Isidoro (identidad no precisada)",
        "reconocido": false
    },
    "san isidoro, etymilogia, 10": {
        "nombre": "San Isidoro de Sevilla",
        "reconocido": true
    },
    "san isidoro, lib. syn, 2,10": {
        "nombre": "San Isidoro de Sevilla",
        "reconocido": true
    },
    "san juan crisostom, homiliae in matthaeum, hom. 55,1": {
        "nombre": "San Juan Crisóstomo",
        "reconocido": true
    },
    "san juan crisostom, homiliae in matthaeum, hom. 58,1": {
        "nombre": "San Juan Crisóstomo",
        "reconocido": true
    },
    "san juan crisostomo homiliae in matthaeum, hom. 20,1": {
        "nombre": "San Juan Crisóstomo",
        "reconocido": true
    },
    "san juan crisostomo homiliae in matthaeum, hom. 20,3": {
        "nombre": "San Juan Crisóstomo",
        "reconocido": true
    },
    "san juan crisostomo homiliae in matthaeum, hom. 65, 2": {
        "nombre": "San Juan Crisóstomo",
        "reconocido": true
    },
    "san juan damasceno orat. de tranfigur. ut sup": {
        "nombre": "San Juan Damasceno",
        "reconocido": true
    },
    "san juan damasceno orat. de transfig": {
        "nombre": "San Juan Damasceno",
        "reconocido": true
    },
    "san juan damasceno orat. de transfig. ut sup": {
        "nombre": "San Juan Damasceno",
        "reconocido": true
    },
    "san juan damasceno orat. jam. notata": {
        "nombre": "San Juan Damasceno",
        "reconocido": true
    },
    "san juan damasceno ut sup": {
        "nombre": "San Juan Damasceno",
        "reconocido": true
    },
    "san leonmagno, in sermone 4 de epiphania, 5": {
        "nombre": "San León Magno",
        "reconocido": true
    },
    "san maximino, in sermone nativitatis, 4": {
        "nombre": "San Maximino (identidad no precisada)",
        "reconocido": false
    },
    "san maximo": {
        "nombre": "Máximo (identidad no precisada)",
        "reconocido": false
    },
    "san maximo de turin, hom. in ioannem baptistam, nat. 1": {
        "nombre": "San Máximo de Turín",
        "reconocido": true
    },
    "san maximo, in cat. graec. patr": {
        "nombre": "Máximo (identidad no precisada)",
        "reconocido": false
    },
    "san severo": {
        "nombre": "Severo (identidad no precisada)",
        "reconocido": false
    },
    "san teofilacto": {
        "nombre": "Teofilacto",
        "reconocido": true
    },
    "san tito bostrense, in matth": {
        "nombre": "Tito de Bostra",
        "reconocido": true
    },
    "seudo-jeronimo": {
        "nombre": "Pseudo-Jerónimo",
        "reconocido": true
    },
    "severo de antioquia": {
        "nombre": "Severo de Antioquía",
        "reconocido": true
    },
    "teodoreto, homilia 1 in concilio ephesino": {
        "nombre": "Teodoreto de Ciro",
        "reconocido": true
    },
    "teodoreto, homiliae 1 et 2 in concilio ephesino": {
        "nombre": "Teodoreto de Ciro",
        "reconocido": true
    },
    "teodoto": {
        "nombre": "Teodoto de Ancira",
        "reconocido": true
    },
    "teof": {
        "nombre": "Teofilacto",
        "reconocido": true
    },
    "teofiactus": {
        "nombre": "Teofilacto",
        "reconocido": true
    },
    "teofiactus, super cavete a fermento pharisaeorum": {
        "nombre": "Teofilacto",
        "reconocido": true
    },
    "teofiactus, super misit. duos discipulos": {
        "nombre": "Teofilacto",
        "reconocido": true
    },
    "teofil": {
        "nombre": "Teofilacto",
        "reconocido": true
    },
    "teofil super regina austri": {
        "nombre": "Teofilacto",
        "reconocido": true
    },
    "teofil.": {
        "nombre": "Teofilacto",
        "reconocido": true
    },
    "teofil. super nisi ionae prophetae": {
        "nombre": "Teofilacto",
        "reconocido": true
    },
    "teofilactus": {
        "nombre": "Teofilacto",
        "reconocido": true
    },
    "teofilato": {
        "nombre": "Teofilacto",
        "reconocido": true
    },
    "teofilato in ps. 146": {
        "nombre": "Teofilacto",
        "reconocido": true
    },
    "teofilatus": {
        "nombre": "Teofilacto",
        "reconocido": true
    },
    "teofilo": {
        "nombre": "Teófilo (identidad no precisada)",
        "reconocido": false
    },
    "teolifacto": {
        "nombre": "Teofilacto",
        "reconocido": true
    },
    "tito": {
        "nombre": "Tito de Bostra",
        "reconocido": true
    },
    "tito bostr": {
        "nombre": "Tito de Bostra",
        "reconocido": true
    },
    "tito, bostrense": {
        "nombre": "Tito de Bostra",
        "reconocido": true
    },
    "tito, ut sup": {
        "nombre": "Tito de Bostra",
        "reconocido": true
    },
    "victor antiqueno": {
        "nombre": "Víctor de Antioquía",
        "reconocido": true
    }
}));
    function separarAtribucion(a) {
        const original=String(a||'Tradición').trim(), texto=norm(original);
        if(atribucionesRevisadas.has(texto))return atribucionesRevisadas.get(texto);
        if(identidades.has(texto))return {nombre:identidades.get(texto),reconocido:true};
        // Solo aceptar un alias seguido por puntuación bibliográfica o un marcador explícito de obra.
        for(const [alias,nombre] of aliasOrdenados){
            if(!texto.startsWith(alias))continue;
            const resto=texto.slice(alias.length);
            if(/^\s*[,;:.(]/.test(resto)||/^\s+(?:in|ad|de|super|sobre|hom(?:ilia)?|tract(?:atus)?|lib(?:ro)?|epist(?:ola)?|serm(?:on)?|cap(?:itulo)?|catena)\b/.test(resto))
                return {nombre,reconocido:true};
        }
        // Para los nombres aún no catalogados, agrupar por encabezado explícito, sin identificar personas por conjetura.
        const encabezado=original.split(/[,;:]/,1)[0].trim().replace(/\.$/,'');
        if(encabezado && encabezado!==original && !/\d/.test(encabezado) && encabezado.length<=75)
            return {nombre:identidades.get(norm(encabezado))||encabezado,reconocido:identidades.has(norm(encabezado))};
        return {nombre:original,reconocido:false};
    }
    const claveAutor=a=>separarAtribucion(a).nombre;
    const clasificar=a=>/^(pseudo|ps[.-])|anonim|atribuci[oó]n alternativa|identidad no precisada|origen dudosa|atribuci[oó]n compuesta/i.test(norm(a))?'Atribución anónima o discutida':/^(glosa|glossa|actas|concilio|tradicion|introduccion general)|atribuci[oó]n conjunta/i.test(norm(a))?'Fuente o atribución colectiva':'Autor o atribución sin ficha biográfica';
    const evangelios = ['Mateo','Marcos','Lucas','Juan'].map(n => 'Evangelio según San '+n);
    const paralelos = [
        ['Bautismo de Jesús',[[0,3,13,17],[1,1,9,11],[2,3,21,22]],'Juan 1,29-34 contiene el testimonio del Bautista, no una narración directa del bautismo.'],
        ['Tentaciones en el desierto',[[0,4,1,11],[1,1,12,13],[2,4,1,13]]],
        ['Llamada de los primeros discípulos',[[0,4,18,22],[1,1,16,20],[2,5,1,11]],'Lucas presenta la llamada en el contexto de la pesca milagrosa.'],
        ['Curación de la suegra de Pedro',[[0,8,14,15],[1,1,29,31],[2,4,38,39]]],
        ['Curación del paralítico',[[0,9,1,8],[1,2,1,12],[2,5,17,26]]],
        ['Parábola del sembrador',[[0,13,1,9],[1,4,1,9],[2,8,4,8]]],
        ['La tempestad calmada',[[0,8,23,27],[1,4,35,41],[2,8,22,25]]],
        ['Multiplicación de los cinco panes',[[0,14,13,21],[1,6,30,44],[2,9,10,17],[3,6,1,15]]],
        ['Jesús camina sobre el agua',[[0,14,22,33],[1,6,45,52],[3,6,16,21]]],
        ['Confesión de Pedro',[[0,16,13,20],[1,8,27,30],[2,9,18,21]]],
        ['Transfiguración',[[0,17,1,8],[1,9,2,8],[2,9,28,36]]],
        ['Entrada en Jerusalén',[[0,21,1,11],[1,11,1,11],[2,19,28,40],[3,12,12,19]]],
        ['La crucifixión y muerte de Jesús',[[0,27,32,56],[1,15,21,41],[2,23,26,49],[3,19,17,37]]],
        ['El sepulcro vacío',[[0,28,1,10],[1,16,1,8],[2,24,1,12],[3,20,1,10]],'Cada evangelista organiza el testimonio pascual de modo propio; la selección no pretende armonizar sus diferencias.']
    ];
    const historia = [
        ['Creación y orígenes','La creación, la libertad humana, el pecado y la promesa de Dios. Estos relatos fundacionales no constituyen una cronología histórica verificable.',[['Génesis',1,1],['Génesis',3,1],['Génesis',9,8]]],
        ['Patriarcas y promesa','La llamada de Abraham, la alianza y el camino de sus descendientes.',[['Génesis',12,1],['Génesis',15,1],['Génesis',28,10],['Génesis',45,1]]],
        ['Éxodo y alianza','La liberación de Egipto, la Pascua y la alianza del Sinaí.',[['Éxodo',3,1],['Éxodo',12,1],['Éxodo',14,1],['Éxodo',19,1]]],
        ['La tierra y el reino','La entrada en la tierra, las tribus, la monarquía y la promesa davídica.',[['Josué',1,1],['Jueces',2,6],['Primer Libro de Samuel',16,1],['Segundo Libro de Samuel',7,1]]],
        ['Profetas, división y exilio','La denuncia profética, las crisis de los reinos y el destierro.',[['Primer Libro de los Reyes',12,1],['Amos',5,1],['Jeremías',31,31],['Segundo Libro de los Reyes',25,1]]],
        ['Retorno y esperanza','La reconstrucción, la fidelidad en las pruebas y la expectativa de salvación.',[['Esdras',1,1],['Nehemías',8,1],['Segundo Libro de los Macabeos',7,1],['Isaías',52,13]]],
        ['Jesucristo y la nueva alianza','La encarnación, el anuncio del Reino, la Pascua y la resurrección.',[[evangelios[2],1,26],[evangelios[1],1,14],[evangelios[0],26,26],[evangelios[3],20,1]]],
        ['La Iglesia apostólica','El don del Espíritu, el anuncio a las naciones y la esperanza de la creación renovada.',[['Hechos de los Apóstoles',2,1],['Hechos de los Apóstoles',15,1],['Carta a los Romanos',8,18],['Apocalipsis',21,1]]]
    ];
    function indexar(db, orden) {
        const grupos = new Map();
        for (const [key, items] of Object.entries(db || {})) {
            if (key === '__ranges' || !Array.isArray(items)) continue;
            const m = key.match(/^(.*)_(\d+)_(\d+)(?:-(\d+))?$/);
            const p = key.match(/^(.*?)(?:_(\d+))?_prefacio$/);
            if (!m && !p) continue;
            const libro = (m||p)[1], cap = Number((m||p)[2] || 0), desde = m ? Number(m[3]) : 0, hasta = m ? Number(m[4] || m[3]) : 0;
            if (!orden.has(libro)) continue;
            for (const c of items) {
                if (!c || typeof c.texto !== 'string') continue;
                const {nombre,reconocido}=separarAtribucion(c.autor);
                const clave=norm(nombre);
                if (!grupos.has(clave)) grupos.set(clave,{nombre,reconocido,alias:new Set(),entries:[]});
                const grupo=grupos.get(clave);
                grupo.alias.add(String(c.autor || 'Tradición'));
                grupo.entries.push({libro,cap,desde,hasta,comentario:c});
            }
        }
        grupos.forEach(g => g.entries.sort((a,b) => orden.get(a.libro)-orden.get(b.libro) || a.cap-b.cap || a.desde-b.desde || a.hasta-b.hasta || (a.comentario.orden||0)-(b.comentario.orden||0)));
        return [...grupos.values()].sort((a,b)=>a.nombre.localeCompare(b.nombre,'es'));
    }
    let dialog, body, title, back, catalogo=[], vista='inicio', previo=null, ticket=0, activador=null;
    function nodo(tag, texto, clase) {
        const e=document.createElement(tag);
        if(texto!==undefined && texto!==null)e.textContent=texto;
        if(clase)e.className=clase;
        return e;
    }
    function boton(texto, fn, clase='estudio-btn') {
        const b=nodo('button',texto,clase);b.type='button';b.addEventListener('click',fn);return b;
    }
    function enlace(texto, url) {
        const a=nodo('a',texto,'estudio-link');a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;
    }
    function crearDialogo() {
        if(dialog)return;
        const css=nodo('style');
        css.textContent='.estudio-autor-enlace{font:inherit;color:inherit;text-align:left;cursor:pointer;text-decoration:underline;text-underline-offset:3px;background:none;border:0;padding:2px}.estudio-dialog{width:min(96vw,960px);max-height:90dvh;max-width:96vw;border:1px solid #c2a66b;border-radius:18px;background:#fffdf8;color:#30251a;padding:0;font-family:system-ui,sans-serif;box-shadow:0 15px 55px #0004}.dark .estudio-dialog{background:#20252e;color:#f1e8d9}.estudio-dialog::backdrop{background:#14100eb0}.estudio-header{position:sticky;top:0;z-index:1;background:inherit;border-bottom:1px solid #b59a6555;padding:14px 18px;display:flex;align-items:center;gap:10px}.estudio-header h2{flex:1;font-size:1.3rem;font-weight:700;margin:0}.estudio-body{padding:18px;display:grid;gap:14px}.estudio-dialog h3{font-size:1.1rem;font-weight:700;margin:0}.estudio-muted{font-size:.87rem;opacity:.85;line-height:1.5}.estudio-btn,.estudio-link{border:1px solid #b59a6580;border-radius:10px;padding:9px 12px;color:inherit;background:transparent;text-align:left;cursor:pointer;min-height:38px;font-size:.9rem}.estudio-btn:hover,.estudio-card:hover,.estudio-link:hover{background:#b59a6518}.estudio-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,205px),1fr));gap:12px}.estudio-card{display:flex;flex-direction:column;gap:8px;border:1px solid #b59a6570;border-radius:14px;padding:15px;color:inherit;background:transparent;text-align:left;min-width:0}.estudio-card strong{font-size:1rem}.estudio-card.estudio-card-biografia{border-color:#b8860b;background:#b8860b08}.estudio-biografia-distintivo{align-self:flex-start;display:inline-flex;align-items:center;gap:5px;border:1px solid #b8860b80;border-radius:999px;padding:3px 8px;background:#b8860b14;color:#79540a;font-size:.75rem;font-weight:650;line-height:1.4}.dark .estudio-biografia-distintivo{color:#f1d48e;border-color:#d6ad567a;background:#d6ad561a}.estudio-monograma{width:50px;height:50px;display:grid;place-items:center;border-radius:50%;background:#b59a6526;font-family:Georgia,serif;font-size:1.45rem;font-weight:700}.estudio-filter{display:flex;gap:10px;flex-wrap:wrap}.estudio-field{display:grid;gap:5px;flex:1;min-width:150px;font-size:.86rem}.estudio-field input,.estudio-field select{border:1px solid #b59a6580;border-radius:9px;background:transparent;color:inherit;padding:9px;max-width:100%;width:100%}.dark .estudio-field option{background:#20252e;color:#f1e8d9}.estudio-entry{border:1px solid #b59a6550;border-radius:12px;padding:12px;line-height:1.6}.estudio-entry summary{cursor:pointer;font-weight:600}.estudio-prosa{white-space:pre-wrap;font-family:Georgia,serif;font-size:1rem;line-height:1.65;margin:12px 0;overflow-wrap:anywhere}.estudio-pasajes{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:14px;align-items:start}.estudio-pasajes p{margin:8px 0;line-height:1.55}.estudio-pasajes sup{font-size:.7em;opacity:.8}.estudio-dialog button:focus-visible,.estudio-dialog input:focus-visible,.estudio-dialog select:focus-visible,.estudio-autor-enlace:focus-visible,.estudio-link:focus-visible{outline:2px solid #b8860b;outline-offset:3px}';
        document.head.append(css);
        dialog=nodo('dialog',null,'estudio-dialog');dialog.setAttribute('aria-labelledby','estudio-titulo');
        const header=nodo('header',null,'estudio-header');
        back=boton('‹ Volver',()=>retroceder());back.setAttribute('aria-label','Volver en Estudio bíblico');
        title=nodo('h2','Estudio bíblico');title.id='estudio-titulo';
        const close=boton('Cerrar',()=>dialog.close());
        header.append(back,title,close);body=nodo('section',null,'estudio-body');dialog.append(header,body);document.body.append(dialog);
        dialog.addEventListener('close',()=>{ticket++;if(activador?.isConnected)activador.focus({preventScroll:true});});
    }
    function pantalla(nombre,t,guardar=true) {
        if(guardar)previo=vista;vista=nombre;title.textContent=t;back.hidden=nombre==='inicio';body.replaceChildren();dialog.scrollTop=0;
    }
    function retroceder() {
        ticket++;
        if(vista==='ficha')mostrarCatalogo(false);
        else if(vista==='paralelo')mostrarParalelos(false);
        else inicio();
    }
    function abrir() {
        crearDialogo();
        if(!dialog.open){activador=document.activeElement;cerrarPanelLumina();dialog.showModal();}
    }
    function inicio() {
        pantalla('inicio','Estudio bíblico');
        body.append(nodo('p','Profundizá en la Escritura de la mano de la Tradición.','estudio-muted'));
        const grid=nodo('div',null,'estudio-grid');
        for(const [nombre,desc,accion] of [
            ['Conocé a los Padres de la Iglesia','Explorá los autores de la Tradición y todos sus comentarios.',()=>mostrarCatalogo()],
            ['Evangelios en paralelo','Leé los relatos correspondientes y accedé a sus comentarios.',()=>mostrarParalelos()],
            ['Historia de la salvación','Recorré los grandes momentos del relato bíblico.',()=>mostrarHistoria()]
        ]){const b=boton('',accion,'estudio-card');b.append(nodo('strong',nombre),nodo('span',desc,'estudio-muted'));grid.append(b);}
        body.append(grid);
    }
    async function cargarIndice() {
        const completa=await asegurarComentariosCargados({silencioso:true});
        catalogo=indexar(comentariosDB,ORDEN_LIBROS_BIBLICOS);
        return completa;
    }
    function avisoIncompleto(completa) {
        if(!completa)body.append(nodo('p','No se pudieron cargar todas las fuentes de la Tradición. Se muestran los comentarios disponibles; volvé a intentar con conexión.','estudio-muted'));
    }
    async function mostrarCatalogo(guardar=true) {
        pantalla('catalogo','Conocé a los Padres de la Iglesia',guardar);
        const id=++ticket;body.append(nodo('p','Cargando la biblioteca de la Tradición…','estudio-muted'));
        let completa=false;try{completa=await cargarIndice();}catch(e){console.error(e);}
        if(id!==ticket||!dialog.open)return;
        body.replaceChildren();avisoIncompleto(completa);
        body.append(nodo('p','Incluye también otros autores eclesiásticos y atribuciones no identificadas. Los nombres de las fuentes se conservan.','estudio-muted'));
        const label=nodo('label','Buscar autor','estudio-field'), input=nodo('input');input.type='search';input.placeholder='Nombre o atribución';label.append(input);
        const contador=nodo('p',null,'estudio-muted'), grid=nodo('div',null,'estudio-grid');body.append(label,contador,grid);
        let pagina=0, verOtros=false;
        const nav=nodo('div',null,'estudio-filter'), extra=nodo('div');
        body.append(nav,extra);
        function tarjeta(g){
            const p=mapaAlias.get(norm(g.nombre)), b=boton('',()=>mostrarFicha(g.nombre),'estudio-card');
            const icon=nodo('span',g.nombre.split(/\s+/).filter(x=>!/^san(to|ta)?$/i.test(x)).slice(0,2).map(x=>x[0]).join('').toUpperCase()||'T','estudio-monograma');icon.setAttribute('aria-hidden','true');
            b.append(icon,nodo('strong',g.nombre));
            if(p?.bio && p.bio.trim()){
                b.classList.add('estudio-card-biografia');
                const distintivo=nodo('span','Biografía disponible','estudio-biografia-distintivo');
                const marca=nodo('span','✓');marca.setAttribute('aria-hidden','true');distintivo.prepend(marca);
                b.append(distintivo);
            }
            b.append(nodo('span',p?.clase||clasificar(g.nombre),'estudio-muted'));
            b.append(nodo('span',p?.compilador?'Conocé al compilador de la Catena Aurea':g.entries.length+' '+(g.entries.length===1?'comentario':'comentarios'),'estudio-muted'));return b;
        }
        function render(){
            const q=norm(input.value), coincide=g=>norm(g.nombre).includes(q)||[...g.alias].some(a=>norm(a).includes(q));
            const compilador=perfiles.find(p=>p.compilador);
            const tomas=catalogo.find(g=>norm(g.nombre)===norm(compilador.nombre))||{nombre:compilador.nombre,alias:new Set(compilador.alias),entries:[],reconocido:true};
            const grupos=catalogo.filter(g=>norm(g.nombre)!==norm(compilador.nombre));
            const principales=[tomas,...grupos.filter(g=>g.reconocido)].filter(coincide);
            const restantes=grupos.filter(g=>!g.reconocido&&coincide(g));
            const lista=verOtros?restantes:principales;
            contador.textContent=principales.length+' fichas de autores y fuentes catalogadas'+(restantes.length?' · '+restantes.length+' agrupaciones pendientes de revisión':'');
            grid.replaceChildren();nav.replaceChildren();extra.replaceChildren();
            const total=Math.max(1,Math.ceil(lista.length/24));pagina=Math.min(pagina,total-1);
            lista.slice(pagina*24,pagina*24+24).forEach(g=>grid.append(tarjeta(g)));
            if(!lista.length)grid.append(nodo('p','No hay coincidencias en esta sección.','estudio-muted'));
            if(total>1){const ant=boton('Anterior',()=>{pagina--;render();});ant.disabled=pagina===0;const sig=boton('Siguiente',()=>{pagina++;render();});sig.disabled=pagina===total-1;nav.append(ant,nodo('span',(pagina+1)+' / '+total,'estudio-muted'),sig);}
            if(restantes.length||verOtros){extra.append(boton(verOtros?'Volver a los autores catalogados':'Ver otras atribuciones ('+restantes.length+')',()=>{verOtros=!verOtros;pagina=0;render();}));if(!verOtros)extra.append(nodo('p','Las atribuciones aún no identificadas se mantienen aparte para no confundir una referencia bibliográfica con una persona.','estudio-muted'));}
        }
        input.addEventListener('input',()=>{pagina=0;render();});render();
    }
    async function mostrarFicha(nombre) {
        pantalla('ficha',nombre);const id=++ticket;body.append(nodo('p','Cargando comentarios…','estudio-muted'));
        let completa=false;try{completa=await cargarIndice();}catch(e){console.error(e);}
        if(id!==ticket||!dialog.open)return;
        const g=catalogo.find(x=>norm(x.nombre)===norm(claveAutor(nombre)));const p=mapaAlias.get(norm(claveAutor(nombre)));
        title.textContent=g?.nombre||claveAutor(nombre);body.replaceChildren();avisoIncompleto(completa);
        if(p){body.append(nodo('p',p.fechas+' · '+p.clase,'estudio-muted'),nodo('p',p.bio),nodo('h3','Obras principales'),nodo('p',p.obras));
            if(p.memoria)body.append(nodo('p','Memoria en el calendario romano general: '+p.memoria+' (según el rango litúrgico correspondiente).','estudio-muted'));
            const url='https://www.vatican.va/content/benedict-xvi/es/audiences/'+p.fuente.slice(0,4)+'/documents/hf_ben-xvi_aud_'+p.fuente+'.html';body.append(enlace('Fuente: catequesis de Benedicto XVI',url));
        }else{body.append(nodo('p',clasificar(nombre)+' · La ficha biográfica todavía no está documentada. Se conserva la atribución de la fuente, sin identificarla por conjetura.','estudio-muted'));}
        if(p?.compilador){body.append(nodo('h3','Su legado en Lumina'),nodo('p','Los comentarios de la Catena Aurea se atribuyen a sus autores originales. Explorá su colección de testimonios desde la biblioteca patrística.'),boton('Explorar los autores de la Catena',()=>mostrarCatalogo()));if(!g)return;}
        if(!g){body.append(nodo('p','No hay comentarios disponibles para esta atribución.'));return;}
        body.append(nodo('h3','Sus comentarios en Lumina'),nodo('p',g.entries.length+' entradas, sin multiplicar los comentarios que abarcan varios versículos. La atribución original aparece en cada comentario.','estudio-muted'));
        const filtros=nodo('div',null,'estudio-filter');
        const campo=(t)=>{const l=nodo('label',t,'estudio-field'),s=nodo('select');l.append(s);filtros.append(l);return s;};
        const libroSel=campo('Libro'),capSel=campo('Capítulo'),lista=nodo('div',null,'estudio-body'), nav=nodo('div',null,'estudio-filter');lista.style.padding='0';
        function op(s,v,t){const o=nodo('option',t);o.value=v;s.append(o);}
        const libros=[...new Set(g.entries.map(e=>e.libro))];libros.forEach(l=>op(libroSel,l,l));
        let pagina=0;function caps(){capSel.replaceChildren();op(capSel,'','Todos');[...new Set(g.entries.filter(e=>e.libro===libroSel.value).map(e=>e.cap))].forEach(c=>op(capSel,String(c),c?'Capítulo '+c:'Prefacio'));pagina=0;render();}
        function render(){const items=g.entries.filter(e=>e.libro===libroSel.value&&(capSel.value===''||e.cap===Number(capSel.value)));const total=Math.max(1,Math.ceil(items.length/20));pagina=Math.max(0,Math.min(pagina,total-1));lista.replaceChildren();nav.replaceChildren();
            for(const e of items.slice(pagina*20,pagina*20+20)){
                const d=nodo('details',null,'estudio-entry');const ref=e.desde===0?formatearReferenciaPrefacio(e.libro,e.cap):formatearReferenciaRangoTradicion(e.libro,e.cap,e.desde,e.hasta);
                d.append(nodo('summary',ref+' · '+String(e.comentario.autor||'Tradición')),nodo('p',e.comentario.texto,'estudio-prosa'),boton(e.desde?'Ir al pasaje y comentario':'Abrir prefacio',()=>irComentario(e)));lista.append(d);
            }
            const prev=boton('Anterior',()=>{pagina--;render();});prev.disabled=pagina===0;const next=boton('Siguiente',()=>{pagina++;render();});next.disabled=pagina>=total-1;
            nav.append(prev,nodo('span',(pagina+1)+' / '+total+' · '+items.length+' comentarios','estudio-muted'),next);
        }
        libroSel.addEventListener('change',caps);capSel.addEventListener('change',()=>{pagina=0;render();});body.append(filtros,lista,nav);caps();
    }
    async function irComentario(e) {
        dialog.close();
        try{
            if(e.desde===0){const idx=obtenerComentariosPrefacio(e.libro,e.cap).indexOf(e.comentario);await abrirPrefacio(e.libro,e.cap,{idxLlegada:idx});return;}
            if(!await asegurarBibliaCargada({mostrar:false})){lanzarToast('No se pudo cargar la Biblia.');return;}
            const v=obtenerVersiculosLeiblesCapitulo(e.libro,e.cap).find(n=>n>=e.desde&&n<=e.hasta);
            if(v===undefined){lanzarToast('El pasaje no está disponible en esta edición.');return;}
            await irAVersiculo(e.libro,e.cap,v);
            const idx=obtenerComentarios(e.libro,e.cap,v).indexOf(e.comentario);
            await abrirPanel(e.libro,e.cap,v,obtenerTextoReferenciaBiblica(e.libro,e.cap,v),{tipoLlegada:'tradicion',idxLlegada:idx});
        }catch(err){console.error(err);lanzarToast('No se pudo abrir el comentario.');}
    }
    function mostrarParalelos(guardar=true) {
        pantalla('paralelos','Evangelios en paralelo',guardar);
        body.append(nodo('p','Selección inicial de relatos correspondientes. No se presupone que todas las narraciones sean idénticas.','estudio-muted'));
        const grid=nodo('div',null,'estudio-grid');paralelos.forEach((p,i)=>{const b=boton('',()=>mostrarParalelo(i),'estudio-card');b.append(nodo('strong',p[0]),nodo('span',p[1].map(r=>evangelios[r[0]].split(' ').pop()+' '+r[1]+','+r[2]+'-'+r[3]).join(' · '),'estudio-muted'));grid.append(b);});body.append(grid);
    }
    async function mostrarParalelo(i) {
        const p=paralelos[i];pantalla('paralelo',p[0]);const id=++ticket;
        body.append(nodo('p','Cargando los textos bíblicos…','estudio-muted'));
        let ok=false;try{ok=await asegurarBibliaCargada({mostrar:false});}catch(e){console.error(e);}
        if(id!==ticket||!dialog.open)return;body.replaceChildren();
        if(!ok){body.append(nodo('p','No se pudo cargar la Biblia. Volvé a intentar con conexión.'));return;}
        if(p[2])body.append(nodo('p',p[2],'estudio-muted'));
        const grid=nodo('div',null,'estudio-pasajes');for(const [e,c,d,h] of p[1]){
            const l=evangelios[e], card=nodo('article',null,'estudio-entry');card.append(nodo('h3',formatearReferenciaRangoTradicion(l,c,d,h)));
            const versos=obtenerPasajeLectio(l,c,d,h);for(const v of versos){const row=nodo('p');row.append(nodo('sup',String(v.versiculo)+' '),document.createTextNode(v.texto));row.append(document.createTextNode(' '),boton('Tradición',()=>abrirPasaje(l,c,v.versiculo,true)));card.append(row);}
            if(!versos.length)card.append(nodo('p','Pasaje no disponible.','estudio-muted'));else card.append(boton('Ir al pasaje',()=>abrirPasaje(l,c,versos[0].versiculo,false)));
            grid.append(card);
        }body.append(grid);
    }
    async function abrirPasaje(l,c,v,tradicion=false){dialog.close();try{if(!await asegurarBibliaCargada({mostrar:false})||!referenciaBiblicaDisponible(l,c,v)){lanzarToast('Pasaje no disponible.');return;}await irAVersiculo(l,c,v);if(tradicion)await abrirPanel(l,c,v,obtenerTextoReferenciaBiblica(l,c,v));}catch(e){console.error(e);lanzarToast('No se pudo abrir el pasaje.');}}
    function mostrarHistoria(){pantalla('historia','Historia de la salvación');body.append(nodo('p','Itinerario teológico y narrativo de la Biblia, no una cronología arqueológica. Las referencias son puntos de entrada a cada episodio.','estudio-muted'));for(const [t,desc,refs] of historia){const card=nodo('article',null,'estudio-entry');card.append(nodo('h3',t),nodo('p',desc));const r=nodo('div',null,'estudio-filter');refs.forEach(([l,c,v])=>r.append(boton(l+' '+c+','+v,()=>abrirPasaje(l,c,v))));card.append(r);body.append(card);}}
    window.abrirEstudioLumina=()=>{abrir();inicio();};
    document.addEventListener('click',event=>{const b=event.target.closest?.('.estudio-autor-enlace');if(!b)return;const nombre=b.textContent;abrir();mostrarFicha(claveAutor(nombre));});
    // Pure indexing is exposed only for the test harness when there is no real browser.
    if(typeof window.__luminaEstudioTest==='function')window.__luminaEstudioTest({indexar,claveAutor,separarAtribucion,paralelos,historia,perfiles});
})();
