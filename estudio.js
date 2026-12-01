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
            const url=p.fuenteUrl||(p.fuente?'https://www.vatican.va/content/benedict-xvi/es/audiences/'+p.fuente.slice(0,4)+'/documents/hf_ben-xvi_aud_'+p.fuente+'.html':null);
            if(url)body.append(enlace(url.includes('/content/benedict-xvi/')?'Fuente: catequesis de Benedicto XVI':'Fuente de consulta',url));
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
