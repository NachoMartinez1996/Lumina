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
    // Fichas editoriales: biografías y contextos de fuentes. Las atribuciones originales no se alteran.
    perfiles.push(...[
    {
        "nombre": "Alcuino",
        "alias": [],
        "fechas": "c. 735–804",
        "clase": "Autor eclesiástico medieval",
        "bio": "Educado en York, fue maestro en la corte de Carlomagno y dirigió la abadía de San Martín de Tours. Su enseñanza y sus escritos ayudaron a transmitir la cultura bíblica y patrística durante la renovación intelectual carolingia.",
        "obras": "Comentario al Evangelio de Juan; tratados teológicos; cartas.",
        "fuenteUrl": "https://academic.oup.com/reference/62384/reference-article-abstract/555060455",
        "tipo": "persona"
    },
    {
        "nombre": "Alcuino y Beda (atribución conjunta)",
        "alias": [],
        "fechas": "Tradición medieval",
        "clase": "Fuente o atribución colectiva",
        "bio": "Esta etiqueta reúne los nombres de Alcuino de York y Beda el Venerable, dos transmisores de la exégesis latina. No demuestra que redactaran juntos un comentario: Beda murió antes de la actividad literaria de Alcuino. Puede señalar una tradición compartida o una coincidencia de testimonios. Se conserva la atribución conjunta sin duplicar el pasaje.",
        "obras": "Comentarios bíblicos transmitidos bajo ambos nombres.",
        "fuenteUrl": "https://gloss-e.irht.cnrs.fr/php/page.php?id=82",
        "tipo": "fuente"
    },
    {
        "nombre": "Ambrosiaster",
        "alias": [],
        "fechas": "Segunda mitad del siglo IV",
        "clase": "Autor latino anónimo",
        "bio": "Nombre convencional del exegeta que redactó en Roma un comentario a las cartas paulinas durante el pontificado de Dámaso. Sus escritos circularon bajo nombres ajenos; no debe confundirse con san Ambrosio de Milán. Se desconoce su identidad civil.",
        "obras": "Comentario a trece cartas de Pablo; Cuestiones sobre el Antiguo y el Nuevo Testamento, tradicionalmente vinculadas al mismo autor.",
        "fuenteUrl": "https://academic.oup.com/edited-volume/61673/chapter-abstract/548069145",
        "tipo": "fuente"
    },
    {
        "nombre": "Concilio de Constantinopla (V ecuménico)",
        "alias": [],
        "fechas": "553",
        "clase": "Fuente conciliar · V concilio ecuménico",
        "bio": "Celebrado en Constantinopla bajo Justiniano I. Reafirmó la fe de los concilios anteriores y condenó los llamados Tres Capítulos en el contexto de las controversias cristológicas posteriores a Calcedonia. Las citas conciliares son testimonios colectivos, no comentarios de una persona concreta.",
        "obras": "Decretos y anatematismos del II Concilio de Constantinopla.",
        "fuenteUrl": "https://adfonteslibrary.org/councils-seven",
        "tipo": "fuente"
    },
    {
        "nombre": "Concilio de Éfeso",
        "alias": [],
        "fechas": "431",
        "clase": "Fuente conciliar · III concilio ecuménico",
        "bio": "Reunido durante la controversia entre Cirilo de Alejandría y Nestorio, afirmó la unidad personal de Cristo, fundamento de la confesión de María como Theotokos, Madre de Dios. Las actas contienen intervenciones de diversos obispos y documentos recibidos por el concilio.",
        "obras": "Actas, cartas y decretos conciliares.",
        "fuenteUrl": "https://www.newadvent.org/fathers/3810.htm",
        "tipo": "fuente"
    },
    {
        "nombre": "Dídimo el Ciego",
        "alias": [],
        "fechas": "c. 313–398",
        "clase": "Autor eclesiástico antiguo",
        "bio": "Maestro cristiano de Alejandría, ciego desde su infancia, desarrolló una extensa actividad docente y exegética. Su obra testimonia la recepción de Orígenes y la reflexión sobre la Trinidad. Parte de su legado fue cuestionado en las controversias origenistas posteriores a su muerte.",
        "obras": "Sobre el Espíritu Santo; comentarios a Génesis, Job, Salmos y Zacarías.",
        "fuenteUrl": "https://ccdl.claremont.edu/digital/collection/cce/id/735/",
        "tipo": "persona"
    },
    {
        "nombre": "Eusebio de Cesarea",
        "alias": [],
        "fechas": "c. 260–339/340",
        "clase": "Obispo, historiador y autor eclesiástico antiguo",
        "bio": "Obispo de Cesarea de Palestina, conservó numerosos testimonios del cristianismo anterior a Constantino. Participó en Nicea y su posición teológica debe comprenderse dentro de las controversias trinitarias del siglo IV. Su labor documental resulta fundamental para conocer la Iglesia antigua.",
        "obras": "Historia eclesiástica; Preparación evangélica; Demostración evangélica; Vida de Constantino.",
        "fuenteUrl": "https://www.saet.ac.uk/Christianity/EusebiusofCaesarea",
        "tipo": "persona"
    },
    {
        "nombre": "Expositor griego (anónimo)",
        "alias": [],
        "fechas": "Antigüedad tardía y tradición bizantina",
        "clase": "Atribución anónima o discutida",
        "bio": "Designación editorial que recoge pasajes procedentes de cadenas exegéticas griegas cuando la identidad del autor no está precisada. No implica que todos los fragmentos pertenezcan a una misma persona. Los textos transmiten interpretaciones de diferentes tradiciones orientales.",
        "obras": "Cadenas griegas de comentarios bíblicos.",
        "fuenteUrl": "https://gloss-e.irht.cnrs.fr/php/page.php?id=82",
        "tipo": "fuente"
    },
    {
        "nombre": "Flavio Josefo",
        "alias": [],
        "fechas": "37/38–después de 100",
        "clase": "Historiador judío antiguo · No autor patrístico",
        "bio": "Sacerdote judío que participó en la guerra contra Roma y posteriormente escribió en griego bajo el patrocinio de los Flavios. Sus obras proporcionan contexto histórico sobre Judea, el Segundo Templo y el entorno del Nuevo Testamento. No fue Padre de la Iglesia ni escritor cristiano.",
        "obras": "Antigüedades judías; La guerra de los judíos; Contra Apión; Autobiografía.",
        "fuenteUrl": "https://academic.oup.com/edited-volume/61673/chapter-abstract/549652282",
        "tipo": "persona"
    },
    {
        "nombre": "Genadio de Marsella",
        "alias": [],
        "fechas": "Finales del siglo V",
        "clase": "Autor eclesiástico antiguo",
        "bio": "Presbítero de Marsella del que se conocen pocos datos personales. Continuó el catálogo de escritores cristianos iniciado por Jerónimo y participó en los debates doctrinales de su época. Su testimonio permite conocer obras antiguas hoy perdidas.",
        "obras": "Sobre los hombres ilustres; Sobre los dogmas eclesiásticos (atribuido).",
        "fuenteUrl": "https://www.newadvent.org/cathen/06417a.htm",
        "tipo": "persona"
    },
    {
        "nombre": "Glosa",
        "alias": [],
        "fechas": "Tradición exegética medieval",
        "clase": "Fuente o atribución colectiva",
        "bio": "Una glosa es una explicación breve del texto bíblico transmitida junto a él o reunida en compilaciones. En la Catena, la etiqueta puede remitir a diferentes tradiciones de glosas, sin designar necesariamente un autor único ni una edición determinada.",
        "obras": "Glosas y comentarios bíblicos medievales.",
        "fuenteUrl": "https://www.newmanreader.org/works/fathers/catena.html",
        "tipo": "fuente"
    },
    {
        "nombre": "Glosa interlineal",
        "alias": [],
        "fechas": "Siglos XI–XIII · desarrollo medieval",
        "clase": "Fuente o atribución colectiva",
        "bio": "Conjunto de anotaciones breves dispuestas entre las líneas del texto bíblico latino. Ayudan a precisar palabras, expresiones y relaciones entre pasajes. Su transmisión es colectiva y no debe atribuirse íntegramente a un solo maestro.",
        "obras": "Tradición de la glosa bíblica interlineal.",
        "fuenteUrl": "https://gloss-e.irht.cnrs.fr/",
        "tipo": "fuente"
    },
    {
        "nombre": "Glosa ordinaria",
        "alias": [],
        "fechas": "Desde fines del siglo XI y siglo XII",
        "clase": "Fuente o atribución colectiva",
        "bio": "Compilación medieval de explicaciones bíblicas, formada en ambientes escolares y transmitida en sucesivas versiones. Reúne interpretaciones de los Padres y de maestros medievales. Fue una herramienta central para la enseñanza de la Escritura en Occidente.",
        "obras": "Glossa ordinaria de la Biblia latina.",
        "fuenteUrl": "https://gloss-e.irht.cnrs.fr/",
        "tipo": "fuente"
    },
    {
        "nombre": "Haymo (atribución de la Catena)",
        "alias": [],
        "fechas": "Siglo IX",
        "clase": "Atribución de identidad discutida",
        "bio": "El nombre Haymo aparece en tradiciones de comentarios y homiliarios carolingios. Se ha atribuido parte de este corpus tanto a Haymo de Halberstadt, obispo, como a Haimo de Auxerre, monje y exegeta. Sin cotejar cada pasaje no corresponde escoger una identidad definitiva.",
        "obras": "Homiliarios y comentarios bíblicos transmitidos bajo el nombre Haymo.",
        "fuenteUrl": "https://archives.collections.ed.ac.uk/repositories/2/archival_objects/140968",
        "tipo": "fuente"
    },
    {
        "nombre": "Introducción general de la Catena Aurea",
        "alias": [],
        "fechas": "Tradición editorial de la obra",
        "clase": "Fuente editorial",
        "bio": "Agrupa materiales introductorios de la edición utilizada por Lumina. Presentan el propósito o la organización de la recopilación. La etiqueta por sí sola no demuestra que cada fragmento sea una introducción original escrita por santo Tomás.",
        "obras": "Materiales introductorios y prefacios de la Catena Aurea.",
        "fuenteUrl": "https://www.newmanreader.org/works/fathers/catena.html",
        "tipo": "fuente"
    },
    {
        "nombre": "Pedro Alfonso",
        "alias": [],
        "fechas": "Activo entre 1106 y 1126",
        "clase": "Autor medieval · converso del judaísmo",
        "bio": "Intelectual procedente de la península ibérica, bautizado en Huesca en 1106. Difundió en latín saberes científicos y narrativos de otras tradiciones. Su diálogo apologético refleja las controversias religiosas medievales y debe leerse en su contexto, no como una formulación del magisterio actual.",
        "obras": "Dialogus contra Iudaeos; Disciplina clericalis; escritos astronómicos.",
        "fuenteUrl": "https://bibliotequesbh.uab.cat/bicore/publiques/autor.php?autorid=242",
        "tipo": "persona"
    },
    {
        "nombre": "Próspero (atribución de la Catena)",
        "alias": [],
        "fechas": "Probablemente siglo V",
        "clase": "Atribución de identidad por verificar",
        "bio": "El nombre recuerda a Próspero de Aquitania, autor relacionado con la defensa de la teología agustiniana de la gracia. Su correspondencia con Agustín está documentada, pero la referencia de la edición de Lumina requiere cotejo antes de identificar definitivamente el pasaje con él.",
        "obras": "Correspondencia y escritos sobre la gracia vinculados a Próspero de Aquitania.",
        "fuenteUrl": "https://scholarly.romanletters.org/letters/augustine_hippo/225/",
        "tipo": "fuente"
    },
    {
        "nombre": "Pseudo-Agustín",
        "alias": [],
        "fechas": "Antigüedad tardía y tradición posterior",
        "clase": "Atribución anónima o discutida",
        "bio": "Designación para textos transmitidos bajo el nombre de Agustín cuya autoría auténtica no se acepta o está en discusión. No constituye una identidad individual. Algunas obras tradicionalmente atribuidas a Agustín se relacionan con Ambrosiaster u otros autores; cada identificación exige un examen particular.",
        "obras": "Escritos pseudoagustinianos; Cuestiones sobre el Antiguo y el Nuevo Testamento, según las atribuciones de la edición.",
        "fuenteUrl": "https://gloss-e.irht.cnrs.fr/php/page.php?id=82",
        "tipo": "fuente"
    },
    {
        "nombre": "Pseudo-Crisóstomo",
        "alias": [],
        "fechas": "Antigüedad tardía y tradición posterior",
        "clase": "Atribución anónima o discutida",
        "bio": "Agrupa obras atribuidas en su transmisión a Juan Crisóstomo que no se consideran auténticas. Una fuente destacada de la Catena es el Opus imperfectum in Matthaeum, comentario latino antiguo transmitido bajo su nombre. Su autor no está identificado con certeza; su contexto doctrinal difiere del de Crisóstomo.",
        "obras": "Opus imperfectum in Matthaeum y otros textos pseudo-crisostómicos.",
        "fuenteUrl": "https://gloss-e.irht.cnrs.fr/php/editions_chapitre.php?affichage=&chapitre=55_19&id=catena&numLivre=55",
        "tipo": "fuente"
    },
    {
        "nombre": "Pseudo-Dionisio Areopagita",
        "alias": [],
        "fechas": "Fines del siglo V o comienzos del VI",
        "clase": "Autor cristiano de identidad desconocida",
        "bio": "Teólogo de lengua griega que escribió bajo el nombre del ateniense mencionado en Hechos 17,34. La investigación histórica sitúa sus tratados varios siglos después del personaje bíblico. Su reflexión sobre los nombres divinos, la liturgia y el conocimiento de Dios influyó profundamente en la teología oriental y occidental, incluido Tomás de Aquino.",
        "obras": "Sobre los nombres divinos; Jerarquía celeste; Jerarquía eclesiástica; Teología mística; cartas.",
        "fuenteUrl": "https://plato.stanford.edu/entries/pseudo-dionysius-areopagite/",
        "tipo": "fuente"
    },
    {
        "nombre": "Pseudo-Jerónimo",
        "alias": [],
        "fechas": "Antigüedad tardía y Edad Media",
        "clase": "Atribución anónima o discutida",
        "bio": "Agrupa textos que circularon con el nombre de Jerónimo pero cuya autenticidad no está establecida o ha sido descartada. Entre las fuentes de la Catena figura una exposición del Evangelio de Marcos atribuida tradicionalmente a él. No se presupone un autor común para todos los fragmentos.",
        "obras": "Comentarios y textos pseudojeronimianos, entre ellos la exposición sobre Marcos.",
        "fuenteUrl": "https://gloss-e.irht.cnrs.fr/php/editions_chapitre.php?affichage=&chapitre=56_1&id=catena&numLivre=56",
        "tipo": "fuente"
    },
    {
        "nombre": "Pseudo-Orígenes",
        "alias": [],
        "fechas": "Antigüedad tardía y tradición posterior",
        "clase": "Atribución anónima o discutida",
        "bio": "Designa textos transmitidos bajo el nombre de Orígenes cuya autenticidad es dudosa o rechazada. La autoridad de su escuela favoreció la circulación de escritos bajo su nombre. No identifica necesariamente a un único autor ni permite atribuirle a Orígenes sus afirmaciones.",
        "obras": "Escritos exegéticos transmitidos bajo el nombre de Orígenes.",
        "fuenteUrl": "https://gloss-e.irht.cnrs.fr/php/page.php?id=82",
        "tipo": "fuente"
    },
    {
        "nombre": "San Anselmo de Canterbury",
        "alias": [],
        "fechas": "1033/1034–1109",
        "clase": "Doctor de la Iglesia · Teólogo medieval",
        "bio": "Monje y abad de Bec, llegó a ser arzobispo de Canterbury. Buscó comprender racionalmente la fe que profesaba y reflexionó sobre Dios, la libertad y la encarnación redentora. Es una figura decisiva de la teología medieval.",
        "obras": "Monologion; Proslogion; Cur Deus homo; Sobre la verdad.",
        "fuenteUrl": "https://www.vatican.va/content/benedict-xvi/es/audiences/2009/documents/hf_ben-xvi_aud_20090923.html",
        "tipo": "persona",
        "memoria": "21 de abril"
    },
    {
        "nombre": "San Atanasio",
        "alias": [],
        "fechas": "c. 295–373",
        "clase": "Padre y Doctor de la Iglesia",
        "bio": "Obispo de Alejandría y defensor de la confesión de Nicea acerca de la plena divinidad del Hijo. Sufrió varios destierros en las controversias arrianas. Su teología de la encarnación vincula la salvación humana con la verdadera divinidad de Cristo.",
        "obras": "Sobre la encarnación del Verbo; Discursos contra los arrianos; Vida de Antonio.",
        "fuenteUrl": "https://www.vatican.va/content/benedict-xvi/es/audiences/2007/documents/hf_ben-xvi_aud_20070620.html",
        "tipo": "persona",
        "memoria": "2 de mayo"
    },
    {
        "nombre": "San Basilio Magno",
        "alias": [],
        "fechas": "c. 330–379",
        "clase": "Padre y Doctor de la Iglesia",
        "bio": "Obispo de Cesarea de Capadocia, uno de los Padres capadocios. Contribuyó a la teología del Espíritu Santo, la vida monástica comunitaria y la atención organizada a los pobres. Su predicación enlaza la contemplación de la creación con la responsabilidad cristiana.",
        "obras": "Hexaémeron; Sobre el Espíritu Santo; reglas monásticas; homilías.",
        "fuenteUrl": "https://www.vatican.va/content/benedict-xvi/es/audiences/2007/documents/hf_ben-xvi_aud_20070704.html",
        "tipo": "persona",
        "memoria": "2 de enero (junto con san Gregorio Nacianceno)"
    },
    {
        "nombre": "San Cipriano de Cartago",
        "alias": [],
        "fechas": "c. 200–258",
        "clase": "Padre de la Iglesia · Obispo y mártir",
        "bio": "Obispo de Cartago, afrontó las persecuciones romanas y las controversias sobre la reconciliación de los cristianos que habían renegado de la fe. Su obra insiste en la unidad eclesial, la oración y la responsabilidad episcopal. Murió mártir bajo Valeriano.",
        "obras": "Sobre la unidad de la Iglesia; Sobre la oración del Señor; Sobre los lapsos; cartas.",
        "fuenteUrl": "https://www.vatican.va/content/benedict-xvi/es/audiences/2007/documents/hf_ben-xvi_aud_20070606.html",
        "tipo": "persona",
        "memoria": "16 de septiembre (junto con san Cornelio)"
    },
    {
        "nombre": "San Cirilo de Jerusalén",
        "alias": [],
        "fechas": "c. 315–386/387",
        "clase": "Padre y Doctor de la Iglesia",
        "bio": "Obispo de Jerusalén durante las controversias trinitarias del siglo IV. Sus catequesis preparan a los candidatos al bautismo y explican la iniciación cristiana mediante las Escrituras, el símbolo de la fe y la liturgia.",
        "obras": "Catequesis bautismales; catequesis mistagógicas transmitidas en su tradición.",
        "fuenteUrl": "https://www.vatican.va/content/benedict-xvi/es/audiences/2007/documents/hf_ben-xvi_aud_20070627.html",
        "tipo": "persona",
        "memoria": "18 de marzo"
    },
    {
        "nombre": "San Dionisio de Alejandría",
        "alias": [],
        "fechas": "c. 190–264/265",
        "clase": "Padre de la Iglesia · Obispo",
        "bio": "Discípulo de la tradición exegética de Orígenes y obispo de Alejandría. Acompañó a su comunidad durante persecuciones y epidemias y abordó controversias doctrinales y disciplinarias. Comparó el lenguaje del Apocalipsis con el del Evangelio de Juan.",
        "obras": "Cartas pastorales; fragmentos Sobre las promesas y otros tratados.",
        "fuenteUrl": "https://www.newadvent.org/cathen/05011a.htm",
        "tipo": "persona"
    },
    {
        "nombre": "San Epifanio de Salamina",
        "alias": [],
        "fechas": "c. 315–403",
        "clase": "Padre de la Iglesia · Obispo",
        "bio": "Monje y posteriormente obispo de Salamina, en Chipre. Recopiló información sobre numerosas corrientes religiosas y doctrinas antiguas para defender la fe de la Iglesia. Su obra es históricamente valiosa, aunque sus juicios polémicos requieren contextualización.",
        "obras": "Panarion; Ancoratus; Sobre los pesos y las medidas.",
        "fuenteUrl": "https://www.newadvent.org/cathen/13393b.htm",
        "tipo": "persona"
    },
    {
        "nombre": "San Fulgencio de Ruspe",
        "alias": [],
        "fechas": "c. 467–533",
        "clase": "Padre de la Iglesia · Obispo",
        "bio": "Obispo norteafricano durante la dominación vándala. Fue desterrado y defendió la teología trinitaria y la tradición agustiniana de la gracia. Su actividad literaria y pastoral ayudó a sostener a las comunidades católicas de su época.",
        "obras": "Sobre la fe, a Pedro; Contra Fabiano; tratados y cartas.",
        "fuenteUrl": "https://www.newadvent.org/cathen/06316a.htm",
        "tipo": "persona"
    },
    {
        "nombre": "San Gregorio de Nisa",
        "alias": [],
        "fechas": "c. 335–después de 394",
        "clase": "Padre de la Iglesia · Obispo capadocio",
        "bio": "Hermano de Basilio Magno y de Macrina. Participó en el Concilio de Constantinopla de 381 y desarrolló una reflexión sobre la Trinidad, la dignidad humana y el crecimiento espiritual. Su exégesis contempla el itinerario del ser humano hacia Dios.",
        "obras": "Vida de Moisés; Sobre la creación del hombre; Gran discurso catequético; homilías sobre el Cantar.",
        "fuenteUrl": "https://www.vatican.va/content/benedict-xvi/es/audiences/2007/documents/hf_ben-xvi_aud_20070829.html",
        "tipo": "persona"
    },
    {
        "nombre": "San Gregorio Nacianceno",
        "alias": [],
        "fechas": "c. 329/330–c. 390",
        "clase": "Padre y Doctor de la Iglesia",
        "bio": "Amigo de Basilio, fue obispo y dirigió durante un breve período la Iglesia de Constantinopla. Sus discursos teológicos defendieron la divinidad del Hijo y del Espíritu Santo. La poesía y la oración ocupan un lugar importante en su obra.",
        "obras": "Discursos teológicos; poemas; cartas.",
        "fuenteUrl": "https://www.vatican.va/content/benedict-xvi/es/audiences/2007/documents/hf_ben-xvi_aud_20070808.html",
        "tipo": "persona",
        "memoria": "2 de enero (junto con san Basilio Magno)"
    },
    {
        "nombre": "San Isidoro de Pelusio",
        "alias": [],
        "fechas": "c. 360–c. 435/440",
        "clase": "Autor patrístico · Monje y presbítero",
        "bio": "Monje de la región de Pelusio, en Egipto. Su extensa correspondencia aborda la interpretación de la Biblia, la vida ascética y los deberes pastorales. Fue testigo de las controversias eclesiales de la primera mitad del siglo V.",
        "obras": "Colección de cartas exegéticas, espirituales y pastorales.",
        "fuenteUrl": "https://www.newadvent.org/cathen/08185c.htm",
        "tipo": "persona"
    },
    {
        "nombre": "San Isidoro de Sevilla",
        "alias": [],
        "fechas": "c. 560–636",
        "clase": "Padre y Doctor de la Iglesia",
        "bio": "Obispo de Sevilla en la Hispania visigoda. Reunió conocimientos de la cultura antigua y de la tradición cristiana para transmitirlos a las generaciones posteriores. Su labor enciclopédica y exegética contribuyó a la formación intelectual de la Edad Media.",
        "obras": "Etimologías; Sentencias; Cuestiones sobre el Antiguo Testamento; Sobre los oficios eclesiásticos.",
        "fuenteUrl": "https://www.vatican.va/content/benedict-xvi/es/audiences/2008/documents/hf_ben-xvi_aud_20080618.html",
        "tipo": "persona",
        "memoria": "4 de abril"
    },
    {
        "nombre": "San Juan Casiano",
        "alias": [],
        "fechas": "c. 360–c. 435",
        "clase": "Autor patrístico · Monje y presbítero",
        "bio": "Conoció las comunidades monásticas de Egipto y Oriente y transmitió su experiencia al Occidente latino, especialmente en Marsella. Sus escritos sobre la oración, el discernimiento y las virtudes influyeron en la tradición monástica; sus posiciones sobre la gracia deben situarse en los debates de su tiempo.",
        "obras": "Instituciones cenobíticas; Conferencias; Sobre la encarnación del Señor contra Nestorio.",
        "fuenteUrl": "https://www.newadvent.org/cathen/03404a.htm",
        "tipo": "persona"
    },
    {
        "nombre": "San Juan Damasceno",
        "alias": [],
        "fechas": "c. 675–749",
        "clase": "Padre y Doctor de la Iglesia",
        "bio": "Teólogo de lengua griega vinculado al monasterio de San Sabas, cerca de Jerusalén. Sistematizó la tradición doctrinal oriental y defendió las imágenes sagradas en relación con la encarnación del Verbo. Es una figura central de la patrística bizantina.",
        "obras": "Fuente del conocimiento; Exposición de la fe ortodoxa; discursos sobre las imágenes.",
        "fuenteUrl": "https://www.vatican.va/content/benedict-xvi/es/audiences/2009/documents/hf_ben-xvi_aud_20090506.html",
        "tipo": "persona",
        "memoria": "4 de diciembre"
    },
    {
        "nombre": "San León Magno",
        "alias": [],
        "fechas": "c. 400–461",
        "clase": "Padre y Doctor de la Iglesia · Obispo de Roma",
        "bio": "Obispo de Roma desde 440. Su enseñanza cristológica sobre la unidad de la persona de Cristo y la integridad de sus naturalezas fue decisiva en el Concilio de Calcedonia. Sus sermones vinculan el misterio de Cristo con la celebración litúrgica y la vida de los fieles.",
        "obras": "Sermones; cartas, entre ellas el Tomo a Flaviano.",
        "fuenteUrl": "https://www.vatican.va/content/benedict-xvi/es/audiences/2008/documents/hf_ben-xvi_aud_20080305.html",
        "tipo": "persona",
        "memoria": "10 de noviembre"
    },
    {
        "nombre": "San Máximo de Turín",
        "alias": [],
        "fechas": "Activo a fines del siglo IV y comienzos del V",
        "clase": "Padre de la Iglesia · Obispo",
        "bio": "Obispo de Turín, documentado hacia 398. Su predicación ilumina la vida de una comunidad cristiana en medio de las transformaciones sociales del Imperio romano. Explica los textos y las celebraciones bíblicas con una marcada finalidad pastoral.",
        "obras": "Sermones y homilías sobre la Escritura y las fiestas cristianas.",
        "fuenteUrl": "https://www.vatican.va/content/benedict-xvi/es/audiences/2007/documents/hf_ben-xvi_aud_20071031.html",
        "tipo": "persona"
    },
    {
        "nombre": "San Pedro Crisólogo",
        "alias": [],
        "fechas": "Fines del siglo IV–mediados del siglo V",
        "clase": "Padre y Doctor de la Iglesia",
        "bio": "Obispo de Rávena, conocido por su predicación concisa y de gran riqueza espiritual. Participó en el contexto de las controversias cristológicas anteriores a Calcedonia. Sus sermones explican el Evangelio y el misterio de la encarnación con sensibilidad pastoral.",
        "obras": "Colección de sermones; carta a Eutiques.",
        "fuenteUrl": "https://www.newadvent.org/cathen/11762c.htm",
        "tipo": "persona",
        "memoria": "30 de julio"
    },
    {
        "nombre": "Remigio de Auxerre",
        "alias": [
            "San Remigio",
            "Remigio"
        ],
        "fechas": "c. 841–c. 908",
        "clase": "Autor eclesiástico medieval · Monje y exegeta",
        "bio": "Monje y maestro carolingio vinculado a Auxerre. Comentó la Escritura y textos empleados en la enseñanza medieval. El prefacio de la edición de la Catena Aurea dirigida por John Henry Newman identifica expresamente al Remigio citado en Mateo con este exegeta, no con san Remigio de Reims. Se conservan las etiquetas históricas de la edición.",
        "obras": "Comentarios bíblicos, incluido el comentario a Mateo transmitido bajo su nombre; glosas escolares.",
        "fuenteUrl": "https://www.newmanreader.org/works/fathers/catena.html",
        "tipo": "persona"
    },
    {
        "nombre": "Severiano de Gábala",
        "alias": [],
        "fechas": "Fines del siglo IV–comienzos del V",
        "clase": "Obispo y autor eclesiástico antiguo",
        "bio": "Obispo de Gábala, en Siria, y predicador en Constantinopla. Participó en los conflictos eclesiales relacionados con Juan Crisóstomo. Sus homilías y comentarios prestan atención al relato bíblico y a la creación; parte de sus escritos circuló bajo otros nombres.",
        "obras": "Homilías sobre la creación; sermones y fragmentos exegéticos.",
        "fuenteUrl": "https://www.newadvent.org/cathen/13742b.htm",
        "tipo": "persona"
    },
    {
        "nombre": "Severo de Antioquía",
        "alias": [],
        "fechas": "c. 465–538",
        "clase": "Patriarca y teólogo de la tradición no calcedoniana",
        "bio": "Monje y patriarca de Antioquía entre 512 y 518. Fue uno de los principales defensores de la cristología miafisita contraria a la fórmula de Calcedonia. Es venerado en las Iglesias ortodoxas orientales; su legado se transmite especialmente en traducciones siríacas. Su presencia en la Catena no implica identidad confesional con todos los demás autores.",
        "obras": "Homilías catedralicias; cartas; tratados cristológicos.",
        "fuenteUrl": "https://ccdl.claremont.edu/digital/collection/cce/id/2209/",
        "tipo": "persona"
    },
    {
        "nombre": "Teodoreto de Ciro",
        "alias": [],
        "fechas": "c. 393–c. 458/466",
        "clase": "Obispo y autor eclesiástico antiguo",
        "bio": "Obispo de Ciro, en Siria, y destacado representante de la tradición exegética antioquena. Participó en las controversias cristológicas del siglo V. Fue depuesto en 449 y restituido en Calcedonia; determinados escritos suyos fueron condenados posteriormente en el II Concilio de Constantinopla.",
        "obras": "Historia eclesiástica; Historia religiosa; comentarios a los Salmos y a las cartas paulinas; Eranistes.",
        "fuenteUrl": "https://www.newadvent.org/cathen/14574b.htm",
        "tipo": "persona"
    },
    {
        "nombre": "Teodoto de Ancira",
        "alias": [],
        "fechas": "Siglo V · murió hacia 445",
        "clase": "Obispo y autor eclesiástico antiguo",
        "bio": "Obispo de Ancira, en Galacia, y participante en el Concilio de Éfeso de 431, donde apoyó a Cirilo de Alejandría. Se conservan homilías relacionadas con la controversia cristológica. No debe confundirse con el mártir homónimo de una época anterior.",
        "obras": "Homilías de Éfeso; exposición del símbolo de Nicea transmitida bajo su nombre.",
        "fuenteUrl": "https://museumbollandianum.be/records/40542",
        "tipo": "persona"
    },
    {
        "nombre": "Teofilacto",
        "alias": [],
        "fechas": "c. 1050/1060–después de 1107",
        "clase": "Exegeta bizantino · Arzobispo de Ohrid",
        "bio": "Formado en Constantinopla, fue arzobispo de Ohrid y elaboró exposiciones continuas de los Evangelios y de otros libros del Nuevo Testamento. Recogió especialmente la tradición de Juan Crisóstomo y la transmitió en un estilo accesible. Es uno de los autores orientales medievales más citados en la Catena.",
        "obras": "Comentarios a los cuatro Evangelios, Hechos y cartas apostólicas; cartas y homilías.",
        "fuenteUrl": "https://czasopisma.kul.pl/index.php/vv/article/view/12965",
        "tipo": "persona"
    },
    {
        "nombre": "Tito de Bostra",
        "alias": [],
        "fechas": "Siglo IV · activo hacia 360",
        "clase": "Obispo y autor eclesiástico antiguo",
        "bio": "Obispo de Bostra, en Arabia romana. Su producción literaria incluye una refutación del maniqueísmo y explicaciones bíblicas. Los fragmentos de su exégesis se conservaron, en parte, mediante cadenas de comentarios y traducciones antiguas.",
        "obras": "Contra los maniqueos; fragmentos exegéticos, especialmente sobre Lucas.",
        "fuenteUrl": "https://www.newadvent.org/cathen/14746a.htm",
        "tipo": "persona"
    },
    {
        "nombre": "Víctor de Antioquía",
        "alias": [],
        "fechas": "Antigüedad tardía · datación discutida",
        "clase": "Autor o compilador de identidad poco conocida",
        "bio": "El nombre se vincula con una antigua cadena griega de comentarios al Evangelio de Marcos, formada mediante el aprovechamiento de obras exegéticas anteriores. Los datos biográficos y la datación exacta del compilador son inseguros. No debe identificarse automáticamente con otros Víctores de la Iglesia antigua.",
        "obras": "Comentario o cadena exegética sobre Marcos, transmitida bajo su nombre.",
        "fuenteUrl": "https://gloss-e.irht.cnrs.fr/php/editions_chapitre.php?chapitre=58_1&id=catena&numLivre=58&sidebarCollapseOpen=true",
        "tipo": "fuente"
    }
]);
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
        ['San Bernardo de Claraval','Bernardo de Claraval','San Bernardo'],['Remigio de Auxerre','San Remigio','Remigio'],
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
    // Selección editorial original de referencias bíblicas. No reproduce la numeración de una sinopsis impresa.
    const paralelos = [
  {
    "titulo": "Los comienzos de los Evangelios",
    "categoria": "Infancia y presentación de Jesús",
    "tipo": "Afinidad temática",
    "pasajes": [
      [
        0,
        1,
        1,
        1
      ],
      [
        1,
        1,
        1,
        1
      ],
      [
        2,
        1,
        1,
        4
      ],
      [
        3,
        1,
        1,
        18
      ]
    ],
    "nota": "Cada evangelista introduce su obra de manera diferente."
  },
  {
    "titulo": "Genealogías de Jesús",
    "categoria": "Infancia y presentación de Jesús",
    "tipo": "Afinidad temática",
    "pasajes": [
      [
        0,
        1,
        1,
        17
      ],
      [
        2,
        3,
        23,
        38
      ]
    ],
    "nota": "Las genealogías difieren en estructura y nombres; no se propone una conciliación artificial."
  },
  {
    "titulo": "Nacimiento de Jesús",
    "categoria": "Infancia y presentación de Jesús",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        1,
        18,
        25
      ],
      [
        2,
        2,
        1,
        7
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Los primeros testigos del nacimiento",
    "categoria": "Infancia y presentación de Jesús",
    "tipo": "Afinidad temática",
    "pasajes": [
      [
        0,
        2,
        1,
        12
      ],
      [
        2,
        2,
        8,
        20
      ]
    ],
    "nota": "Los magos y los pastores son episodios distintos."
  },
  {
    "titulo": "Jesús crece en Nazaret",
    "categoria": "Infancia y presentación de Jesús",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        2,
        19,
        23
      ],
      [
        2,
        2,
        39,
        40
      ]
    ],
    "nota": "Los relatos presentan itinerarios diferentes antes del asentamiento en Nazaret."
  },
  {
    "titulo": "La misión de Juan el Bautista",
    "categoria": "Juan el Bautista y comienzo del ministerio",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        3,
        1,
        6
      ],
      [
        1,
        1,
        2,
        6
      ],
      [
        2,
        3,
        1,
        6
      ],
      [
        3,
        1,
        19,
        23
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Frutos de la conversión",
    "categoria": "Juan el Bautista y comienzo del ministerio",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        3,
        7,
        10
      ],
      [
        2,
        3,
        7,
        9
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "El que viene después de Juan",
    "categoria": "Juan el Bautista y comienzo del ministerio",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        3,
        11,
        12
      ],
      [
        1,
        1,
        7,
        8
      ],
      [
        2,
        3,
        15,
        18
      ],
      [
        3,
        1,
        24,
        28
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Bautismo de Jesús",
    "categoria": "Juan el Bautista y comienzo del ministerio",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        3,
        13,
        17
      ],
      [
        1,
        1,
        9,
        11
      ],
      [
        2,
        3,
        21,
        22
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "El Espíritu desciende sobre Jesús",
    "categoria": "Juan el Bautista y comienzo del ministerio",
    "tipo": "Afinidad temática",
    "pasajes": [
      [
        0,
        3,
        16,
        17
      ],
      [
        1,
        1,
        10,
        11
      ],
      [
        2,
        3,
        21,
        22
      ],
      [
        3,
        1,
        29,
        34
      ]
    ],
    "nota": "Juan transmite el testimonio del Bautista, no una narración directa del bautismo."
  },
  {
    "titulo": "Tentaciones en el desierto",
    "categoria": "Juan el Bautista y comienzo del ministerio",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        4,
        1,
        11
      ],
      [
        1,
        1,
        12,
        13
      ],
      [
        2,
        4,
        1,
        13
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Prisión del Bautista",
    "categoria": "Juan el Bautista y comienzo del ministerio",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        14,
        3,
        4
      ],
      [
        1,
        6,
        17,
        18
      ],
      [
        2,
        3,
        19,
        20
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Comienzo de la predicación en Galilea",
    "categoria": "Juan el Bautista y comienzo del ministerio",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        4,
        12,
        17
      ],
      [
        1,
        1,
        14,
        15
      ],
      [
        2,
        4,
        14,
        15
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Rechazo de Jesús en su tierra",
    "categoria": "Juan el Bautista y comienzo del ministerio",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        13,
        53,
        58
      ],
      [
        1,
        6,
        1,
        6
      ],
      [
        2,
        4,
        16,
        30
      ]
    ],
    "nota": "Lucas sitúa la escena de Nazaret al inicio del ministerio."
  },
  {
    "titulo": "La autoridad de Jesús al enseñar",
    "categoria": "Juan el Bautista y comienzo del ministerio",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        1,
        1,
        21,
        22
      ],
      [
        2,
        4,
        31,
        32
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Jesús recorre Galilea",
    "categoria": "Juan el Bautista y comienzo del ministerio",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        4,
        23,
        25
      ],
      [
        1,
        1,
        35,
        39
      ],
      [
        2,
        4,
        42,
        44
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "El testimonio sobre Juan",
    "categoria": "Juan el Bautista y comienzo del ministerio",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        11,
        2,
        19
      ],
      [
        2,
        7,
        18,
        35
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Muerte de Juan el Bautista",
    "categoria": "Juan el Bautista y comienzo del ministerio",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        14,
        3,
        12
      ],
      [
        1,
        6,
        17,
        29
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Herodes oye hablar de Jesús",
    "categoria": "Juan el Bautista y comienzo del ministerio",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        14,
        1,
        2
      ],
      [
        1,
        6,
        14,
        16
      ],
      [
        2,
        9,
        7,
        9
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Llamada de los primeros discípulos",
    "categoria": "Discípulos y seguimiento",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        4,
        18,
        22
      ],
      [
        1,
        1,
        16,
        20
      ],
      [
        2,
        5,
        1,
        11
      ]
    ],
    "nota": "Lucas presenta la llamada en el contexto de una pesca milagrosa."
  },
  {
    "titulo": "Los primeros discípulos y su encuentro con Jesús",
    "categoria": "Discípulos y seguimiento",
    "tipo": "Afinidad temática",
    "pasajes": [
      [
        0,
        4,
        18,
        22
      ],
      [
        1,
        1,
        16,
        20
      ],
      [
        2,
        5,
        1,
        11
      ],
      [
        3,
        1,
        35,
        51
      ]
    ],
    "nota": "Juan narra encuentros propios, sin identificarlos necesariamente con la llamada junto al lago."
  },
  {
    "titulo": "Llamada de Mateo o Leví",
    "categoria": "Discípulos y seguimiento",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        9,
        9,
        13
      ],
      [
        1,
        2,
        13,
        17
      ],
      [
        2,
        5,
        27,
        32
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Elección de los Doce",
    "categoria": "Discípulos y seguimiento",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        10,
        1,
        4
      ],
      [
        1,
        3,
        13,
        19
      ],
      [
        2,
        6,
        12,
        16
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Envío de los Doce",
    "categoria": "Discípulos y seguimiento",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        10,
        5,
        15
      ],
      [
        1,
        6,
        7,
        13
      ],
      [
        2,
        9,
        1,
        6
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "La cosecha y los trabajadores",
    "categoria": "Discípulos y seguimiento",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        9,
        35,
        38
      ],
      [
        2,
        10,
        1,
        3
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Instrucciones a los enviados",
    "categoria": "Discípulos y seguimiento",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        10,
        9,
        15
      ],
      [
        2,
        10,
        4,
        12
      ]
    ],
    "nota": "Lucas dirige estas palabras a un grupo distinto del de los Doce."
  },
  {
    "titulo": "Exigencias del seguimiento",
    "categoria": "Discípulos y seguimiento",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        8,
        18,
        22
      ],
      [
        2,
        9,
        57,
        62
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Tomar la cruz y seguir a Jesús",
    "categoria": "Discípulos y seguimiento",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        16,
        24,
        28
      ],
      [
        1,
        8,
        34,
        38
      ],
      [
        1,
        9,
        1,
        1
      ],
      [
        2,
        9,
        23,
        27
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Dejar todo por Jesús",
    "categoria": "Discípulos y seguimiento",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        19,
        27,
        30
      ],
      [
        1,
        10,
        28,
        31
      ],
      [
        2,
        18,
        28,
        30
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Confesión de Pedro",
    "categoria": "Discípulos y seguimiento",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        16,
        13,
        20
      ],
      [
        1,
        8,
        27,
        30
      ],
      [
        2,
        9,
        18,
        21
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Pedro confiesa su fe en Jesús",
    "categoria": "Discípulos y seguimiento",
    "tipo": "Afinidad temática",
    "pasajes": [
      [
        0,
        16,
        13,
        20
      ],
      [
        3,
        6,
        66,
        69
      ]
    ],
    "nota": "Son confesiones de fe en contextos narrativos diferentes."
  },
  {
    "titulo": "Primer anuncio de la pasión",
    "categoria": "Discípulos y seguimiento",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        16,
        21,
        23
      ],
      [
        1,
        8,
        31,
        33
      ],
      [
        2,
        9,
        22,
        22
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Segundo anuncio de la pasión",
    "categoria": "Discípulos y seguimiento",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        17,
        22,
        23
      ],
      [
        1,
        9,
        30,
        32
      ],
      [
        2,
        9,
        43,
        45
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Tercer anuncio de la pasión",
    "categoria": "Discípulos y seguimiento",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        20,
        17,
        19
      ],
      [
        1,
        10,
        32,
        34
      ],
      [
        2,
        18,
        31,
        34
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Transfiguración",
    "categoria": "Discípulos y seguimiento",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        17,
        1,
        8
      ],
      [
        1,
        9,
        2,
        8
      ],
      [
        2,
        9,
        28,
        36
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "La venida de Elías",
    "categoria": "Discípulos y seguimiento",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        17,
        9,
        13
      ],
      [
        1,
        9,
        9,
        13
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Quién es el mayor",
    "categoria": "Discípulos y seguimiento",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        18,
        1,
        5
      ],
      [
        1,
        9,
        33,
        37
      ],
      [
        2,
        9,
        46,
        48
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Quien no está contra nosotros",
    "categoria": "Discípulos y seguimiento",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        1,
        9,
        38,
        41
      ],
      [
        2,
        9,
        49,
        50
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Recibir a los enviados de Jesús",
    "categoria": "Discípulos y seguimiento",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        10,
        40,
        42
      ],
      [
        2,
        10,
        16,
        16
      ],
      [
        3,
        13,
        20,
        20
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Servir en lugar de dominar",
    "categoria": "Discípulos y seguimiento",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        20,
        25,
        28
      ],
      [
        1,
        10,
        42,
        45
      ],
      [
        2,
        22,
        24,
        27
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Jesús enseña el servicio",
    "categoria": "Discípulos y seguimiento",
    "tipo": "Afinidad temática",
    "pasajes": [
      [
        0,
        20,
        25,
        28
      ],
      [
        1,
        10,
        42,
        45
      ],
      [
        2,
        22,
        24,
        27
      ],
      [
        3,
        13,
        1,
        17
      ]
    ],
    "nota": "El lavatorio de los pies es un gesto propio de Juan."
  },
  {
    "titulo": "Las bienaventuranzas",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        5,
        3,
        12
      ],
      [
        2,
        6,
        20,
        23
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "La sal y su sabor",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        5,
        13,
        13
      ],
      [
        1,
        9,
        50,
        50
      ],
      [
        2,
        14,
        34,
        35
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "La luz y la lámpara",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        5,
        14,
        16
      ],
      [
        1,
        4,
        21,
        21
      ],
      [
        2,
        8,
        16,
        16
      ],
      [
        2,
        11,
        33,
        33
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "La Ley y su cumplimiento",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        5,
        17,
        20
      ],
      [
        2,
        16,
        16,
        17
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Reconciliarse antes del juicio",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        5,
        25,
        26
      ],
      [
        2,
        12,
        57,
        59
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Amar a los enemigos",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        5,
        38,
        48
      ],
      [
        2,
        6,
        27,
        36
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "El Padrenuestro",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        6,
        9,
        13
      ],
      [
        2,
        11,
        2,
        4
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Perdonar para ser perdonados",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        6,
        14,
        15
      ],
      [
        1,
        11,
        25,
        25
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Tesoros que no perecen",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        6,
        19,
        21
      ],
      [
        2,
        12,
        33,
        34
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "El ojo como lámpara del cuerpo",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        6,
        22,
        23
      ],
      [
        2,
        11,
        34,
        36
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "No se puede servir a dos señores",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        6,
        24,
        24
      ],
      [
        2,
        16,
        13,
        13
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Confiar en la providencia",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        6,
        25,
        34
      ],
      [
        2,
        12,
        22,
        32
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "No juzgar al prójimo",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        7,
        1,
        5
      ],
      [
        2,
        6,
        37,
        42
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Pedir, buscar y llamar",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        7,
        7,
        11
      ],
      [
        2,
        11,
        9,
        13
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "La regla de oro",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        7,
        12,
        12
      ],
      [
        2,
        6,
        31,
        31
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "La puerta estrecha",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        7,
        13,
        14
      ],
      [
        2,
        13,
        23,
        24
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "El árbol y sus frutos",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        7,
        15,
        20
      ],
      [
        2,
        6,
        43,
        45
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Escuchar y poner en práctica",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        7,
        21,
        27
      ],
      [
        2,
        6,
        46,
        49
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Nada oculto quedará sin manifestarse",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        10,
        26,
        26
      ],
      [
        1,
        4,
        22,
        22
      ],
      [
        2,
        8,
        17,
        17
      ],
      [
        2,
        12,
        2,
        3
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "No temer a quienes matan el cuerpo",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        10,
        28,
        31
      ],
      [
        2,
        12,
        4,
        7
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Confesar a Jesús ante los demás",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        10,
        32,
        33
      ],
      [
        2,
        12,
        8,
        9
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "El Espíritu inspira la defensa",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        10,
        19,
        20
      ],
      [
        1,
        13,
        11,
        11
      ],
      [
        2,
        12,
        11,
        12
      ],
      [
        2,
        21,
        14,
        15
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Jesús y las divisiones familiares",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        10,
        34,
        36
      ],
      [
        2,
        12,
        51,
        53
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Preferir a Jesús por encima de todo",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        10,
        37,
        39
      ],
      [
        2,
        14,
        26,
        27
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Perder la vida para encontrarla",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        10,
        39,
        39
      ],
      [
        0,
        16,
        25,
        25
      ],
      [
        1,
        8,
        35,
        35
      ],
      [
        2,
        9,
        24,
        24
      ],
      [
        2,
        17,
        33,
        33
      ],
      [
        3,
        12,
        25,
        25
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "El Padre se revela a los pequeños",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        11,
        25,
        27
      ],
      [
        2,
        10,
        21,
        22
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Los verdaderos familiares de Jesús",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        12,
        46,
        50
      ],
      [
        1,
        3,
        31,
        35
      ],
      [
        2,
        8,
        19,
        21
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "La blasfemia contra el Espíritu Santo",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        12,
        31,
        32
      ],
      [
        1,
        3,
        28,
        30
      ],
      [
        2,
        12,
        10,
        10
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "El signo de Jonás",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        12,
        38,
        42
      ],
      [
        2,
        11,
        29,
        32
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "El regreso del espíritu impuro",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        12,
        43,
        45
      ],
      [
        2,
        11,
        24,
        26
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "La responsabilidad de escuchar",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        13,
        10,
        17
      ],
      [
        1,
        4,
        10,
        12
      ],
      [
        2,
        8,
        9,
        10
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "La medida con que medimos",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        7,
        2,
        2
      ],
      [
        1,
        4,
        24,
        25
      ],
      [
        2,
        6,
        38,
        38
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Evitar el escándalo de los pequeños",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        18,
        6,
        9
      ],
      [
        1,
        9,
        42,
        48
      ],
      [
        2,
        17,
        1,
        2
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Perdonar repetidamente",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        18,
        21,
        22
      ],
      [
        2,
        17,
        3,
        4
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "La fuerza de la fe",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        17,
        20,
        20
      ],
      [
        0,
        21,
        21,
        22
      ],
      [
        1,
        11,
        22,
        24
      ],
      [
        2,
        17,
        5,
        6
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Jesús acoge a los niños",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        19,
        13,
        15
      ],
      [
        1,
        10,
        13,
        16
      ],
      [
        2,
        18,
        15,
        17
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "La riqueza y la entrada en el Reino",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        19,
        23,
        26
      ],
      [
        1,
        10,
        23,
        27
      ],
      [
        2,
        18,
        24,
        27
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "El mandamiento del amor al prójimo",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        22,
        34,
        40
      ],
      [
        1,
        12,
        28,
        34
      ],
      [
        2,
        10,
        25,
        28
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Amor al prójimo y mandamiento nuevo",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Afinidad temática",
    "pasajes": [
      [
        0,
        22,
        37,
        40
      ],
      [
        1,
        12,
        29,
        31
      ],
      [
        3,
        13,
        34,
        35
      ],
      [
        3,
        15,
        12,
        17
      ]
    ],
    "nota": "El mandamiento nuevo de Juan se formula a partir del amor de Jesús a sus discípulos."
  },
  {
    "titulo": "No buscar los primeros puestos",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        23,
        5,
        12
      ],
      [
        1,
        12,
        38,
        40
      ],
      [
        2,
        20,
        45,
        47
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Jerusalén, que mata a los profetas",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        23,
        37,
        39
      ],
      [
        2,
        13,
        34,
        35
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Los signos del tiempo",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        16,
        1,
        4
      ],
      [
        2,
        12,
        54,
        56
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "El agua y la vida que da Dios",
    "categoria": "Enseñanzas y discursos",
    "tipo": "Afinidad temática",
    "pasajes": [
      [
        3,
        4,
        7,
        15
      ],
      [
        3,
        7,
        37,
        39
      ],
      [
        2,
        11,
        9,
        13
      ]
    ],
    "nota": "Afinidad espiritual; Lucas habla del don del Espíritu en el contexto de la oración."
  },
  {
    "titulo": "Parábola del sembrador",
    "categoria": "Parábolas e imágenes",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        13,
        1,
        9
      ],
      [
        1,
        4,
        1,
        9
      ],
      [
        2,
        8,
        4,
        8
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Explicación del sembrador",
    "categoria": "Parábolas e imágenes",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        13,
        18,
        23
      ],
      [
        1,
        4,
        13,
        20
      ],
      [
        2,
        8,
        11,
        15
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "El grano de mostaza",
    "categoria": "Parábolas e imágenes",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        13,
        31,
        32
      ],
      [
        1,
        4,
        30,
        32
      ],
      [
        2,
        13,
        18,
        19
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "La levadura",
    "categoria": "Parábolas e imágenes",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        13,
        33,
        33
      ],
      [
        2,
        13,
        20,
        21
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "La oveja perdida",
    "categoria": "Parábolas e imágenes",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        18,
        12,
        14
      ],
      [
        2,
        15,
        3,
        7
      ]
    ],
    "nota": "Los evangelistas sitúan la parábola en contextos diferentes."
  },
  {
    "titulo": "El banquete y los invitados",
    "categoria": "Parábolas e imágenes",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        22,
        1,
        14
      ],
      [
        2,
        14,
        15,
        24
      ]
    ],
    "nota": "Los relatos presentan diferencias notables de personajes y desarrollo."
  },
  {
    "titulo": "Los talentos y las minas",
    "categoria": "Parábolas e imágenes",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        25,
        14,
        30
      ],
      [
        2,
        19,
        11,
        27
      ]
    ],
    "nota": "Dos narraciones parabólicas afines, no idénticas."
  },
  {
    "titulo": "Los viñadores homicidas",
    "categoria": "Parábolas e imágenes",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        21,
        33,
        46
      ],
      [
        1,
        12,
        1,
        12
      ],
      [
        2,
        20,
        9,
        19
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "El ladrón y la vigilancia",
    "categoria": "Parábolas e imágenes",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        24,
        43,
        44
      ],
      [
        2,
        12,
        39,
        40
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "El servidor fiel",
    "categoria": "Parábolas e imágenes",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        24,
        45,
        51
      ],
      [
        2,
        12,
        41,
        48
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "La espera del señor que regresa",
    "categoria": "Parábolas e imágenes",
    "tipo": "Afinidad temática",
    "pasajes": [
      [
        0,
        25,
        1,
        13
      ],
      [
        1,
        13,
        33,
        37
      ],
      [
        2,
        12,
        35,
        38
      ]
    ],
    "nota": "Imágenes distintas de la vigilancia."
  },
  {
    "titulo": "El pastor y las ovejas",
    "categoria": "Parábolas e imágenes",
    "tipo": "Afinidad temática",
    "pasajes": [
      [
        0,
        18,
        12,
        14
      ],
      [
        2,
        15,
        3,
        7
      ],
      [
        3,
        10,
        1,
        18
      ]
    ],
    "nota": "Juan desarrolla un discurso propio sobre el buen pastor."
  },
  {
    "titulo": "La semilla y el fruto",
    "categoria": "Parábolas e imágenes",
    "tipo": "Afinidad temática",
    "pasajes": [
      [
        1,
        4,
        26,
        29
      ],
      [
        3,
        12,
        24,
        24
      ]
    ],
    "nota": "Imágenes agrícolas con funciones diferentes."
  },
  {
    "titulo": "Liberación en la sinagoga de Cafarnaúm",
    "categoria": "Milagros y curaciones",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        1,
        1,
        23,
        28
      ],
      [
        2,
        4,
        33,
        37
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Curación de la suegra de Pedro",
    "categoria": "Milagros y curaciones",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        8,
        14,
        15
      ],
      [
        1,
        1,
        29,
        31
      ],
      [
        2,
        4,
        38,
        39
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Curaciones al atardecer",
    "categoria": "Milagros y curaciones",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        8,
        16,
        17
      ],
      [
        1,
        1,
        32,
        34
      ],
      [
        2,
        4,
        40,
        41
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Curación del leproso",
    "categoria": "Milagros y curaciones",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        8,
        1,
        4
      ],
      [
        1,
        1,
        40,
        45
      ],
      [
        2,
        5,
        12,
        16
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Curación del paralítico",
    "categoria": "Milagros y curaciones",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        9,
        1,
        8
      ],
      [
        1,
        2,
        1,
        12
      ],
      [
        2,
        5,
        17,
        26
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Sanación de personas impedidas de caminar",
    "categoria": "Milagros y curaciones",
    "tipo": "Afinidad temática",
    "pasajes": [
      [
        0,
        9,
        1,
        8
      ],
      [
        1,
        2,
        1,
        12
      ],
      [
        2,
        5,
        17,
        26
      ],
      [
        3,
        5,
        1,
        9
      ]
    ],
    "nota": "El enfermo de la piscina de Betesda pertenece a otro relato."
  },
  {
    "titulo": "El servidor del centurión",
    "categoria": "Milagros y curaciones",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        8,
        5,
        13
      ],
      [
        2,
        7,
        1,
        10
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Curación a distancia",
    "categoria": "Milagros y curaciones",
    "tipo": "Afinidad temática",
    "pasajes": [
      [
        0,
        8,
        5,
        13
      ],
      [
        2,
        7,
        1,
        10
      ],
      [
        3,
        4,
        46,
        54
      ]
    ],
    "nota": "El funcionario real de Juan y el centurión de los sinópticos no se identifican aquí."
  },
  {
    "titulo": "La tempestad calmada",
    "categoria": "Milagros y curaciones",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        8,
        23,
        27
      ],
      [
        1,
        4,
        35,
        41
      ],
      [
        2,
        8,
        22,
        25
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Liberación en la región de los gerasenos",
    "categoria": "Milagros y curaciones",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        8,
        28,
        34
      ],
      [
        1,
        5,
        1,
        20
      ],
      [
        2,
        8,
        26,
        39
      ]
    ],
    "nota": "Hay diferencias de topónimo y número de personas."
  },
  {
    "titulo": "La hija de Jairo y la mujer con hemorragias",
    "categoria": "Milagros y curaciones",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        9,
        18,
        26
      ],
      [
        1,
        5,
        21,
        43
      ],
      [
        2,
        8,
        40,
        56
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Curación de la mano paralizada",
    "categoria": "Milagros y curaciones",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        12,
        9,
        14
      ],
      [
        1,
        3,
        1,
        6
      ],
      [
        2,
        6,
        6,
        11
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Multiplicación de los cinco panes",
    "categoria": "Milagros y curaciones",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        14,
        13,
        21
      ],
      [
        1,
        6,
        30,
        44
      ],
      [
        2,
        9,
        10,
        17
      ],
      [
        3,
        6,
        1,
        15
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Jesús camina sobre el agua",
    "categoria": "Milagros y curaciones",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        14,
        22,
        33
      ],
      [
        1,
        6,
        45,
        52
      ],
      [
        3,
        6,
        16,
        21
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Curaciones en Genesaret",
    "categoria": "Milagros y curaciones",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        14,
        34,
        36
      ],
      [
        1,
        6,
        53,
        56
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "La mujer cananea o sirofenicia",
    "categoria": "Milagros y curaciones",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        15,
        21,
        28
      ],
      [
        1,
        7,
        24,
        30
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Multiplicación de los siete panes",
    "categoria": "Milagros y curaciones",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        15,
        32,
        39
      ],
      [
        1,
        8,
        1,
        10
      ]
    ],
    "nota": "No se mezcla con el relato de los cinco panes."
  },
  {
    "titulo": "Curación del muchacho atormentado",
    "categoria": "Milagros y curaciones",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        17,
        14,
        21
      ],
      [
        1,
        9,
        14,
        29
      ],
      [
        2,
        9,
        37,
        43
      ]
    ],
    "nota": "Algunas ediciones no numeran Mt 17,21 en el texto principal."
  },
  {
    "titulo": "Curación de los ciegos cerca de Jericó",
    "categoria": "Milagros y curaciones",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        20,
        29,
        34
      ],
      [
        1,
        10,
        46,
        52
      ],
      [
        2,
        18,
        35,
        43
      ]
    ],
    "nota": "Varían el número de ciegos y la localización respecto de la ciudad."
  },
  {
    "titulo": "Las pescas extraordinarias",
    "categoria": "Milagros y curaciones",
    "tipo": "Afinidad temática",
    "pasajes": [
      [
        2,
        5,
        1,
        11
      ],
      [
        3,
        21,
        1,
        14
      ]
    ],
    "nota": "Son relatos distintos: uno durante el ministerio y otro después de la resurrección."
  },
  {
    "titulo": "Jesús devuelve la vida",
    "categoria": "Milagros y curaciones",
    "tipo": "Afinidad temática",
    "pasajes": [
      [
        1,
        5,
        35,
        43
      ],
      [
        2,
        7,
        11,
        17
      ],
      [
        3,
        11,
        38,
        44
      ]
    ],
    "nota": "Jairo, el hijo de la viuda de Naín y Lázaro son episodios diferentes."
  },
  {
    "titulo": "La cuestión del ayuno",
    "categoria": "Controversias religiosas",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        9,
        14,
        17
      ],
      [
        1,
        2,
        18,
        22
      ],
      [
        2,
        5,
        33,
        39
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Las espigas arrancadas en sábado",
    "categoria": "Controversias religiosas",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        12,
        1,
        8
      ],
      [
        1,
        2,
        23,
        28
      ],
      [
        2,
        6,
        1,
        5
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Acusación de actuar por Beelzebul",
    "categoria": "Controversias religiosas",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        12,
        22,
        30
      ],
      [
        1,
        3,
        22,
        27
      ],
      [
        2,
        11,
        14,
        23
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Tradiciones sobre la pureza",
    "categoria": "Controversias religiosas",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        15,
        1,
        20
      ],
      [
        1,
        7,
        1,
        23
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "La petición de un signo",
    "categoria": "Controversias religiosas",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        16,
        1,
        4
      ],
      [
        1,
        8,
        11,
        13
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "La levadura de los fariseos",
    "categoria": "Controversias religiosas",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        16,
        5,
        12
      ],
      [
        1,
        8,
        14,
        21
      ],
      [
        2,
        12,
        1,
        1
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "La cuestión del divorcio",
    "categoria": "Controversias religiosas",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        19,
        3,
        12
      ],
      [
        1,
        10,
        2,
        12
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Enseñanza sobre el divorcio",
    "categoria": "Controversias religiosas",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        5,
        31,
        32
      ],
      [
        1,
        10,
        11,
        12
      ],
      [
        2,
        16,
        18,
        18
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "El joven rico",
    "categoria": "Controversias religiosas",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        19,
        16,
        30
      ],
      [
        1,
        10,
        17,
        31
      ],
      [
        2,
        18,
        18,
        30
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Autoridad de Jesús cuestionada",
    "categoria": "Controversias religiosas",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        21,
        23,
        27
      ],
      [
        1,
        11,
        27,
        33
      ],
      [
        2,
        20,
        1,
        8
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "El tributo al César",
    "categoria": "Controversias religiosas",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        22,
        15,
        22
      ],
      [
        1,
        12,
        13,
        17
      ],
      [
        2,
        20,
        20,
        26
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Los saduceos y la resurrección",
    "categoria": "Controversias religiosas",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        22,
        23,
        33
      ],
      [
        1,
        12,
        18,
        27
      ],
      [
        2,
        20,
        27,
        40
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "El Mesías y el hijo de David",
    "categoria": "Controversias religiosas",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        22,
        41,
        46
      ],
      [
        1,
        12,
        35,
        37
      ],
      [
        2,
        20,
        41,
        44
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Reproches a escribas y fariseos",
    "categoria": "Controversias religiosas",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        23,
        13,
        36
      ],
      [
        2,
        11,
        37,
        54
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "La ofrenda de la viuda",
    "categoria": "Controversias religiosas",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        1,
        12,
        41,
        44
      ],
      [
        2,
        21,
        1,
        4
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "La verdadera adoración y el templo",
    "categoria": "Controversias religiosas",
    "tipo": "Afinidad temática",
    "pasajes": [
      [
        0,
        21,
        12,
        13
      ],
      [
        3,
        2,
        13,
        22
      ],
      [
        3,
        4,
        19,
        24
      ]
    ],
    "nota": "Juan desarrolla el sentido del templo y del culto en contextos propios."
  },
  {
    "titulo": "Entrada en Jerusalén",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        21,
        1,
        11
      ],
      [
        1,
        11,
        1,
        11
      ],
      [
        2,
        19,
        28,
        40
      ],
      [
        3,
        12,
        12,
        19
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Expulsión de los vendedores del templo",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Afinidad temática",
    "pasajes": [
      [
        0,
        21,
        12,
        17
      ],
      [
        1,
        11,
        15,
        19
      ],
      [
        2,
        19,
        45,
        48
      ],
      [
        3,
        2,
        13,
        22
      ]
    ],
    "nota": "Los sinópticos sitúan la escena cerca de la pasión; Juan al comienzo del ministerio. Su identidad histórica es discutida."
  },
  {
    "titulo": "La higuera sin fruto",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        21,
        18,
        22
      ],
      [
        1,
        11,
        12,
        14
      ],
      [
        1,
        11,
        20,
        25
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Anuncio de la destrucción del templo",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        24,
        1,
        2
      ],
      [
        1,
        13,
        1,
        2
      ],
      [
        2,
        21,
        5,
        6
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Guerras, terremotos y persecuciones",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        24,
        3,
        14
      ],
      [
        1,
        13,
        3,
        13
      ],
      [
        2,
        21,
        7,
        19
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "La gran tribulación",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        24,
        15,
        28
      ],
      [
        1,
        13,
        14,
        23
      ],
      [
        2,
        21,
        20,
        24
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "La venida del Hijo del hombre",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        24,
        29,
        31
      ],
      [
        1,
        13,
        24,
        27
      ],
      [
        2,
        21,
        25,
        28
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "La lección de la higuera",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        24,
        32,
        35
      ],
      [
        1,
        13,
        28,
        31
      ],
      [
        2,
        21,
        29,
        33
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Vigilancia ante la venida del Señor",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Enseñanza equivalente",
    "pasajes": [
      [
        0,
        24,
        36,
        44
      ],
      [
        1,
        13,
        32,
        37
      ],
      [
        2,
        21,
        34,
        36
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Conspiración contra Jesús",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        26,
        1,
        5
      ],
      [
        1,
        14,
        1,
        2
      ],
      [
        2,
        22,
        1,
        2
      ],
      [
        3,
        11,
        45,
        53
      ]
    ],
    "nota": "Juan relata una decisión del consejo en un momento anterior."
  },
  {
    "titulo": "Unción en Betania",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        26,
        6,
        13
      ],
      [
        1,
        14,
        3,
        9
      ],
      [
        3,
        12,
        1,
        8
      ]
    ],
    "nota": "Las circunstancias y la identificación de la mujer difieren entre los relatos."
  },
  {
    "titulo": "Mujeres que ungen a Jesús",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Afinidad temática",
    "pasajes": [
      [
        2,
        7,
        36,
        50
      ],
      [
        0,
        26,
        6,
        13
      ],
      [
        1,
        14,
        3,
        9
      ],
      [
        3,
        12,
        1,
        8
      ]
    ],
    "nota": "La escena de Lucas tiene un contexto y un sentido propios; no se identifica a las mujeres entre sí."
  },
  {
    "titulo": "Judas acuerda entregar a Jesús",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        26,
        14,
        16
      ],
      [
        1,
        14,
        10,
        11
      ],
      [
        2,
        22,
        3,
        6
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Preparación de la cena pascual",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        26,
        17,
        19
      ],
      [
        1,
        14,
        12,
        16
      ],
      [
        2,
        22,
        7,
        13
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Anuncio de la traición",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        26,
        20,
        25
      ],
      [
        1,
        14,
        17,
        21
      ],
      [
        2,
        22,
        21,
        23
      ],
      [
        3,
        13,
        21,
        30
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Institución de la Eucaristía",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        26,
        26,
        29
      ],
      [
        1,
        14,
        22,
        25
      ],
      [
        2,
        22,
        14,
        20
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "La Eucaristía y el Pan de Vida",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Afinidad temática",
    "pasajes": [
      [
        0,
        26,
        26,
        29
      ],
      [
        1,
        14,
        22,
        25
      ],
      [
        2,
        22,
        14,
        20
      ],
      [
        3,
        6,
        48,
        58
      ]
    ],
    "nota": "Juan sitúa el discurso del Pan de Vida antes de la pasión; no relata las palabras de institución en la última cena."
  },
  {
    "titulo": "Anuncio de las negaciones de Pedro",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        26,
        31,
        35
      ],
      [
        1,
        14,
        27,
        31
      ],
      [
        2,
        22,
        31,
        34
      ],
      [
        3,
        13,
        36,
        38
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Oración de Jesús en Getsemaní",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        26,
        36,
        46
      ],
      [
        1,
        14,
        32,
        42
      ],
      [
        2,
        22,
        39,
        46
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "La aceptación de la hora de Jesús",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Afinidad temática",
    "pasajes": [
      [
        0,
        26,
        36,
        46
      ],
      [
        1,
        14,
        32,
        42
      ],
      [
        2,
        22,
        39,
        46
      ],
      [
        3,
        12,
        27,
        28
      ],
      [
        3,
        18,
        11,
        11
      ]
    ],
    "nota": "Juan no relata la oración del huerto del mismo modo."
  },
  {
    "titulo": "Prendimiento de Jesús",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        26,
        47,
        56
      ],
      [
        1,
        14,
        43,
        52
      ],
      [
        2,
        22,
        47,
        53
      ],
      [
        3,
        18,
        1,
        12
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Jesús ante las autoridades judías",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        26,
        57,
        68
      ],
      [
        1,
        14,
        53,
        65
      ],
      [
        2,
        22,
        63,
        71
      ],
      [
        3,
        18,
        12,
        14
      ],
      [
        3,
        18,
        19,
        24
      ]
    ],
    "nota": "Los interrogatorios y su orden difieren en cada relato."
  },
  {
    "titulo": "Negaciones de Pedro",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        26,
        69,
        75
      ],
      [
        1,
        14,
        66,
        72
      ],
      [
        2,
        22,
        54,
        62
      ],
      [
        3,
        18,
        15,
        18
      ],
      [
        3,
        18,
        25,
        27
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Jesús ante Pilato y la condena",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        27,
        11,
        26
      ],
      [
        1,
        15,
        1,
        15
      ],
      [
        2,
        23,
        1,
        25
      ],
      [
        3,
        18,
        28,
        40
      ],
      [
        3,
        19,
        1,
        16
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Barrabás y Jesús",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        27,
        15,
        26
      ],
      [
        1,
        15,
        6,
        15
      ],
      [
        2,
        23,
        18,
        25
      ],
      [
        3,
        18,
        39,
        40
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Burlas de los soldados",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        27,
        27,
        31
      ],
      [
        1,
        15,
        16,
        20
      ],
      [
        3,
        19,
        1,
        3
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Camino al Gólgota",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        27,
        31,
        33
      ],
      [
        1,
        15,
        20,
        22
      ],
      [
        2,
        23,
        26,
        32
      ],
      [
        3,
        19,
        16,
        17
      ]
    ],
    "nota": "Juan presenta a Jesús llevando su cruz; los sinópticos mencionan a Simón de Cirene."
  },
  {
    "titulo": "Crucifixión y muerte de Jesús",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        27,
        32,
        56
      ],
      [
        1,
        15,
        21,
        41
      ],
      [
        2,
        23,
        26,
        49
      ],
      [
        3,
        19,
        17,
        37
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "La inscripción sobre la cruz",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        27,
        37,
        37
      ],
      [
        1,
        15,
        26,
        26
      ],
      [
        2,
        23,
        38,
        38
      ],
      [
        3,
        19,
        19,
        22
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Reparto de las vestiduras",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        27,
        35,
        35
      ],
      [
        1,
        15,
        24,
        24
      ],
      [
        2,
        23,
        34,
        34
      ],
      [
        3,
        19,
        23,
        24
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "Testigos de la muerte de Jesús",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        27,
        54,
        56
      ],
      [
        1,
        15,
        39,
        41
      ],
      [
        2,
        23,
        47,
        49
      ],
      [
        3,
        19,
        25,
        27
      ],
      [
        3,
        19,
        35,
        35
      ]
    ],
    "nota": "Las personas y su posición en la escena difieren."
  },
  {
    "titulo": "Las palabras de Jesús en la cruz",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Afinidad temática",
    "pasajes": [
      [
        0,
        27,
        46,
        46
      ],
      [
        0,
        27,
        50,
        50
      ],
      [
        1,
        15,
        34,
        34
      ],
      [
        1,
        15,
        37,
        37
      ],
      [
        2,
        23,
        34,
        34
      ],
      [
        2,
        23,
        43,
        43
      ],
      [
        2,
        23,
        46,
        46
      ],
      [
        3,
        19,
        26,
        28
      ],
      [
        3,
        19,
        30,
        30
      ]
    ],
    "nota": "Se comparan las expresiones conservadas por cada evangelista, sin reconstruir un orden común."
  },
  {
    "titulo": "Sepultura de Jesús",
    "categoria": "Jerusalén, pasión y muerte",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        27,
        57,
        61
      ],
      [
        1,
        15,
        42,
        47
      ],
      [
        2,
        23,
        50,
        56
      ],
      [
        3,
        19,
        38,
        42
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "El sepulcro vacío",
    "categoria": "Resurrección y apariciones",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        28,
        1,
        10
      ],
      [
        1,
        16,
        1,
        8
      ],
      [
        2,
        24,
        1,
        12
      ],
      [
        3,
        20,
        1,
        10
      ]
    ],
    "nota": "Cada evangelista organiza el testimonio pascual de modo propio."
  },
  {
    "titulo": "El anuncio pascual a las mujeres",
    "categoria": "Resurrección y apariciones",
    "tipo": "Relato paralelo",
    "pasajes": [
      [
        0,
        28,
        5,
        8
      ],
      [
        1,
        16,
        5,
        8
      ],
      [
        2,
        24,
        4,
        10
      ]
    ],
    "nota": ""
  },
  {
    "titulo": "María Magdalena y el Resucitado",
    "categoria": "Resurrección y apariciones",
    "tipo": "Afinidad temática",
    "pasajes": [
      [
        0,
        28,
        8,
        10
      ],
      [
        3,
        20,
        11,
        18
      ],
      [
        1,
        16,
        9,
        11
      ]
    ],
    "nota": "Mateo presenta a las mujeres juntas; Juan desarrolla el encuentro con María. Mc 16,9-20 pertenece al final largo."
  },
  {
    "titulo": "Los discípulos encuentran al Resucitado",
    "categoria": "Resurrección y apariciones",
    "tipo": "Afinidad temática",
    "pasajes": [
      [
        0,
        28,
        16,
        20
      ],
      [
        2,
        24,
        36,
        49
      ],
      [
        3,
        20,
        19,
        23
      ],
      [
        1,
        16,
        14,
        18
      ]
    ],
    "nota": "Son relatos de apariciones y encargos con contextos propios. Marcos incluye aquí su final largo."
  },
  {
    "titulo": "El envío misionero pascual",
    "categoria": "Resurrección y apariciones",
    "tipo": "Afinidad temática",
    "pasajes": [
      [
        0,
        28,
        18,
        20
      ],
      [
        1,
        16,
        15,
        18
      ],
      [
        2,
        24,
        46,
        49
      ],
      [
        3,
        20,
        21,
        23
      ]
    ],
    "nota": "Las formulaciones y situaciones narrativas no son idénticas."
  },
  {
    "titulo": "La ascensión y la glorificación",
    "categoria": "Resurrección y apariciones",
    "tipo": "Afinidad temática",
    "pasajes": [
      [
        2,
        24,
        50,
        53
      ],
      [
        1,
        16,
        19,
        20
      ],
      [
        3,
        20,
        17,
        17
      ]
    ],
    "nota": "Juan alude a la subida al Padre; no describe una escena de ascensión. Marcos ofrece el final largo."
  }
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
        else if(vista==='cita-directa')inicio();
        else if(vista==='lectura-liturgica')mostrarLiturgia(fechaLiturgica);
        else if(vista==='introduccion')mostrarIndiceIntroducciones(false);
        else if(vista==='historia-lectura')mostrarHistoria(false);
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
            ['Conocé a los Padres de la Iglesia','Consultá las fichas de autores y fuentes y los comentarios disponibles.',()=>mostrarCatalogo()],
            ['Evangelios en paralelo','Compará relatos y enseñanzas de los Evangelios, con filtros y acceso a la Tradición.',()=>mostrarParalelos()],
            ['Historia de la salvación','Recorré ocho etapas del relato bíblico con referencias navegables.',()=>mostrarHistoria()],
            ['Ir a una cita bíblica','Escribí una cita, como Lc 5,1-13.17, y leé los versículos elegidos.',()=>mostrarCitaDirectaLumina()],
            ['La Palabra de hoy','Consultá las lecturas por fecha y elegí el calendario romano general o la adaptación argentina.',()=>mostrarLiturgia(hoyLiturgico())],
            ['Comparación bíblica','Compará los cuatro Evangelios en dos ediciones españolas, griego y latín; descargalos para leer sin conexión.',()=>mostrarComparacion()],
            ['Introducciones bíblicas','Conocé el contexto, género, estructura, teología y Tradición de los 73 libros y las entradas complementarias.',()=>mostrarIndiceIntroducciones()]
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
                const distintivo=nodo('span',p.tipo==='fuente'?'Contexto disponible':'Biografía disponible','estudio-biografia-distintivo');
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
        if(p){body.append(nodo('p',p.fechas+' · '+p.clase,'estudio-muted'),nodo('p',p.bio));
            if(p.obras)body.append(nodo('h3',p.tipo==='fuente'?'Textos y tradición':'Obras principales'),nodo('p',p.obras));
            if(p.memoria)body.append(nodo('p','Memoria en el calendario romano general: '+p.memoria+' (según el rango litúrgico correspondiente).','estudio-muted'));
        }else{body.append(nodo('p',clasificar(nombre)+' · La ficha biográfica todavía no está documentada. Se conserva la atribución de la fuente, sin identificarla por conjetura.','estudio-muted'));}
        if(p?.compilador){body.append(nodo('h3','Su legado en Lumina'),nodo('p','Los comentarios de la Catena Aurea se atribuyen a sus autores originales. Explorá su colección de testimonios desde la biblioteca patrística.'),boton('Explorar los autores de la Catena',()=>mostrarCatalogo()));if(!g)return;}
        if(!g){body.append(nodo('p','No hay comentarios disponibles para esta atribución.'));return;}
        body.append(nodo('h3',p?.tipo==='fuente'?'Textos de esta atribución en Lumina':'Sus comentarios en Lumina'),nodo('p',g.entries.length+' entradas, sin multiplicar los comentarios que abarcan varios versículos. La atribución original aparece en cada comentario.','estudio-muted'));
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
    const estadoParalelos={busqueda:'',categoria:'',tipo:'',evangelio:'',cantidad:'',pagina:0};
    const nombresEvangelios=['Mateo','Marcos','Lucas','Juan'];
    function agruparPasajes(p){
        const grupos=new Map();
        for(const [e,c,d,h] of p.pasajes){if(!grupos.has(e))grupos.set(e,[]);grupos.get(e).push([c,d,h]);}
        return [...grupos].sort((a,b)=>a[0]-b[0]);
    }
    const refBreve=([c,d,h])=>c+','+d+(d===h?'':'-'+h);
    function refsParalelo(p){return agruparPasajes(p).map(([e,rs])=>nombresEvangelios[e]+' '+rs.map(refBreve).join('; ')).join(' · ');}
    function coincidenciasParalelos(f){
        const q=norm(f.busqueda).replace(/[:,]/g,',').split(/\s+/).filter(Boolean);
        return paralelos.map((p,i)=>({p,i})).filter(({p})=>{
            const grupos=agruparPasajes(p);
            const texto=norm(p.titulo+' '+p.categoria+' '+p.tipo+' '+p.nota+' '+refsParalelo(p)+' '+grupos.map(([e,rs])=>['Mt','Mc','Lc','Jn'][e]+' '+rs.map(refBreve).join(' ')).join(' '));
            return q.every(w=>texto.includes(w))&&(!f.categoria||p.categoria===f.categoria)&&(!f.tipo||p.tipo===f.tipo)&& (f.evangelio===''||grupos.some(([e])=>e===Number(f.evangelio)))&&(!f.cantidad||grupos.length===Number(f.cantidad));
        });
    }
    function mostrarParalelos(guardar=true) {
        pantalla('paralelos','Evangelios en paralelo',guardar);
        body.append(nodo('p','Sinopsis de lectura comparada: relatos, enseñanzas y afinidades temáticas. No establece una cronología única ni supone que todas las escenas semejantes sean el mismo acontecimiento.','estudio-muted'));
        const info=nodo('details',null,'estudio-entry');
        info.append(nodo('summary','Cómo leer esta sinopsis'),nodo('p','Relato paralelo: narraciones correspondientes, aunque difieran en sus detalles. Enseñanza equivalente: dichos, parábolas o discursos con contenidos cercanos. Afinidad temática: textos relacionados por un tema, sin afirmar identidad narrativa. La selección editorial se inspira en la tradición de las concordancias evangélicas; no reproduce íntegramente los cánones de Eusebio ni una sinopsis académica.'));
        body.append(info);
        const label=nodo('label','Buscar acontecimiento, enseñanza o referencia','estudio-field'),input=nodo('input');input.type='search';input.placeholder='Ej. Padrenuestro, Juan 6, Mt 14';input.value=estadoParalelos.busqueda;label.append(input);body.append(label);
        const filtros=nodo('div',null,'estudio-filter');
        function campo(t,k,opts){const l=nodo('label',t,'estudio-field'),sel=nodo('select');for(const [v,txt] of opts){const o=nodo('option',txt);o.value=v;sel.append(o);}sel.value=estadoParalelos[k];l.append(sel);filtros.append(l);sel.addEventListener('change',()=>{estadoParalelos[k]=sel.value;estadoParalelos.pagina=0;render();});return sel;}
        const cat=campo('Temática','categoria',[['','Todas'],...[...new Set(paralelos.map(p=>p.categoria))].map(c=>[c,c])]);
        const tipo=campo('Tipo de relación','tipo',[['','Todos'],...['Relato paralelo','Enseñanza equivalente','Afinidad temática'].map(t=>[t,t])]);
        const ev=campo('Evangelista presente','evangelio',[['','Cualquiera'],...nombresEvangelios.map((n,i)=>[String(i),n])]);
        const cant=campo('Cantidad de Evangelios','cantidad',[['','Cualquiera'],['2','Dos'],['3','Tres'],['4','Los cuatro']]);body.append(filtros);
        const reset=boton('Limpiar filtros',()=>{Object.assign(estadoParalelos,{busqueda:'',categoria:'',tipo:'',evangelio:'',cantidad:'',pagina:0});input.value=cat.value=tipo.value=ev.value=cant.value='';render();});
        const contador=nodo('p',null,'estudio-muted');contador.setAttribute('aria-live','polite');const tools=nodo('div',null,'estudio-filter');tools.append(contador,reset);body.append(tools);
        const lista=nodo('div',null,'estudio-body');lista.style.padding='0';const nav=nodo('div',null,'estudio-filter');body.append(lista,nav);
        const PAGE=24;
        function render(){
            const items=coincidenciasParalelos(estadoParalelos),total=Math.max(1,Math.ceil(items.length/PAGE));estadoParalelos.pagina=Math.min(Math.max(0,estadoParalelos.pagina),total-1);contador.textContent=items.length+' de '+paralelos.length+' paralelos';lista.replaceChildren();nav.replaceChildren();
            let anterior='',grid;
            for(const {p,i} of items.slice(estadoParalelos.pagina*PAGE,(estadoParalelos.pagina+1)*PAGE)){
                if(p.categoria!==anterior){lista.append(nodo('h3',p.categoria));grid=nodo('div',null,'estudio-grid');lista.append(grid);anterior=p.categoria;}
                const b=boton('',()=>mostrarParalelo(i),'estudio-card');b.append(nodo('strong',p.titulo),nodo('span',p.tipo+' · '+agruparPasajes(p).length+' Evangelios','estudio-muted'),nodo('span',refsParalelo(p),'estudio-muted'));grid.append(b);
            }
            if(!items.length)lista.append(nodo('p','No se encontraron paralelos con estos filtros.','estudio-muted'));
            if(total>1){const ant=boton('Anterior',()=>{estadoParalelos.pagina--;render();lista.scrollIntoView({block:'start'});});ant.disabled=estadoParalelos.pagina===0;const sig=boton('Siguiente',()=>{estadoParalelos.pagina++;render();lista.scrollIntoView({block:'start'});});sig.disabled=estadoParalelos.pagina===total-1;nav.append(ant,nodo('span',(estadoParalelos.pagina+1)+' / '+total,'estudio-muted'),sig);}
        }
        input.addEventListener('input',()=>{estadoParalelos.busqueda=input.value;estadoParalelos.pagina=0;render();});render();
    }
    async function mostrarParalelo(i) {
        const p=paralelos[i];pantalla('paralelo',p.titulo);const id=++ticket;
        body.append(nodo('p','Cargando los textos bíblicos…','estudio-muted'));
        let ok=false;try{ok=await asegurarBibliaCargada({mostrar:false});}catch(e){console.error(e);}
        if(id!==ticket||!dialog.open)return;body.replaceChildren();
        if(!ok){body.append(nodo('p','No se pudo cargar la Biblia. Volvé a intentar con conexión.'));return;}
        body.append(nodo('p',p.categoria+' · '+p.tipo,'estudio-muted'));
        if(p.nota)body.append(nodo('p',p.nota,'estudio-muted'));
        if(p.pasajes.some(([e,c,d,h])=>e===1&&c===16&&h>=9)&&!p.nota.includes('final largo'))body.append(nodo('p','Mc 16,9-20 corresponde al final largo transmitido en la tradición textual y recibido en el canon católico.','estudio-muted'));
        const grid=nodo('div',null,'estudio-pasajes');
        for(const [e,rs] of agruparPasajes(p)){
            const l=evangelios[e],card=nodo('article',null,'estudio-entry');card.append(nodo('h3',nombresEvangelios[e]));
            for(const [c,d,h] of rs){
                const ref=nodo('p',refBreve([c,d,h]),'estudio-muted');card.append(ref);
                const versos=obtenerPasajeLectio(l,c,d,h);
                for(const v of versos){const row=nodo('p');row.append(nodo('sup',String(v.versiculo)+' '),document.createTextNode(v.texto));const trad=boton('Tradición',()=>abrirPasaje(l,c,v.versiculo,true));trad.setAttribute('aria-label','Tradición de '+nombresEvangelios[e]+' '+c+','+v.versiculo);row.append(document.createTextNode(' '),trad);card.append(row);}
                if(!versos.length)card.append(nodo('p','Pasaje no disponible en esta edición.','estudio-muted'));else card.append(boton('Ir a '+nombresEvangelios[e]+' '+c+','+versos[0].versiculo,()=>abrirPasaje(l,c,versos[0].versiculo,false)));
            }
            grid.append(card);
        }
        body.append(grid);
    }
    async function abrirPasaje(l,c,v,tradicion=false){dialog.close();try{if(!await asegurarBibliaCargada({mostrar:false})||!referenciaBiblicaDisponible(l,c,v)){lanzarToast('Pasaje no disponible.');return;}await irAVersiculo(l,c,v);if(tradicion)await abrirPanel(l,c,v,obtenerTextoReferenciaBiblica(l,c,v));}catch(e){console.error(e);lanzarToast('No se pudo abrir el pasaje.');}}
    function mostrarHistoria(guardar=true){pantalla('historia','Historia de la salvación',guardar);body.append(nodo('p','Itinerario teológico y narrativo de la Biblia, no una cronología arqueológica. Las referencias son puntos de entrada a cada episodio.','estudio-muted'));for(const [t,desc,refs] of historia){const card=nodo('article',null,'estudio-entry');card.append(nodo('h3',t),nodo('p',desc));const r=nodo('div',null,'estudio-filter');refs.forEach(([l,c,v])=>r.append(boton(l+' '+c+','+v,()=>mostrarPasajeHistoria(l,c,v))));card.append(r);body.append(card);}}
    async function mostrarPasajeHistoria(libro,capitulo,versiculo){
        pantalla('historia-lectura',libro+' '+capitulo+','+versiculo);
        const id=++ticket;
        body.append(nodo('p','Cargando el texto bíblico…','estudio-muted'));
        let ok=false;
        try{ok=await asegurarBibliaCargada({mostrar:false});}catch(e){console.error(e);}
        if(id!==ticket||!dialog.open)return;
        body.replaceChildren();
        if(!ok){body.append(nodo('p','No se pudo cargar la Biblia. Volvé a intentar cuando esté disponible.'));return;}
        const disponibles=obtenerVersiculosLeiblesCapitulo(libro,capitulo);
        if(!disponibles.includes(versiculo)){body.append(nodo('p','El versículo solicitado no está disponible en esta edición.'));return;}
        const versos=obtenerPasajeLectio(libro,capitulo,1,Math.max(...disponibles));
        if(!versos.length){body.append(nodo('p','No se pudo recuperar el texto de este capítulo.'));return;}
        const card=nodo('article',null,'estudio-entry');
        card.append(nodo('h3',libro+' '+capitulo));
        for(const v of versos){
            const p=nodo('p');
            p.append(nodo('sup',String(v.versiculo)+' '),document.createTextNode(v.texto));
            if(fuenteTradicionParaLibro(libro)){
                const t=boton('Tradición',()=>abrirPasaje(libro,capitulo,v.versiculo,true));
                t.setAttribute('aria-label','Tradición de '+libro+' '+capitulo+','+v.versiculo);
                p.append(document.createTextNode(' '),t);
            }
            if(v.versiculo===versiculo){
                p.style.background='var(--estudio-acento-suave, rgba(190,150,70,.14))';
                p.style.borderRadius='.45rem';
                p.style.padding='.45rem .55rem';
                p.style.scrollMarginTop='1rem';
                p.setAttribute('aria-current','location');
            }
            card.append(p);
        }
        body.append(card);
        const nota=nodo('p','El versículo de referencia está resaltado.','estudio-muted');
        body.append(nota);
    }


    // Acceso directo a citas, sin conexión.
    function normalizarLibroCitaLumina(texto){
        return texto.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
    }
    const aliasCitaLumina = [
        'Gn Gen Genesis','Ex Exo Exod Exodo','Lv Lev Levitico','Nm Num Numeros','Dt Deut Deuteronomio',
        'Jos Josh Josue','Jue Jc Judg Jueces','Rt Rut Ruth','1Sam 1Sa 1S 1Samuel ISam ISamuel','2Sam 2Sa 2S 2Samuel IISam IISamuel',
        '1Re 1R 1Reyes IRe IReyes','2Re 2R 2Reyes IIRe IIReyes','1Cr 1Cron 1Cronicas ICr','2Cr 2Cron 2Cronicas IICr',
        'Esd Ezra Esdras','Neh Ne Nehemias','Tob Tb Tobias','Jdt Judit Judith','Est Ester','EstGr EsterGriego',
        '1Mac 1M 1Macabeos IMac','2Mac 2M 2Macabeos IIMac','Job Jb','Sal Sl Salmo Salmos Ps','Prov Pr Proverbios','Ecl Qo Eclesiastes',
        'Cant Ct Cantar Cantares','Sab Sb Sabiduria','Eclo Sir Si Siracida Eclesiastico','Is Isa Isaias','Jer Jr Jeremias','Lam Lm Lamentaciones','Bar Ba Baruc',
        'CJr CartaJeremias','Ez Eze Ezequiel','Dan Dn Daniel','DanGr DanielGriego','Os Oseas','Jl Joel','Am Amos','Abd Ab Ob Abdias','Jon Jonas',
        'Miq Mi Miqueas','Nah Na Nahum','Hab Ha Habacuc','Sof So Sofonias','Ag Hag Ageo','Zac Za Zacarias','Mal Ml Malaquias',
        'Mt Mat Mateo SanMateo','Mc Mr Mar Marcos SanMarcos','Lc Lk Luc Lucas SanLucas','Jn JnEv Jua Juan SanJuan','Hch Hech Hechos HechosApostoles',
        'Rom Ro Rm Romanos','1Cor 1Co 1Corintios ICor','2Cor 2Co 2Corintios IICor','Gal Ga Gálatas','Ef Efe Efesios','Flp Fil Filipenses','Col Colosenses',
        '1Tes 1Ts 1Tesalonicenses ITes','2Tes 2Ts 2Tesalonicenses IITes','1Tim 1Ti 1Tm 1Timoteo ITim','2Tim 2Ti 2Tm 2Timoteo IITim','Tit Tt Tito','Flm Fmn Filemon',
        'Heb Hb Hebreos','Sant Stgo St Santiago','1Pe 1Ped 1P 1Pedro IPe','2Pe 2Ped 2P 2Pedro IIPe','1Jn 1Juan 1J IJn','2Jn 2Juan 2J IIJn','3Jn 3Juan 3J IIIJn',
        'Jds Jud Judas','Ap Apo Apoc Apocalipsis'
    ];
    function resolverLibroCitaLumina(nombre,libros){
        const clave=normalizarLibroCitaLumina(nombre);
        return libros.find((l,i)=>normalizarLibroCitaLumina(l.nombre)===clave ||
            (aliasCitaLumina[i]||'').split(' ').some(a=>normalizarLibroCitaLumina(a)===clave));
    }
    // Distingue una referencia de una búsqueda libre. Las citas con un libro
    // reconocido y una numeración inválida también llegan al lector para dar
    // el mismo diagnóstico que en la portada.
    function esEntradaCitaDirectaLumina(valor,libros){
        const entrada=String(valor||'').trim().replace(/[–—−]/g,'-');
        const m=entrada.match(/^(.+?[\p{L})])\s*\.?\s*\d+(?=\s*(?:[,:]|$))/u);
        return !!m && !!resolverLibroCitaLumina(m[1],libros);
    }
    function interpretarCitaDirectaLumina(valor,libros){
        const entrada=String(valor||'').trim().replace(/[–—−]/g,'-');
        if(!entrada||entrada.length>180)return {error:'Escribí una cita bíblica, por ejemplo Lucas 5,1-13.17.'};
        const m=entrada.match(/^(.+?[\p{L})])\s*\.?\s*(\d+)\s*(?:[,:]\s*(.+))?$/u);
        if(!m)return {error:'Usá un libro y un capítulo, con los versículos después de una coma o dos puntos.'};
        const libro=resolverLibroCitaLumina(m[1],libros);
        if(!libro)return {error:'No se reconoce el libro bíblico. Probá con su nombre completo.'};
        const capitulo=Number(m[2]);
        if(!(Array.isArray(libro.caps)?libro.caps.includes(capitulo):capitulo>=1&&capitulo<=libro.caps))return {error:'Ese capítulo no existe en '+libro.nombre+'.'};
        if(m[3]===undefined)return {libro:libro.nombre,capitulo,rangos:null};
        const rangos=[];
        for(const parte of m[3].split(/[.,]/)){
            const r=parte.trim().match(/^(\d+)\s*(?:-\s*(\d+))?$/);
            if(!r)return {error:'Separá los versículos no consecutivos con puntos o comas; usá un guion para los rangos.'};
            const desde=Number(r[1]),hasta=Number(r[2]||r[1]);
            if(!Number.isSafeInteger(desde)||!Number.isSafeInteger(hasta)||desde<1||hasta<desde)return {error:'Revisá el orden y la numeración de los versículos.'};
            rangos.push({desde,hasta});
        }
        return {libro:libro.nombre,capitulo,rangos};
    }
    function seleccionarVersiculosCitaDirectaLumina(rangos,disponibles){
        if(!disponibles.length)return {error:'Este capítulo no tiene versículos disponibles.'};
        if(!rangos)return {versiculos:disponibles.slice()};
        const seleccion=new Set();
        for(const {desde,hasta} of rangos){
            if(!disponibles.includes(desde)||!disponibles.includes(hasta))return {error:'Algún versículo solicitado no existe en este capítulo o no está disponible en la numeración de Lumina.'};
            for(const v of disponibles)if(v>=desde&&v<=hasta)seleccion.add(v);
        }
        return {versiculos:[...seleccion].sort((a,b)=>a-b)};
    }


    async function mostrarCitaDirectaLumina(valor=''){
        pantalla('cita-directa','Ir a una cita bíblica');
        const id=++ticket;
        const form=nodo('form',null,'estudio-filter');
        const label=nodo('label','Cita bíblica','estudio-field'),input=nodo('input');
        input.type='text';input.value=valor;input.placeholder='Lucas 5,1-13.17';input.maxLength=180;input.required=true;input.autocomplete='off';input.setAttribute('enterkeyhint','search');label.append(input);
        const enviar=nodo('button','Leer pasaje','estudio-btn');enviar.type='submit';
        form.append(label,enviar);
        form.addEventListener('submit',e=>{e.preventDefault();mostrarCitaDirectaLumina(input.value);});
        body.append(form,nodo('p','Usá el nombre o la abreviatura del libro, coma o dos puntos, guiones y puntos. Ej.: Lc 5,1-13.17 o Hch 8:26-39.','estudio-muted'));
        const resultado=nodo('div',null,'estudio-body');resultado.style.padding='0';resultado.setAttribute('aria-live','polite');body.append(resultado);
        if(!valor.trim()){input.focus();return;}
        const cita=interpretarCitaDirectaLumina(valor,obtenerTodosLosLibros());
        if(cita.error){resultado.append(nodo('p',cita.error));input.focus();return;}
        resultado.append(nodo('p','Cargando pasaje…','estudio-muted'));
        let ok=false;try{ok=await asegurarBibliaCargada({mostrar:false});}catch(e){console.error(e);}
        if(id!==ticket||!dialog.open)return;
        resultado.replaceChildren();
        if(!ok){resultado.append(nodo('p','No se pudo cargar la Biblia. Volvé a intentar cuando esté disponible.'));return;}
        const {libro,capitulo,rangos}=cita;
        const seleccion=seleccionarVersiculosCitaDirectaLumina(rangos,obtenerVersiculosLeiblesCapitulo(libro,capitulo));
        if(seleccion.error){resultado.append(nodo('p',seleccion.error));return;}
        const versiculos=seleccion.versiculos;
        const referencia=libro+' '+capitulo+(rangos?','+rangos.map(r=>r.desde===r.hasta?String(r.desde):r.desde+'-'+r.hasta).join('.'):'');
        resultado.append(nodo('h3',referencia));
        const card=nodo('article',null,'estudio-entry');
        const tieneTradicion=!!fuenteTradicionParaLibro(libro);
        for(const v of versiculos){
            const texto=obtenerPasajeLectio(libro,capitulo,v,v)[0]?.texto;
            if(!texto)continue;
            const p=nodo('p');p.style.marginBottom='.65rem';
            p.append(nodo('sup',String(v)+' '),document.createTextNode(texto));
            if(tieneTradicion){
                const t=boton('Tradición',()=>abrirPasaje(libro,capitulo,v,true));t.setAttribute('aria-label','Tradición de '+libro+' '+capitulo+','+v);
                p.append(document.createTextNode(' '),t);
            }
            card.append(p);
        }
        resultado.append(card,boton('Abrir en el capítulo completo',()=>abrirPasaje(libro,capitulo,versiculos[0])));
    }
    window.esCitaDirectaLumina=valor=>esEntradaCitaDirectaLumina(valor,obtenerTodosLosLibros());
    window.abrirCitaDirectaLumina=(valor='')=>{abrir();mostrarCitaDirectaLumina(String(valor));};

    // Leccionario: calendario romano general de Ambo (MIT) y ajustes nacionales.
    const librosLiturgia = {"Num":"Números","Ps":"Salmos","Gal":"Carta a los Gálatas","Luke":"Evangelio según San Lucas","1 John":"Primera Carta de San Juan","John":"Evangelio según San Juan","Sir":"Eclesiástico","Sirach":"Eclesiástico","Eph":"Carta a los Efesios","Matt":"Evangelio según San Mateo","Isa":"Isaías","Mark":"Evangelio según San Marcos","Acts":"Hechos de los Apóstoles","1 Samuel":"Primer Libro de Samuel","1 Cor":"Primera Carta a los Corintios","2 Samuel":"Segundo Libro de Samuel","2 Tim":"Segunda Carta a Timoteo","Zephaniah":"Sofonías","Malachi":"Malaquías","Heb":"Carta a los Hebreos","1 Kings":"Primer Libro de los Reyes","1 Chronicles":"Primer Libro de las Crónicas","James":"Carta de Santiago","Joel":"Joel","2 Cor":"Segunda Carta a los Corintios","Deut":"Deuteronomio","Gen":"Génesis","Rom":"Carta a los Romanos","Lev":"Levítico","Jonah":"Jonás","Esther":"Ester","Ezek":"Ezequiel","Dan":"Daniel","Jer":"Jeremías","Micah":"Miqueas","Exod":"Éxodo","2 Kings":"Segundo Libro de los Reyes","Hosea":"Oseas","Hos":"Oseas","Wisdom":"Sabiduría","Phil":"Carta a los Filipenses","Phiippians":"Carta a los Filipenses","Baruch":"Baruc","Col":"Carta a los Colosenses","1 Pet":"Primera Carta de San Pedro","Jude":"Carta de San Judas","2 Pet":"Segunda Carta de San Pedro","2 Chronicles":"Segundo Libro de las Crónicas","Lamentations":"Lamentaciones","Amos":"Amos","Zechariah":"Zacarías","Song of Songs":"Cantar de los Cantares","Nahum":"Nahúm","Habakkuk":"Habacuc","Rev":"Apocalipsis","2 Thess":"Segunda Carta a los Tesalonicenses","Proverbs":"Proverbios","Ecclesiastes":"Eclesiastés","Job":"Job","1 Thess":"Primera Carta a los Tesalonicenses","Titus":"Carta a Tito","Philemon":"Carta a Filemón","2 John":"Segunda Carta de San Juan","3 John":"Tercera Carta de San Juan","Judg":"Jueces","Tobit":"Tobías","Josh":"Josué","Ruth":"Rut","1 Tim":"Primera Carta a Timoteo","Ezra":"Esdras","Haggai":"Ageo","Nehemiah":"Nehemías","1 Maccabees":"Primer Libro de los Macabeos","2 Maccabees":"Segundo Libro de los Macabeos"};
    const prefijosLiturgia=Object.keys(librosLiturgia).sort((a,b)=>b.length-a.length);
    let datosLiturgia=null, cargaLiturgia=null, fechaLiturgica='';
    const claveCalendarioLiturgico='lumina_calendario_liturgico_v1';
    let calendarioLiturgico='general';
    try { if(localStorage.getItem(claveCalendarioLiturgico)==='argentina')calendarioLiturgico='argentina'; } catch(e){}
    function diaCalendarioLiturgico(datos,fecha,calendario){
        if(calendario==='argentina')return datos.calendarios?.argentina?.ajustes?.[fecha] || datos.dias[fecha];
        return datos.dias[fecha];
    }
    function elegirCalendarioLiturgico(valor){
        calendarioLiturgico=valor==='argentina'?'argentina':'general';
        try {localStorage.setItem(claveCalendarioLiturgico,calendarioLiturgico);} catch(e){}
        mostrarLiturgia(fechaLiturgica || hoyLiturgico());
    }
    const hoyLiturgico=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');};
    function moverFechaLiturgica(fecha,delta){const d=new Date(fecha+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+delta);return d.toISOString().slice(0,10);}
    function fechaTextoLiturgico(fecha){return new Intl.DateTimeFormat('es-AR',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(fecha+'T12:00:00Z'));}
    function cargarLiturgia(){if(datosLiturgia)return Promise.resolve(datosLiturgia);if(!cargaLiturgia)cargaLiturgia=fetch('./lecturas-liturgicas.json').then(r=>{if(!r.ok)throw Error('Calendario no disponible');return r.json();}).then(d=>{if(d.version!==2||!d.dias||!d.calendarios?.argentina?.ajustes)throw Error('Calendario inválido o desactualizado');datosLiturgia=d;return d;}).finally(()=>{cargaLiturgia=null;});return cargaLiturgia;}
    function nombreLecturaLiturgica(id){
        const nombres={'first-reading':'Primera lectura','responsorial-psalm':'Salmo responsorial / cántico','second-reading':'Segunda lectura','gospel':'Evangelio','epistle':'Epístola'};
        if(nombres[id])return nombres[id];
        const m=id.match(/^old-testament-(reading|psalm)-(\d+)$/);return m?(m[1]==='reading'?'Lectura del Antiguo Testamento '+m[2]:'Salmo o cántico '+m[2]):'Lectura';
    }
    function separarCitaLiturgica(cita){
        const k=prefijosLiturgia.find(x=>cita.startsWith(x+' '));return k?{libro:librosLiturgia[k],resto:cita.slice(k.length+1),k}:null;
    }
    function tituloCitaLiturgica(cita){
        const x=separarCitaLiturgica(cita);if(!x)return cita;
        return x.libro+' '+x.resto.replace(/:\s*/g,':').replace(/\band\b/gi,',').replace(/\bor\b/gi,'o bien').replace(/,\s*/g,'.').replace(/:/g,',').replace(/;\s*/g,'; ');
    }
    // Parse only complete citations; partial verse letters are kept in the displayed reference.
    // Alternatives are offered separately, never joined as though they were a single reading.
    function parsearCitaLiturgica(cita){
        const x=separarCitaLiturgica(cita);if(!x)return [];
        let {libro,resto}=x;
        // Correct only clear separators and documented typographical irregularities.
        resto=resto.replace(/:\s+/g,':').replace(/\s+and\s+/gi,', ');
        if(libro==='Salmos'&&resto==='85:9-10-11-12, 13-14')resto='85:9-12, 13-14';
        if(libro==='Salmos'&&resto==='23:1-3a, 3b4, 5, 6')resto='23:1-3a, 3b-4, 5, 6';
        const opciones=resto.split(/\s+or\s+/i);
        return opciones.map(op=>{
            let cap=['Carta de San Judas','Carta a Filemón','Segunda Carta de San Juan','Tercera Carta de San Juan'].includes(libro)?1:null;
            let segmentos=[];
            for(const trozo of op.replace(/\.$/,'').split(/[,;]/)){
                const m=trozo.trim().match(/^(?:(\d+):)?(\d+)[a-z]*(?:\s*[-–]\s*(?:(\d+):)?(\d+)[a-z]*)?$/i);
                if(!m)return null;
                if(m[1])cap=Number(m[1]);if(!cap)return null;
                const finCap=m[3]?Number(m[3]):cap,desde=Number(m[2]),hasta=Number(m[4]||m[2]);
                if(finCap<cap||finCap-cap>5||desde<1||hasta<1||(finCap===cap&&hasta<desde))return null;
                segmentos.push({libro,cap,desde,finCap,hasta});cap=finCap;
            }
            return segmentos.length?segmentos:null;
        });
    }
    async function mostrarLiturgia(fecha=hoyLiturgico()){
        fechaLiturgica=fecha;pantalla('liturgia','La Palabra de hoy');const id=++ticket;
        const nav=nodo('div',null,'estudio-filter');
        const ant=boton('‹ Día anterior',()=>mostrarLiturgia(moverFechaLiturgica(fecha,-1)));
        const sig=boton('Día siguiente ›',()=>mostrarLiturgia(moverFechaLiturgica(fecha,1)));
        const hoy=boton('Hoy',()=>mostrarLiturgia(hoyLiturgico()));
        const l=nodo('label','Fecha','estudio-field'),input=nodo('input');input.type='date';input.value=fecha;input.min='2026-01-01';input.max='2027-12-31';input.addEventListener('change',()=>{if(input.value)mostrarLiturgia(input.value);});l.append(input);
        ant.disabled=fecha<='2026-01-01';sig.disabled=fecha>='2027-12-31';nav.append(ant,l,hoy,sig);body.append(nav);
        const campoCalendario=nodo('label','Calendario litúrgico','estudio-field'),selectorCalendario=nodo('select');
        for(const [valor,nombre] of [['general','Calendario romano general'],['argentina','Argentina (CEA) · adaptación parcial']]){
            const opcion=nodo('option',nombre);opcion.value=valor;selectorCalendario.append(opcion);
        }
        selectorCalendario.value=calendarioLiturgico;
        selectorCalendario.addEventListener('change',()=>elegirCalendarioLiturgico(selectorCalendario.value));
        campoCalendario.append(selectorCalendario);body.append(campoCalendario,nodo('h3',fechaTextoLiturgico(fecha)));
        const cont=nodo('div',null,'estudio-body');cont.style.padding='0';body.append(cont);cont.append(nodo('p','Cargando referencias litúrgicas…','estudio-muted'));
        let d;try{d=await cargarLiturgia();}catch(e){console.error(e);}
        if(id!==ticket||!dialog.open)return;cont.replaceChildren();
        if(!d){cont.append(nodo('p','No se pudo cargar el calendario. Conectate una vez para descargar la nueva versión de Lumina.'),boton('Reintentar',()=>mostrarLiturgia(fecha)));return;}
        const dia=diaCalendarioLiturgico(d,fecha,calendarioLiturgico);
        if(!dia){cont.append(nodo('p','No hay referencias verificadas para esta fecha. La cobertura actual es 2026–2027. No se extrapolan los ciclos.'));return;}
        const cicloAnio=Number(fecha.slice(0,4))+(fecha>=primerDomingoAdviento(Number(fecha.slice(0,4)))?1:0);
        const card=nodo('article',null,'estudio-entry');
        const colores={white:'Blanco',red:'Rojo',green:'Verde',violet:'Morado',rose:'Rosa',black:'Negro',gold:'Dorado'};
        card.append(nodo('h3',dia.nombre),nodo('p',[dia.grado,dia.tiempo,colores[dia.color]||'', 'Ciclo '+['C','A','B'][cicloAnio%3],'Ferial '+(cicloAnio%2?'I':'II')].filter(Boolean).join(' · '),'estudio-muted'));
        if(calendarioLiturgico==='argentina'){
            card.append(nodo('p','Calendario argentino: adaptación parcial en revisión. Las fechas sin ajuste nacional utilizan las referencias del calendario romano general.','estudio-muted'));
            if(dia.local)card.append(nodo('p','Celebración nacional a revisar: '+dia.local,'estudio-muted'));
        }
        if(dia.opciones?.length)card.append(nodo('p','Otras celebraciones del calendario base: '+dia.opciones.join('; '),'estudio-muted'));
        cont.append(card);
        for(const [tipo,cita] of dia.lecturas){
            const item=nodo('article',null,'estudio-entry');item.append(nodo('h3',nombreLecturaLiturgica(tipo)),nodo('p',tituloCitaLiturgica(cita)),boton('Leer en Lumina',()=>mostrarLecturaLiturgica(tipo,cita)));cont.append(item);
        }
        const info=nodo('details',null,'estudio-entry');info.append(nodo('summary','Calendario y alcance'),nodo('p','Elegí el calendario romano general o la adaptación parcial al calendario argentino de la CEA. La elección se conserva en este dispositivo y puede cambiarse sin conexión. La adaptación argentina aún no está cotejada día por día. No es un leccionario oficial ni incluye todos los propios diocesanos, las vigilias, las distintas misas de Navidad, las opciones de cada memoria o las aclamaciones. Las citas se leen en la Biblia de Lumina; el texto proclamado, las divisiones de versículos y la numeración litúrgica pueden diferir. Las referencias de salmos siguen la numeración bíblica de la fuente.','estudio-muted'),nodo('p','Datos de Ambo Liturgical Calendars, licencia MIT; adaptaciones argentinas por Lumina. Para 2026 se consultó el Calendario litúrgico para la Argentina de la Comisión Episcopal de Liturgia de la CEA.','estudio-muted'));cont.append(info);
    }
    function primerDomingoAdviento(y){const d=new Date(Date.UTC(y,10,27,12));d.setUTCDate(27+(7-d.getUTCDay())%7);return d.toISOString().slice(0,10);}
    async function mostrarLecturaLiturgica(tipo,cita){
        pantalla('lectura-liturgica',nombreLecturaLiturgica(tipo));const id=++ticket;body.append(nodo('p',tituloCitaLiturgica(cita),'estudio-muted'),nodo('p','Cargando texto de la Biblia…','estudio-muted'));
        let ok=false;try{ok=await asegurarBibliaCargada({mostrar:false});}catch(e){console.error(e);}
        if(id!==ticket||!dialog.open)return;
        body.replaceChildren();body.append(nodo('h3',tituloCitaLiturgica(cita)),nodo('p','Texto bíblico de Lumina, no una transcripción del leccionario. Las letras a, b, c indican fracciones de versículos; se muestran los versículos completos para facilitar su lectura.','estudio-muted'));
        if(!ok){body.append(nodo('p','No se pudo cargar la Biblia. Volvé a intentar con conexión.'));return;}
        const opciones=parsearCitaLiturgica(cita);
        if(!opciones.length){body.append(nodo('p','No se pudo interpretar esta referencia.'));return;}
        for(const [i,segmentos] of opciones.entries()){
            const card=nodo('article',null,'estudio-entry');
            if(opciones.length>1)card.append(nodo('h3',i===0?'Forma principal':'Forma alternativa '+i));
            if(!segmentos){card.append(nodo('p','La numeración de esta cita requiere revisión editorial; no se presenta un pasaje por conjetura.','estudio-muted'));body.append(card);continue;}
            let hubo=false, incompleto=false;
            for(const seg of segmentos)for(let c=seg.cap;c<=seg.finCap;c++){
                let l=seg.libro;if(l==='Daniel'&&c>=13)l='Daniel (Suplementos Griegos)';
                const disponibles=obtenerVersiculosLeiblesCapitulo(l,c);
                const d=c===seg.cap?seg.desde:1,h=c===seg.finCap?seg.hasta:Math.max(0,...disponibles);
                if(!disponibles.includes(d)||!disponibles.includes(h)){incompleto=true;continue;}
                const versos=obtenerPasajeLectio(l,c,d,h);
                if(!versos.length){incompleto=true;continue;}
                hubo=true;card.append(nodo('p',l+' '+c+','+d+(d===h?'':'-'+h),'estudio-muted'));
                for(const v of versos){const p=nodo('p');p.append(nodo('sup',String(v.versiculo)+' '),document.createTextNode(v.texto));
                    if(l==='Salmos'||evangelios.includes(l)){const t=boton('Tradición',()=>abrirPasaje(l,c,v.versiculo,true));t.setAttribute('aria-label','Tradición de '+l+' '+c+','+v.versiculo);p.append(document.createTextNode(' '),t);}card.append(p);}
                card.append(boton('Ir al pasaje',()=>abrirPasaje(l,c,versos[0].versiculo)));
            }
            if(incompleto||!hubo)card.append(nodo('p','Alguna referencia no coincide con la numeración de la Biblia de Lumina. Se omite ese tramo en lugar de sustituirlo por otro.','estudio-muted'));
            body.append(card);
        }
    }
    window.abrirLiturgiaLumina=()=>{abrir();mostrarLiturgia(hoyLiturgico());};


    // Comparación: textos por libro, cargados a demanda.
    const codigosComparacion=['Matt','Mark','Luke','John'];
    const edicionesComparacion=[
        {id:'pddpt',nombre:'Palabra de Dios para ti · Español',lang:'es',fuente:'https://github.com/seven1m/open-bibles/blob/3c3298f0e12b14f279c3080851e07745d8403d0a/spa-pddpt.usfx.xml',licencia:'© 2017-2022 Asociación Bíblica Latinoamericana; CC BY-SA 4.0 para la edición digital de origen. Se extrajo el texto de los versículos y se normalizaron los espacios; no se incluyen las notas. Traducción independiente desde las lenguas bíblicas, no traducción literal del SBLGNT.',licenciaUrl:'https://creativecommons.org/licenses/by-sa/4.0/'},
        {id:'sblgnt',nombre:'Nuevo Testamento griego · SBLGNT',lang:'grc',fuente:'https://github.com/Faithlife/SBLGNT/tree/d7f35adca9ec410e1d1499c63b4dd989d76c8d4d/data/sblgnt/text',licencia:'© 2010 Society of Biblical Literature y Logos Bible Software. Ed. Michael W. Holmes. CC BY 4.0. Conversión a JSON y normalización de espacios; signos críticos conservados.',licenciaUrl:'https://creativecommons.org/licenses/by/4.0/'},
        {id:'vulgata',nombre:'Vulgata Clementina',lang:'la',fuente:'https://github.com/jrichter/ClementineVulgateConverter/tree/38292f3f91e874d3db9e7e9bf7abd23da3217054/latin',licencia:'Dominio público. Transcripción del Clementine Vulgate Project (Michael Tweedale y colaboradores). Conversión a JSON; se retiraron marcas de composición poética y se normalizaron los espacios.'}
    ];
    const cacheComparacion=new Map(), pendientesComparacion=new Map();
    const clavePreferenciasComparacion='lumina_versiones_comparacion_v2';
    let seleccionComparacion=new Set(edicionesComparacion.map(e=>e.id));
    try{const v=JSON.parse(localStorage.getItem(clavePreferenciasComparacion)||JSON.stringify(['pddpt',...JSON.parse(localStorage.getItem('lumina_versiones_comparacion_v1')||'["sblgnt","vulgata"]')]));if(Array.isArray(v))seleccionComparacion=new Set(v.filter(k=>edicionesComparacion.some(e=>e.id===k)));}catch(e){}
    function cargarComparacion(codigo){
        if(!codigosComparacion.includes(codigo))return Promise.reject(Error('Libro no disponible'));
        if(cacheComparacion.has(codigo))return Promise.resolve(cacheComparacion.get(codigo));
        if(!pendientesComparacion.has(codigo)){
            pendientesComparacion.set(codigo,fetch('./traducciones/'+codigo+'.json').then(r=>{if(!r.ok)throw Error('No se pudo cargar el libro');return r.json();}).then(x=>{if(x.libro!==codigo||x.version!==1||!x.sblgnt||!x.vulgata)throw Error('Formato inesperado');cacheComparacion.set(codigo,x);return x;}).finally(()=>pendientesComparacion.delete(codigo)));
        }
        return pendientesComparacion.get(codigo);
    }
    function buscarTextoPddpt(capitulo,versiculo){
        const v=Number(versiculo), datos=capitulo||{};
        if(typeof datos[v]==='string'&&datos[v].trim())return {texto:datos[v],referencia:String(v)};
        const entradas=Object.entries(datos).filter(([k,t])=>{
            const m=k.match(/^(\d+)[a-z]?(?:[-–](\d+)[a-z]?)?$/i);
            return m&&typeof t==='string'&&t.trim()&&v>=Number(m[1])&&v<=Number(m[2]||m[1]);
        });
        if(entradas.length)return {texto:entradas.map(x=>x[1]).join(' '),referencia:entradas.map(x=>x[0]).join(', ')};
        if(typeof datos[v]==='string')return {texto:'',referencia:String(v),vacio:true};
        return null;
    }
    async function mostrarComparacion(inicial=null){
        pantalla('comparacion','Comparación bíblica');const id=++ticket;
        body.append(nodo('p','Los cuatro Evangelios en dos versiones españolas, griego y latín. Palabra de Dios para ti es una traducción independiente; ayuda a comprender el sentido sin afirmar que corresponda exactamente a la edición griega. Podés consultar las ediciones adicionales con conexión o descargar los cuatro Evangelios para usarlos sin internet. La descarga completa es opcional.','estudio-muted'));
        let ok=false;try{ok=await asegurarBibliaCargada({mostrar:false});}catch(e){console.error(e);}
        if(id!==ticket||!dialog.open)return;
        if(!ok){body.append(nodo('p','No se pudo cargar la Biblia de Lumina.'));return;}
        const panelOffline=nodo('article',null,'estudio-entry');
        panelOffline.id='panel-traducciones-offline';
        const estadoOffline=nodo('p','Comprobando disponibilidad sin conexión…','estudio-muted');
        estadoOffline.setAttribute('data-traducciones-estado','');
        estadoOffline.setAttribute('aria-live','polite');
        const instalarOffline=boton('Descargar para usar sin conexión',()=>{void solicitarTraduccionesOfflineLumina();});
        instalarOffline.setAttribute('data-traducciones-instalar','');
        instalarOffline.hidden=true;
        const pausarOffline=boton('Desactivar descarga automática',()=>pausarTraduccionesOfflineLumina());
        pausarOffline.setAttribute('data-traducciones-pausar','');
        pausarOffline.hidden=true;
        panelOffline.append(nodo('h3','Traducciones sin conexión'),estadoOffline,instalarOffline,document.createTextNode(' '),pausarOffline);
        body.append(panelOffline);
        void actualizarIndicadorConexion();
        const filtros=nodo('div',null,'estudio-filter');
        function campo(t){const l=nodo('label',t,'estudio-field'),sel=nodo('select');l.append(sel);filtros.append(l);return sel;}
        const libroSel=campo('Evangelio'),capSel=campo('Capítulo'),verSel=campo('Versículo');
        function op(s,v,t){const o=nodo('option',t);o.value=String(v);s.append(o);}
        evangelios.forEach((l,i)=>op(libroSel,i,nombresEvangelios[i]));
        libroSel.value=String(inicial&&evangelios.includes(inicial.libro)?evangelios.indexOf(inicial.libro):0);
        const prefs=nodo('div',null,'estudio-filter');
        for(const e of edicionesComparacion){
            const l=nodo('label',null,'estudio-field'), cb=nodo('input');cb.type='checkbox';cb.style.width='auto';cb.checked=seleccionComparacion.has(e.id);l.style.display='flex';l.style.alignItems='center';l.append(cb,document.createTextNode(e.nombre));prefs.append(l);
            cb.addEventListener('change',()=>{if(cb.checked)seleccionComparacion.add(e.id);else seleccionComparacion.delete(e.id);try{localStorage.setItem(clavePreferenciasComparacion,JSON.stringify([...seleccionComparacion]));}catch(err){}render();});
        }
        const controles=nodo('div',null,'estudio-filter'),resultados=nodo('div',null,'estudio-body');resultados.style.padding='0';resultados.setAttribute('aria-live','polite');
        const anterior=boton('‹ Versículo anterior',()=>mover(-1)),siguiente=boton('Versículo siguiente ›',()=>mover(1));controles.append(anterior,siguiente);
        body.append(filtros,prefs,controles,resultados);
        function poblarCap(cap){capSel.replaceChildren();const libro=evangelios[Number(libroSel.value)];obtenerListaCapitulos(libro).forEach(c=>op(capSel,c,c));if([...capSel.options].some(o=>o.value===String(cap)))capSel.value=String(cap);poblarVersos();}
        function poblarVersos(v){verSel.replaceChildren();const libro=evangelios[Number(libroSel.value)];obtenerVersiculosLeiblesCapitulo(libro,Number(capSel.value)).filter(Number.isInteger).forEach(n=>op(verSel,n,n));if([...verSel.options].some(o=>o.value===String(v)))verSel.value=String(v);}
        function mover(delta){const target=verSel.selectedIndex+delta;if(target>=0&&target<verSel.options.length){verSel.selectedIndex=target;render();}}
        let renderId=0;
        async function render(){
            const rid=++renderId,e=Number(libroSel.value),libro=evangelios[e],c=Number(capSel.value),v=Number(verSel.value);
            resultados.replaceChildren();anterior.disabled=verSel.selectedIndex<=0;siguiente.disabled=verSel.selectedIndex<0||verSel.selectedIndex>=verSel.options.length-1;
            if(!referenciaBiblicaDisponible(libro,c,v)){resultados.append(nodo('p','Seleccioná un versículo disponible.'));return;}
            const ref=nombresEvangelios[e]+' '+c+','+v;
            const base=nodo('article',null,'estudio-entry');base.append(nodo('h3','Biblia de Lumina · Español'),nodo('p',ref,'estudio-muted'),nodo('p',obtenerTextoReferenciaBiblica(libro,c,v),'estudio-prosa'),boton('Ir al pasaje',()=>abrirPasaje(libro,c,v)),document.createTextNode(' '),boton('Tradición',()=>abrirPasaje(libro,c,v,true)));resultados.append(base);
            const elegidas=edicionesComparacion.filter(x=>seleccionComparacion.has(x.id));if(!elegidas.length)return;
            const estado=nodo('p','Cargando las ediciones seleccionadas…','estudio-muted');resultados.append(estado);
            let datos;try{datos=await cargarComparacion(codigosComparacion[e]);}catch(err){console.error(err);}
            if(id!==ticket||rid!==renderId||!dialog.open)return;estado.remove();
            // Cada edición puede estar disponible aunque otra descarga haya fallado.
            let ayuda=null;
            if(elegidas.some(ed=>ed.id==='pddpt')){
                try{const r=await fetch('./traducciones/pddpt/'+codigosComparacion[e]+'.json');if(!r.ok)throw Error('Versión no disponible');ayuda=await r.json();}catch(err){console.error(err);}
                if(id!==ticket||rid!==renderId||!dialog.open)return;
            }
            if(typeof actualizarIndicadorConexion==='function')void actualizarIndicadorConexion();
            for(const ed of elegidas){
                const agrupado=ed.id==='pddpt'?buscarTextoPddpt(ayuda?.versiculos?.[c],v):null;
                const card=nodo('article',null,'estudio-entry'),txt=ed.id==='pddpt'?agrupado?.texto:datos?.[ed.id]?.[c]?.[v];
                const refEdicion=agrupado?nombresEvangelios[e]+' '+c+','+agrupado.referencia:ref;
                card.append(nodo('h3',ed.nombre),nodo('p',refEdicion+' · Numeración de esta edición','estudio-muted'));
                if(agrupado&&agrupado.referencia!==String(v))card.append(nodo('p','La edición presenta este texto como una unidad agrupada o subdividida. Se conserva su referencia original, sin repartir el contenido por conjetura.','estudio-muted'));
                if(txt){const p=nodo('p',txt,'estudio-prosa');p.lang=ed.lang;p.dir='ltr';card.append(p);}
                else if(agrupado?.vacio)card.append(nodo('p','La fuente digital registra esta referencia sin texto bíblico. No se ha añadido una traducción por conjetura.','estudio-muted'));
                else if((ed.id==='pddpt'&&!ayuda)||(ed.id!=='pddpt'&&!datos))card.append(nodo('p','Esta edición todavía no está disponible en la caché. Conectate y volvé a intentar.','estudio-muted'),boton('Reintentar',render));
                else card.append(nodo('p','No hay texto con este número en la edición. Puede corresponder a una variante textual o diferencia de versificación; no se sustituye por otro versículo.','estudio-muted'));
                resultados.append(card);
            }
            const aviso=nodo('details',null,'estudio-entry');aviso.append(nodo('summary','Criterios de comparación'),nodo('p','Se muestran referencias homónimas en cada edición. No se ha realizado una alineación crítica palabra por palabra ni una tabla exhaustiva de equivalencias. En casos de numeración divergente, consultá la edición fuente. El SBLGNT conserva los signos de su aparato crítico, aunque el aparato completo no se reproduce. No se trata de una reconstrucción de los autógrafos.','estudio-muted'));resultados.append(aviso);
            const creditos=nodo('details',null,'estudio-entry');creditos.append(nodo('summary','Créditos y licencias de las ediciones'));for(const ed of elegidas){creditos.append(nodo('h3',ed.nombre),nodo('p',ed.licencia,'estudio-muted'));const p=nodo('p','Fuente: '+ed.fuente,'estudio-muted');p.style.overflowWrap='anywhere';creditos.append(p);if(ed.licenciaUrl){const l=nodo('p','Licencia: '+ed.licenciaUrl,'estudio-muted');l.style.overflowWrap='anywhere';creditos.append(l);}}resultados.append(creditos);
        }
        libroSel.addEventListener('change',()=>{poblarCap();render();});capSel.addEventListener('change',()=>{poblarVersos();render();});verSel.addEventListener('change',render);
        poblarCap(inicial?.capitulo);poblarVersos(inicial?.versiculo);render();
    }
    window.abrirComparacionLumina=(libro,capitulo,versiculo)=>{abrir();mostrarComparacion(libro?{libro,capitulo,versiculo}:null);};


    let datosIntroducciones=null,promesaIntroducciones=null;
    const suplementosIntroducciones=new Set(['Ester (Suplementos Griegos)','Daniel (Suplementos Griegos)','Carta de Jeremías']);
    function cargarIntroducciones(){
        if(datosIntroducciones)return Promise.resolve(datosIntroducciones);
        if(!promesaIntroducciones)promesaIntroducciones=fetch('./introducciones-biblicas.json').then(r=>{if(!r.ok)throw Error('Introducciones no disponibles');return r.json();}).then(d=>{if(d.version!==1||Object.keys(d.libros||{}).length!==76)throw Error('Datos incompletos');datosIntroducciones=d.libros;return datosIntroducciones;}).finally(()=>{promesaIntroducciones=null;});
        return promesaIntroducciones;
    }
    async function mostrarIndiceIntroducciones(guardar=true){
        pantalla('introducciones','Introducciones bíblicas',guardar);const id=++ticket;
        body.append(nodo('p','73 libros canónicos, con fichas propias para las tres entradas complementarias de la navegación de Lumina. Introducciones breves y opcionales, de elaboración editorial.','estudio-muted'));
        let db;try{db=await cargarIntroducciones();}catch(err){console.error(err);}
        if(id!==ticket||!dialog.open)return;
        if(!db){body.append(nodo('p','No se pudieron cargar las fichas. Conectate una vez para actualizar Lumina.'),boton('Reintentar',()=>mostrarIndiceIntroducciones(false)));return;}
        const l=nodo('label','Buscar libro','estudio-field'),input=nodo('input');input.type='search';input.placeholder='Ej. Génesis, Juan, Macabeos';l.append(input);body.append(l);
        const filtro=nodo('select');for(const [v,t] of [['','Todos los libros'],['at','Antiguo Testamento'],['nt','Nuevo Testamento']]){const o=nodo('option',t);o.value=v;filtro.append(o);}const lf=nodo('label','Testamento','estudio-field');lf.append(filtro);body.append(lf);
        const contador=nodo('p',null,'estudio-muted'),lista=nodo('div');body.append(contador,lista);
        function render(){lista.replaceChildren();const q=norm(input.value);let total=0;
            for(const [testamento,libros] of Object.entries(canonBiblico)){
                const nt=libros.some(x=>x.nombre==='Evangelio según San Mateo');
                if(filtro.value&&(filtro.value==='nt')!==nt)continue;
                const items=libros.filter(x=>db[x.nombre]&&norm(x.nombre).includes(q));if(!items.length)continue;
                total+=items.length;lista.append(nodo('h3',nt?'Nuevo Testamento':'Antiguo Testamento'));const grid=nodo('div',null,'estudio-grid');lista.append(grid);
                for(const {nombre} of items){const btn=boton('',()=>mostrarIntroduccion(nombre),'estudio-card');btn.append(nodo('strong',nombre),nodo('span',suplementosIntroducciones.has(nombre)?'Entrada complementaria':'Introducción al libro','estudio-muted'));grid.append(btn);}
            }contador.textContent=total+' fichas';if(!total)lista.append(nodo('p','No se encontraron libros.','estudio-muted'));}
        input.addEventListener('input',render);filtro.addEventListener('change',render);render();
    }
    async function mostrarIntroduccion(libro){
        pantalla('introduccion','Introducción · '+libro);const id=++ticket;body.append(nodo('p','Cargando introducción…','estudio-muted'));let db;
        try{db=await cargarIntroducciones();}catch(e){console.error(e);}
        if(id!==ticket||!dialog.open)return;body.replaceChildren();
        const f=db?.[libro];if(!f){body.append(nodo('p','Introducción no disponible.'),boton('Reintentar',()=>mostrarIntroduccion(libro)));return;}
        body.append(nodo('p','Introducción editorial breve · Perspectiva católica y estudio histórico-literario','estudio-muted'));
        if(suplementosIntroducciones.has(libro))body.append(nodo('p','Entrada de navegación complementaria, no un libro adicional al canon de 73 libros.','estudio-muted'));
        for(const [campo,titulo] of [['autoria','Autoría y composición'],['contexto','Contexto histórico'],['genero','Género literario'],['estructura','Estructura'],['teologia','Ejes teológicos'],['tradicion','Recepción en la Tradición']]){
            const card=nodo('article',null,'estudio-entry');card.append(nodo('h3',titulo),nodo('p',f[campo]));body.append(card);
        }
        body.append(boton('Ver capítulos del libro',()=>{dialog.close();const caps=obtenerListaCapitulos(libro);if(caps.length)abrirCapitulosV2(libro,caps.length);}));
    }
    window.abrirIntroduccionLumina=(libro)=>{abrir();mostrarIntroduccion(libro);};

    window.abrirEstudioLumina=(seccion='inicio')=>{
        abrir();
        if(seccion==='catalogo')return mostrarCatalogo();
        if(seccion==='paralelos')return mostrarParalelos();
        if(seccion==='historia')return mostrarHistoria();
        if(seccion==='introducciones')return mostrarIndiceIntroducciones();
        inicio();
    };
    document.addEventListener('click',event=>{const b=event.target.closest?.('.estudio-autor-enlace');if(!b)return;const nombre=b.textContent;abrir();mostrarFicha(claveAutor(nombre));});
    // Pure indexing is exposed only for the test harness when there is no real browser.
    if(typeof window.__luminaEstudioTest==='function')window.__luminaEstudioTest({indexar,claveAutor,separarAtribucion,paralelos,historia,perfiles,agruparPasajes,coincidenciasParalelos,parsearCitaLiturgica,tituloCitaLiturgica,primerDomingoAdviento,moverFechaLiturgica,interpretarCitaDirectaLumina,seleccionarVersiculosCitaDirectaLumina,esEntradaCitaDirectaLumina});
})();
