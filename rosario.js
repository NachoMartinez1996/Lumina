"use strict";
/* Santo Rosario de Lumina: recursos locales, sin servicios externos. */
const MYSTERIES=[
["joy","Lc 1,26-38",["La Anunciación del Señor","The Annunciation","Annuntiatio Domini"],["Humildad y confianza","Humility and trust","Humilitas et fiducia"]],
["joy","Lc 1,39-56",["La Visitación de María a Isabel","The Visitation","Visitatio Mariae"],["Caridad y servicio","Charity and service","Caritas et ministerium"]],
["joy","Lc 2,1-20",["El Nacimiento del Señor","The Nativity of the Lord","Nativitas Domini"],["Pobreza de espíritu","Poverty of spirit","Paupertas spiritus"]],
["joy","Lc 2,22-40",["La Presentación de Jesús en el Templo","The Presentation in the Temple","Praesentatio Domini"],["Obediencia y ofrecimiento","Obedience and self-offering","Oboedientia et oblatio"]],
["joy","Lc 2,41-52",["Jesús perdido y hallado en el Templo","The Finding in the Temple","Inventio Iesu in templo"],["Buscar fielmente a Cristo","To seek Christ faithfully","Christum fideliter quaerere"]],
["light","Mt 3,13-17",["El Bautismo de Jesús en el Jordán","The Baptism in the Jordan","Baptisma Iesu in Iordane"],["Vivir como hijos de Dios","To live as children of God","Ut filii Dei vivere"]],
["light","Jn 2,1-11",["Las bodas de Caná","The Wedding at Cana","Nuptiae Canae"],["Confianza en la intercesión de María","Trust in Mary's intercession","Fiducia in intercessione Mariae"]],
["light","Mc 1,14-15",["El anuncio del Reino y la conversión","The Proclamation of the Kingdom","Annuntiatio Regni Dei"],["Conversión del corazón","Conversion of heart","Conversio cordis"]],
["light","Lc 9,28-36",["La Transfiguración del Señor","The Transfiguration","Transfiguratio Domini"],["Escuchar a Cristo","To listen to Christ","Christum audire"]],
["light","Lc 22,14-20",["La institución de la Eucaristía","The Institution of the Eucharist","Institutio Eucharistiae"],["Amor eucarístico","Eucharistic love","Amor eucharisticus"]],
["sorrow","Lc 22,39-46",["La oración de Jesús en Getsemaní","The Agony in the Garden","Agonia Iesu in horto"],["Aceptar la voluntad del Padre","To accept the Father's will","Voluntatem Patris accipere"]],
["sorrow","Mc 15,15",["La flagelación de Jesús","The Scourging at the Pillar","Flagellatio Domini"],["Pureza y reparación","Purity and reparation","Puritas et reparatio"]],
["sorrow","Mt 27,27-31",["La coronación de espinas","The Crowning with Thorns","Coronatio spinis"],["Humildad en la humillación","Humility in humiliation","Humilitas in humiliatione"]],
["sorrow","Jn 19,16-17",["Jesús lleva la cruz","The Carrying of the Cross","Baiulatio Crucis"],["Perseverancia","Perseverance","Perseverantia"]],
["sorrow","Lc 23,33-46",["La crucifixión y muerte de Jesús","The Crucifixion","Crucifixio et mors Domini"],["Perdón y entrega","Forgiveness and self-offering","Venia et oblatio"]],
["glory","Mt 28,1-10",["La Resurrección del Señor","The Resurrection","Resurrectio Domini"],["Fe viva","Living faith","Fides viva"]],
["glory","Hch 1,6-11",["La Ascensión del Señor","The Ascension","Ascensio Domini"],["Esperanza del cielo","Hope of heaven","Spes caelestis"]],
["glory","Hch 2,1-4",["La venida del Espíritu Santo","The Descent of the Holy Spirit","Descensus Spiritus Sancti"],["Docilidad al Espíritu","Docility to the Spirit","Docilitas Spiritui Sancto"]],
["glory","Lc 1,46-55",["La Asunción de María","The Assumption of Mary","Assumptio Beatae Mariae"],["Deseo de santidad","Desire for holiness","Desiderium sanctitatis"]],
["glory","Ap 12,1",["La Coronación de María","The Coronation of Mary","Coronatio Beatae Mariae"],["Confianza filial","Filial trust","Fiducia filialis"]]
];
const GROUPS=["joy","light","sorrow","glory"];
const I18N={
es:{
voiceSettings:"Voces del Rosario",voiceChoice:"Voz de la oración",voiceAutomatic:"Automática (según el idioma)",voiceUnavailable:"No hay voces de este idioma instaladas. Revisá la síntesis de voz de tu dispositivo.",voiceLatinMissing:"No hay una voz latina instalada. Si aparece una italiana, podés elegirla como aproximación al latín eclesiástico; no es una voz latina.",voiceItalian:"Italiano (aproximación al latín eclesiástico)",voiceSavedMissing:"La voz guardada no está disponible en este dispositivo.",voiceHelp:"Cada idioma conserva su propia voz en este dispositivo. Las voces sin conexión dependen del sistema.",
title:"Santo Rosario",tag:"La Tradición iluminando la Palabra",back:"Volver a Lumina",settings:"Prepará tu oración",
language:"Idioma de las oraciones",mysteries:"Misterios",suggestion:"Sugeridos para hoy",all:"Los veinte misterios",begin:"Comenzar a rezar",continue:"Continuar donde quedé",restart:"Comenzar de nuevo",stop:"Volver a elegir",prev:"Anterior",next:"Siguiente",finish:"Terminar y guardar",listen:"Escuchar",silence:"Detener voz",noVoice:"La voz no está disponible en este dispositivo.",pause:"Pausa contemplativa",prayers:"Oraciones",progress:"Progreso",completed:"Rosario concluido",doneText:"Que la contemplación de Cristo dé fruto en tu vida.",history:"Rosarios concluidos en este dispositivo",saveHistory:"Guardar un historial local de oración (opcional)",optional:"Opciones de oración",bible:"Leer la Biblia de Lumina en cada misterio",patristic:"Meditación en diálogo con la Tradición",litanies:"Letanías lauretanas completas",fatima:"Jaculatoria de Fátima",voc:"Jaculatoria por las vocaciones",open:"Comenzar con",credo:"Credo de los Apóstoles",psalm:"Invocación sálmica",psalmHint:"Invocación sálmica: Sal 70 (69), 2",psalmRef:"Sal 70 (69), 2",mode:"Modalidad de oración",solo:"Individual",together:"Acompañado",modeHelp:"En la oración acompañada se distinguen la primera parte y la respuesta de las tres oraciones principales.",leader:"Guía",response:"Respuesta",finale:"Oración mariana final",angelus:"Ángelus con sus tres Avemarías",regina:"Regina Caeli y tres Avemarías",paschal:"En Pascua se acostumbra rezar el Regina Caeli. Podés elegirlo, sin cambio automático.",pope:"Por las intenciones del Santo Padre",intention:"Intención personal (queda en este dispositivo)",intentionHelp:"Opcional. No se sincroniza ni se envía a ningún servicio.",intentionShow:"Intención ofrecida",pet:"Pedimos el fruto de este misterio:",verse:"Pasaje bíblico",verseEdition:"Biblia de Lumina (en español)",bibleMissing:"No se pudo cargar el pasaje. Podés continuar rezando sin conexión.",trad:"Para contemplar",tradText:"Meditá esta petición a la luz de la Escritura y de la Tradición viva de la Iglesia. Los comentarios patrísticos verificables se consultan en la biblioteca de Lumina.",noteMarian:"Esta referencia evoca la alabanza bíblica a María; no relata directamente el dogma de la Asunción.",noteCrown:"Esta imagen apocalíptica se aplica tradicionalmente a María, sin ser una narración literal de su coronación.",prayerCross:"Señal de la Cruz",prayerFather:"Padrenuestro",prayerMary:"Avemaría",prayerGlory:"Gloria",prayerFatima:"Jaculatoria de Fátima",prayerVoc:"Oración por las vocaciones",prayerSalve:"Salve Regina",prayerLit:"Letanías lauretanas",prayerAngelus:"Ángelus",prayerRegina:"Regina Caeli",prayerCreed:"Símbolo de los Apóstoles",prayerPsalm:"Invocación sálmica",prayerClose:"Señal de la Cruz",mysteryNumber:"Misterio",of:"de",readFull:"Leer el pasaje completo",notSynced:"La oración y el progreso se guardan solamente en este dispositivo. La lectura bíblica utiliza el texto local de Lumina.",voiceInfo:"La lectura por voz depende de las voces instaladas. No se descargan grabaciones.",shortMyst:"Misterio",faith:"Por la fe, la esperanza y la caridad",explanation:"Las peticiones de cada misterio son propuestas de meditación; no forman parte de una fórmula obligatoria.",choose:"Elegí",saved:"Se guardó el avance",resumed:"Avance recuperado",full:"Rosario completo"},
en:{
voiceSettings:"Rosary voices",voiceChoice:"Prayer voice",voiceAutomatic:"Automatic (by language)",voiceUnavailable:"No voices for this language are installed. Check your device’s text-to-speech settings.",voiceLatinMissing:"No Latin voice is installed. If an Italian voice is listed, you may select it as an approximation of ecclesiastical Latin; it is not a Latin voice.",voiceItalian:"Italian (approximate ecclesiastical Latin)",voiceSavedMissing:"The saved voice is unavailable on this device.",voiceHelp:"Each language keeps its own voice on this device. Offline voices depend on the system.",
title:"Holy Rosary",tag:"Tradition illuminating the Word",back:"Back to Lumina",settings:"Prepare your prayer",
language:"Prayer language",mysteries:"Mysteries",suggestion:"Suggested for today",all:"All twenty mysteries",begin:"Begin praying",continue:"Resume prayer",restart:"Start again",stop:"Change selection",prev:"Previous",next:"Next",finish:"Finish and save",listen:"Read aloud",silence:"Stop voice",noVoice:"Speech is unavailable on this device.",pause:"A moment of contemplation",prayers:"Prayers",progress:"Progress",completed:"Rosary completed",doneText:"May contemplation of Christ bear fruit in your life.",history:"Rosaries completed on this device",saveHistory:"Keep a local prayer history (optional)",optional:"Prayer options",bible:"Read Lumina's Bible for each mystery",patristic:"Meditation in dialogue with Tradition",litanies:"Complete Litany of Loreto",fatima:"Fatima prayer",voc:"Prayer for vocations",open:"Opening prayer",credo:"Apostles' Creed",psalm:"Psalm invocation",psalmHint:"Psalm invocation: Ps 70 (69):2",psalmRef:"Ps 70 (69):2",mode:"Prayer mode",solo:"Individual",together:"Together",modeHelp:"In group prayer the opening part and the response of the three main prayers are shown separately.",leader:"Leader",response:"Response",finale:"Closing Marian prayer",angelus:"Angelus with its three Hail Marys",regina:"Regina Caeli and three Hail Marys",paschal:"During Eastertide the Regina Caeli is customary. You may choose it; nothing changes automatically.",pope:"For the intentions of the Holy Father",intention:"Personal intention (stored only here)",intentionHelp:"Optional. Never sent or synced.",intentionShow:"Intention offered",pet:"Suggested fruit of this mystery:",verse:"Scripture passage",verseEdition:"Lumina Bible (Spanish)",bibleMissing:"Scripture could not be loaded. You can keep praying offline.",trad:"For contemplation",tradText:"Contemplate this intention in the light of Scripture and the living Tradition of the Church. Verified patristic commentaries can be explored in Lumina's library.",noteMarian:"This verse evokes biblical praise of Mary; it does not directly narrate the dogma of the Assumption.",noteCrown:"This apocalyptic image is traditionally associated with Mary; it is not a literal account of her coronation.",prayerCross:"Sign of the Cross",prayerFather:"Our Father",prayerMary:"Hail Mary",prayerGlory:"Glory Be",prayerFatima:"Fatima prayer",prayerVoc:"Prayer for vocations",prayerSalve:"Hail, Holy Queen",prayerLit:"Litany of Loreto",prayerAngelus:"Angelus",prayerRegina:"Regina Caeli",prayerCreed:"Apostles' Creed",prayerPsalm:"Psalm invocation",prayerClose:"Sign of the Cross",mysteryNumber:"Mystery",of:"of",readFull:"Read the entire passage",notSynced:"Prayer progress is saved only on this device. Scripture is read from Lumina's own offline Bible.",voiceInfo:"Speech depends on locally available voices; no recordings are downloaded.",shortMyst:"Mystery",faith:"For faith, hope and charity",explanation:"The intentions offered for each mystery are meditation aids, not obligatory prayers.",choose:"Choose",saved:"Progress saved",resumed:"Prayer resumed",full:"Complete Rosary"},
la:{
voiceSettings:"Voces Rosarii",voiceChoice:"Vox orationis",voiceAutomatic:"Automatice (secundum linguam)",voiceUnavailable:"Vox huius linguae non praesto est. Optiones vocis machinae inspice.",voiceLatinMissing:"Vox Latina non praesto est. Vox Italica, si adest, ad pronunciationem ecclesiasticam approximandam eligi potest; non est vox Latina.",voiceItalian:"Italice (approximatio pronunciationis ecclesiasticae)",voiceSavedMissing:"Vox servata in hac machina non praesto est.",voiceHelp:"Vox cuiusque linguae hic servatur. Voces sine rete a machina pendent.",
title:"Sanctum Rosarium",tag:"Traditio Verbum illuminans",back:"Ad Luminam redire",settings:"Orationem para",
language:"Lingua precum",mysteries:"Mysteria",suggestion:"Hodie proposita",all:"Omnia viginti mysteria",begin:"Orationem incipe",continue:"Orationem resume",restart:"De integro incipe",stop:"Electionem muta",prev:"Praecedens",next:"Sequens",finish:"Perfice et serva",listen:"Voce recita",silence:"Vox sistatur",noVoice:"Vox apta in hac machina non praesto est.",pause:"Silentium ad meditandum",prayers:"Preces",progress:"Progressus",completed:"Rosarium absolutum",doneText:"Contemplatio Christi fructum in vita tua afferat.",history:"Rosaria in hac machina completa",saveHistory:"Historiam orationis hic servare (ad libitum)",optional:"Preces ad libitum",bible:"Scripturam ex Lumina legere",patristic:"Meditatio cum Traditione",litanies:"Litaniae Lauretanae",fatima:"Precatio Fatimae",voc:"Precatio pro vocationibus",open:"Oratio initialis",credo:"Symbolum Apostolorum",psalm:"Invocatio psalmica",psalmHint:"Invocatio psalmica: Ps 70 (69), 2",psalmRef:"Ps 70 (69), 2",mode:"Modus orandi",solo:"Singillatim",together:"Una cum aliis",modeHelp:"In oratione communi prima pars et responsum trium precum principalium distinguuntur.",leader:"Dux",response:"Responsum",finale:"Precatio Mariana finalis",angelus:"Angelus cum tribus salutationibus",regina:"Regina caeli et tres salutationes",paschal:"Tempore paschali Regina caeli dici solet; tu eligere potes.",pope:"Pro intentionibus Summi Pontificis",intention:"Intentio propria (hic tantum servata)",intentionHelp:"Ad libitum; numquam mittitur.",intentionShow:"Intentio oblata",pet:"Fructum huius mysterii petimus:",verse:"Locus Sacrae Scripturae",verseEdition:"Biblia Luminae (Hispanice)",bibleMissing:"Locus Scripturae legi non potest. Orationem prosequi licet.",trad:"Ad contemplandum",tradText:"Hanc petitionem secundum Scripturam et Traditionem Ecclesiae meditare. Commentarii Patrum in bibliotheca Luminae reperiuntur.",noteMarian:"Hic locus laudem Mariae exprimit, non narrationem directam Assumptionis.",noteCrown:"Haec imago apocalyptica ad Mariam traditionaliter refertur; coronationem directe non narrat.",prayerCross:"Signum crucis",prayerFather:"Pater noster",prayerMary:"Ave Maria",prayerGlory:"Gloria Patri",prayerFatima:"Precatio Fatimae",prayerVoc:"Pro vocationibus",prayerSalve:"Salve Regina",prayerLit:"Litaniae Lauretanae",prayerAngelus:"Angelus Domini",prayerRegina:"Regina caeli",prayerCreed:"Symbolum Apostolorum",prayerPsalm:"Invocatio psalmica",prayerClose:"Signum crucis",mysteryNumber:"Mysterium",of:"ex",readFull:"Locum integrum legere",notSynced:"Progressus tantum in hac machina servatur. Textus biblicus Hispanicus ex Lumina sumitur.",voiceInfo:"Vox a machina pendet; nullus sonus externus requiritur.",shortMyst:"Mysterium",faith:"Pro fide, spe et caritate",explanation:"Fructus mysteriorum ad meditationem proponuntur; non sunt preces obligatoriae.",choose:"Elige",saved:"Progressus servatus",resumed:"Oratio resumpta",full:"Rosarium integrum"}
};
// Las lecturas de la Escritura y la Tradición no se traducen automáticamente; los datos del Rosario son locales.
Object.assign(I18N.es,{helpTitle:"Cómo rezar con Lumina",helpIntro:"Elegí los misterios del día, otro grupo o los veinte. Configurá el idioma, el modo individual o acompañado y las oraciones opcionales. Avanzá con Siguiente, retrocedé con Anterior y usá Continuar donde quedé al volver.",helpBible:"El idioma cambia las oraciones. La Biblia y los fragmentos de la Tradición disponibles se muestran en español. Las voces dependen del dispositivo.",helpOffline:"Si llegaste desde un enlace directo, abrí Lumina para comprobar que sus recursos estén preparados antes de quedarte sin conexión.",history:"Sesiones de Rosario registradas en este perfil",notSynced:"La intención, el progreso y el historial opcional quedan en este perfil de este dispositivo. No se sincronizan ni se incluyen en el respaldo general.",legacyCopy:"Recuperar datos locales anteriores",legacyWarning:"Antes, estos datos se guardaban en el dispositivo sin distinguir cuentas. Solo si son tuyos, copiá la oración pendiente y el historial al perfil activo. No se enviarán a la nube ni se borrará la copia local anterior.",legacyAccept:"Copiar a este perfil",cancel:"Cancelar",copied:"Datos anteriores copiados a este perfil.",storageError:"No se pudo guardar en este dispositivo."});
Object.assign(I18N.en,{helpTitle:"How to pray with Lumina",helpIntro:"Choose today's mysteries, another group or all twenty. Select the language, individual or accompanied prayer, and optional prayers. Use Next and Previous, or Resume prayer when you return.",helpBible:"The language changes the prayers. The available Bible readings and extracts from Tradition are in Spanish. Voices depend on your device.",helpOffline:"If you opened a direct link, open Lumina to check that its resources are ready before going offline.",history:"Rosary sessions recorded in this profile",notSynced:"Your intention, progress and optional history remain in this profile on this device. They are not synced or included in the general backup.",legacyCopy:"Recover previous local data",legacyWarning:"Previously, this data was stored on the device without distinguishing accounts. Only if it is yours, copy the unfinished prayer and history to the active profile. It will not be sent to the cloud or removed from local storage.",legacyAccept:"Copy to this profile",cancel:"Cancel",copied:"Previous data copied to this profile.",storageError:"The data could not be saved on this device."});
Object.assign(I18N.la,{helpTitle:"Quomodo cum Lumina orare",helpIntro:"Elige mysteria hodierna, alium ordinem vel omnia viginti. Elige linguam, modum orationis et preces ad libitum. Perge aut redi; orationem postea resume.",helpBible:"Lingua preces mutat. Lectiones biblicae et excerpta Traditionis Hispanice praebentur. Voces a machina pendent.",helpOffline:"Si per nexum directum venisti, Luminam aperi ut cognoscas num subsidia sine rete parata sint.",history:"Rosaria in hoc profilo descripta",notSynced:"Intentio, progressus et historia ad libitum in hoc profilo huius machinae servantur. Neque synchronizantur neque in exemplari generali servantur.",legacyCopy:"Data localia priora recuperare",legacyWarning:"Antehac data in machina sine distinctione rationum servabantur. Si tua sunt, orationem pendentem historiamque in hoc profilum copia. Neque ad nubem mittuntur neque priora delentur.",legacyAccept:"In hoc profilum copiare",cancel:"Revoca",copied:"Data priora in hoc profilo copiata sunt.",storageError:"Data in hac machina servari non potuerunt."});
Object.assign(I18N.es,{clearHistory:"Borrar historial",clearHistoryWarning:"¿Querés poner en cero las sesiones de Rosario registradas en este perfil? No se borra la oración pendiente, la intención ni las voces. No afecta a otros perfiles ni al progreso de lectura bíblica.",historyCleared:"Historial borrado. El contador vuelve a cero."});
Object.assign(I18N.en,{clearHistory:"Clear history",clearHistoryWarning:"Reset Rosary sessions recorded in this profile to zero? This does not delete your unfinished prayer, intention or voices, and does not affect other profiles or Bible reading progress.",historyCleared:"History cleared. The counter is back to zero."});
Object.assign(I18N.la,{clearHistory:"Historiam delere",clearHistoryWarning:"Visne numerum Rosariorum in hoc profilo descriptorum ad nihilum reducere? Oratio pendens, intentio et voces non delentur. Alia profila et progressus lectionis biblicae non mutantur.",historyCleared:"Historia deleta est; numerus ad nihilum rediit."});
const PRAYERS={
es:{
cross:"En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén.",
father:"Padre nuestro, que estás en el cielo, santificado sea tu Nombre; venga a nosotros tu Reino; hágase tu voluntad en la tierra como en el cielo. Danos hoy nuestro pan de cada día; perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden; no nos dejes caer en la tentación, y líbranos del mal. Amén.",
mary:"Dios te salve, María, llena eres de gracia; el Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.",
glory:"Gloria al Padre, y al Hijo, y al Espíritu Santo. Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén.",
credo:"Creo en Dios, Padre todopoderoso, Creador del cielo y de la tierra. Creo en Jesucristo, su único Hijo, Nuestro Señor, que fue concebido por obra y gracia del Espíritu Santo, nació de Santa María Virgen, padeció bajo el poder de Poncio Pilato, fue crucificado, muerto y sepultado, descendió a los infiernos; al tercer día resucitó de entre los muertos, subió a los cielos y está sentado a la derecha de Dios, Padre todopoderoso. Desde allí ha de venir a juzgar a vivos y muertos. Creo en el Espíritu Santo, la santa Iglesia católica, la comunión de los santos, el perdón de los pecados, la resurrección de la carne y la vida eterna. Amén.",
psalm:"Dios mío, ven en mi auxilio. Señor, date prisa en socorrerme. Gloria al Padre, y al Hijo, y al Espíritu Santo. Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén.",
fatima:"Oh Jesús mío, perdona nuestros pecados, líbranos del fuego del infierno, lleva al cielo a todas las almas, especialmente a las más necesitadas de tu divina misericordia. Amén.",
voc:"Manda, Padre, muchos y santos obreros a Tu mies; conserva y santifica a los que estamos. Amén.",
salve:"Dios te salve, Reina y Madre de misericordia, vida, dulzura y esperanza nuestra; Dios te salve. A ti clamamos los desterrados hijos de Eva; a ti suspiramos, gimiendo y llorando en este valle de lágrimas. Ea, pues, Señora, abogada nuestra, vuelve a nosotros esos tus ojos misericordiosos; y después de este destierro muéstranos a Jesús, fruto bendito de tu vientre. Oh clemente, oh piadosa, oh dulce Virgen María. Ruega por nosotros, santa Madre de Dios, para que seamos dignos de alcanzar las promesas de Nuestro Señor Jesucristo. Amén.",
angelus:[
"V. El Ángel del Señor anunció a María.\nR. Y concibió por obra y gracia del Espíritu Santo.",
"V. He aquí la esclava del Señor.\nR. Hágase en mí según tu palabra.",
"V. Y el Verbo se hizo carne.\nR. Y habitó entre nosotros."
],
angelusEnd:"V. Ruega por nosotros, santa Madre de Dios.\nR. Para que seamos dignos de alcanzar las promesas de Nuestro Señor Jesucristo.\n\nInfunde, Señor, tu gracia en nuestras almas, para que quienes hemos conocido, por el anuncio del Ángel, la encarnación de tu Hijo Jesucristo, lleguemos por su pasión y su cruz a la gloria de la resurrección. Por Jesucristo, nuestro Señor. Amén.",
regina:"Reina del cielo, alégrate, aleluya. Porque el Señor, a quien mereciste llevar, aleluya, ha resucitado según su palabra, aleluya. Ruega al Señor por nosotros, aleluya. Gózate y alégrate, Virgen María, aleluya, porque verdaderamente ha resucitado el Señor, aleluya.\n\nOh Dios, que por la resurrección de tu Hijo, nuestro Señor Jesucristo, has llenado el mundo de alegría, concédenos, por intercesión de su Madre, la Virgen María, llegar a los gozos eternos. Por Jesucristo, nuestro Señor. Amén."
},
en:{
cross:"In the name of the Father, and of the Son, and of the Holy Spirit. Amen.",
father:"Our Father, who art in heaven, hallowed be Thy name; Thy kingdom come; Thy will be done on earth as it is in heaven. Give us this day our daily bread, and forgive us our trespasses, as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen.",
mary:"Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.",
glory:"Glory be to the Father, and to the Son, and to the Holy Spirit. As it was in the beginning, is now, and ever shall be, world without end. Amen.",
credo:"I believe in God, the Father almighty, Creator of heaven and earth, and in Jesus Christ, His only Son, our Lord, who was conceived by the Holy Spirit, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died and was buried; He descended into hell; on the third day He rose again from the dead; He ascended into heaven, and is seated at the right hand of God the Father almighty; from there He will come to judge the living and the dead. I believe in the Holy Spirit, the holy catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting. Amen.",
psalm:"O God, come to my assistance. O Lord, make haste to help me. Glory be to the Father, and to the Son, and to the Holy Spirit. As it was in the beginning, is now, and ever shall be, world without end. Amen.",
fatima:"O my Jesus, forgive us our sins, save us from the fires of hell, lead all souls to heaven, especially those most in need of Thy mercy. Amen.",
voc:"Father, send many holy laborers into Your harvest; preserve and sanctify those of us already serving. Amen.",
salve:"Hail, holy Queen, Mother of mercy, our life, our sweetness and our hope. To thee do we cry, poor banished children of Eve; to thee do we send up our sighs, mourning and weeping in this valley of tears. Turn then, most gracious advocate, thine eyes of mercy toward us; and after this our exile, show unto us the blessed fruit of thy womb, Jesus. O clement, O loving, O sweet Virgin Mary. Pray for us, O holy Mother of God, that we may be made worthy of the promises of Christ. Amen.",
angelus:[
"V. The Angel of the Lord declared unto Mary.\nR. And she conceived of the Holy Spirit.",
"V. Behold the handmaid of the Lord.\nR. Be it done unto me according to thy word.",
"V. And the Word was made flesh.\nR. And dwelt among us."
],
angelusEnd:"V. Pray for us, O holy Mother of God.\nR. That we may be made worthy of the promises of Christ.\n\nPour forth, we beseech Thee, O Lord, Thy grace into our hearts, that we, to whom the Incarnation of Christ Thy Son was made known by the message of an angel, may by His Passion and Cross be brought to the glory of His Resurrection. Through the same Christ our Lord. Amen.",
regina:"Queen of Heaven, rejoice, alleluia. For He whom you were worthy to bear, alleluia, has risen as He said, alleluia. Pray for us to God, alleluia. Rejoice and be glad, O Virgin Mary, alleluia, for the Lord has truly risen, alleluia.\n\nO God, who gave joy to the world through the Resurrection of Your Son, our Lord Jesus Christ, grant that through the intercession of the Virgin Mary, His Mother, we may attain the joys of eternal life. Through Christ our Lord. Amen."
},
la:{
cross:"In nomine Patris, et Filii, et Spiritus Sancti. Amen.",
father:"Pater noster, qui es in caelis, sanctificetur nomen tuum. Adveniat regnum tuum. Fiat voluntas tua, sicut in caelo et in terra. Panem nostrum quotidianum da nobis hodie, et dimitte nobis debita nostra, sicut et nos dimittimus debitoribus nostris. Et ne nos inducas in tentationem, sed libera nos a malo. Amen.",
mary:"Ave Maria, gratia plena, Dominus tecum. Benedicta tu in mulieribus, et benedictus fructus ventris tui, Iesus. Sancta Maria, Mater Dei, ora pro nobis peccatoribus, nunc et in hora mortis nostrae. Amen.",
glory:"Gloria Patri, et Filio, et Spiritui Sancto. Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
credo:"Credo in Deum, Patrem omnipotentem, Creatorem caeli et terrae. Et in Iesum Christum, Filium eius unicum, Dominum nostrum, qui conceptus est de Spiritu Sancto, natus ex Maria Virgine, passus sub Pontio Pilato, crucifixus, mortuus et sepultus, descendit ad inferos, tertia die resurrexit a mortuis, ascendit ad caelos, sedet ad dexteram Dei Patris omnipotentis, inde venturus est iudicare vivos et mortuos. Credo in Spiritum Sanctum, sanctam Ecclesiam catholicam, sanctorum communionem, remissionem peccatorum, carnis resurrectionem, vitam aeternam. Amen.",
psalm:"Deus, in adiutorium meum intende. Domine, ad adiuvandum me festina. Gloria Patri, et Filio, et Spiritui Sancto. Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.",
fatima:"O Iesu mi, dimitte nobis debita nostra, libera nos ab igne inferni, perduc in caelum omnes animas, praesertim eas quae misericordiae tuae maxime indigent. Amen.",
voc:"Pater, mitte multos sanctosque operarios in messem tuam; conserva et sanctifica nos qui iam in ea laboramus. Amen.",
salve:"Salve, Regina, mater misericordiae, vita, dulcedo et spes nostra, salve. Ad te clamamus exsules filii Hevae. Ad te suspiramus gementes et flentes in hac lacrimarum valle. Eia ergo, advocata nostra, illos tuos misericordes oculos ad nos converte. Et Iesum, benedictum fructum ventris tui, nobis post hoc exsilium ostende. O clemens, O pia, O dulcis Virgo Maria. Ora pro nobis, sancta Dei Genetrix, ut digni efficiamur promissionibus Christi. Amen.",
angelus:[
"V. Angelus Domini nuntiavit Mariae.\nR. Et concepit de Spiritu Sancto.",
"V. Ecce ancilla Domini.\nR. Fiat mihi secundum verbum tuum.",
"V. Et Verbum caro factum est.\nR. Et habitavit in nobis."
],
angelusEnd:"V. Ora pro nobis, sancta Dei Genetrix.\nR. Ut digni efficiamur promissionibus Christi.\n\nGratiam tuam, quaesumus, Domine, mentibus nostris infunde, ut qui, angelo nuntiante, Christi Filii tui incarnationem cognovimus, per passionem eius et crucem ad resurrectionis gloriam perducamur. Per eundem Christum Dominum nostrum. Amen.",
regina:"Regina caeli, laetare, alleluia. Quia quem meruisti portare, alleluia, resurrexit sicut dixit, alleluia. Ora pro nobis Deum, alleluia. Gaude et laetare, Virgo Maria, alleluia, quia surrexit Dominus vere, alleluia.\n\nDeus, qui per resurrectionem Filii tui, Domini nostri Iesu Christi, mundum laetificare dignatus es: praesta, quaesumus, ut per eius Genetricem Virginem Mariam perpetuae capiamus gaudia vitae. Per eundem Christum Dominum nostrum. Amen."
}
};
/* Invocaciones de la Letanía de Loreto, incluidas las incorporaciones de 2020.
   Se mantienen locales para preservar la disponibilidad sin conexión. */
const LITANY={
es:["Señor, ten piedad de nosotros","Cristo, ten piedad de nosotros","Señor, ten piedad de nosotros","Cristo, óyenos","Cristo, escúchanos","Dios, Padre celestial","Dios, Hijo Redentor del mundo","Dios, Espíritu Santo","Santísima Trinidad, un solo Dios","Santa María","Santa Madre de Dios","Santa Virgen de las vírgenes","Madre de Cristo","Madre de la Iglesia","Madre de misericordia","Madre de la divina gracia","Madre de la esperanza","Madre purísima","Madre castísima","Madre siempre virgen","Madre inmaculada","Madre amable","Madre admirable","Madre del buen consejo","Madre del Creador","Madre del Salvador","Virgen prudentísima","Virgen digna de veneración","Virgen digna de alabanza","Virgen poderosa","Virgen clemente","Virgen fiel","Espejo de justicia","Trono de sabiduría","Causa de nuestra alegría","Vaso espiritual","Vaso digno de honor","Vaso insigne de devoción","Rosa mística","Torre de David","Torre de marfil","Casa de oro","Arca de la alianza","Puerta del cielo","Estrella de la mañana","Salud de los enfermos","Refugio de los pecadores","Consuelo de los migrantes","Consoladora de los afligidos","Auxilio de los cristianos","Reina de los Ángeles","Reina de los Patriarcas","Reina de los Profetas","Reina de los Apóstoles","Reina de los Mártires","Reina de los Confesores","Reina de las Vírgenes","Reina de todos los Santos","Reina concebida sin pecado original","Reina asunta al cielo","Reina del Santísimo Rosario","Reina de la familia","Reina de la paz"],
en:["Lord, have mercy","Christ, have mercy","Lord, have mercy","Christ, hear us","Christ, graciously hear us","God, the Father of heaven","God the Son, Redeemer of the world","God the Holy Spirit","Holy Trinity, one God","Holy Mary","Holy Mother of God","Holy Virgin of virgins","Mother of Christ","Mother of the Church","Mother of mercy","Mother of divine grace","Mother of hope","Mother most pure","Mother most chaste","Mother ever virgin","Mother immaculate","Mother most lovable","Mother most admirable","Mother of good counsel","Mother of our Creator","Mother of our Savior","Virgin most prudent","Virgin most venerable","Virgin most renowned","Virgin most powerful","Virgin most merciful","Virgin most faithful","Mirror of justice","Seat of wisdom","Cause of our joy","Spiritual vessel","Vessel of honor","Singular vessel of devotion","Mystical rose","Tower of David","Tower of ivory","House of gold","Ark of the covenant","Gate of heaven","Morning star","Health of the sick","Refuge of sinners","Solace of migrants","Comforter of the afflicted","Help of Christians","Queen of Angels","Queen of Patriarchs","Queen of Prophets","Queen of Apostles","Queen of Martyrs","Queen of Confessors","Queen of Virgins","Queen of all Saints","Queen conceived without original sin","Queen assumed into heaven","Queen of the most holy Rosary","Queen of families","Queen of peace"],
la:["Kyrie, eleison","Christe, eleison","Kyrie, eleison","Christe, audi nos","Christe, exaudi nos","Pater de caelis, Deus","Fili, Redemptor mundi, Deus","Spiritus Sancte, Deus","Sancta Trinitas, unus Deus","Sancta Maria","Sancta Dei Genetrix","Sancta Virgo virginum","Mater Christi","Mater Ecclesiae","Mater misericordiae","Mater divinae gratiae","Mater spei","Mater purissima","Mater castissima","Mater semper Virgo","Mater immaculata","Mater amabilis","Mater admirabilis","Mater boni consilii","Mater Creatoris","Mater Salvatoris","Virgo prudentissima","Virgo veneranda","Virgo praedicanda","Virgo potens","Virgo clemens","Virgo fidelis","Speculum iustitiae","Sedes sapientiae","Causa nostrae laetitiae","Vas spirituale","Vas honorabile","Vas insigne devotionis","Rosa mystica","Turris Davidica","Turris eburnea","Domus aurea","Foederis arca","Ianua caeli","Stella matutina","Salus infirmorum","Refugium peccatorum","Solacium migrantium","Consolatrix afflictorum","Auxilium Christianorum","Regina Angelorum","Regina Patriarcharum","Regina Prophetarum","Regina Apostolorum","Regina Martyrum","Regina Confessorum","Regina Virginum","Regina Sanctorum omnium","Regina sine labe originali concepta","Regina in caelum assumpta","Regina sacratissimi Rosarii","Regina familiae","Regina pacis"]
};
const LIT_END={
es:"Cordero de Dios, que quitas el pecado del mundo, perdónanos, Señor.\nCordero de Dios, que quitas el pecado del mundo, escúchanos, Señor.\nCordero de Dios, que quitas el pecado del mundo, ten piedad de nosotros.\nRuega por nosotros, santa Madre de Dios, para que seamos dignos de alcanzar las promesas de Nuestro Señor Jesucristo. Amén.",
en:"Lamb of God, who takes away the sins of the world, spare us, O Lord.\nLamb of God, who takes away the sins of the world, graciously hear us, O Lord.\nLamb of God, who takes away the sins of the world, have mercy on us.\nPray for us, O holy Mother of God, that we may be made worthy of the promises of Christ. Amen.",
la:"Agnus Dei, qui tollis peccata mundi, parce nobis, Domine.\nAgnus Dei, qui tollis peccata mundi, exaudi nos, Domine.\nAgnus Dei, qui tollis peccata mundi, miserere nobis.\nOra pro nobis, sancta Dei Genetrix, ut digni efficiamur promissionibus Christi. Amen."
};
// Preserve the complete traditional text; split at the beginning of the response, regardless of language.
const RESPONSE_START={
  es:{father:"Danos hoy",mary:"Santa María",glory:"Como era"},
  en:{father:"Give us this day",mary:"Holy Mary",glory:"As it was"},
  la:{father:"Panem nostrum",mary:"Sancta Maria",glory:"Sicut erat"}
};
function prayerParts(type,lang,text){
  const marker=RESPONSE_START[lang]?.[type];
  if(!marker)return null;
  const cut=text.indexOf(marker);
  return cut>0?[text.slice(0,cut).trimEnd(),text.slice(cut)]:null;
}
const U=(id)=>document.getElementById(id);
const STORAGE="lumina-rosario-v1",HISTORY="lumina-rosario-history-v1";
let state=null,scripture=null,tradition=null,voiceActive=false;
function activeProfile(){try{const v=localStorage.getItem("lumina_perfil_activo_v1");return typeof v==="string"&&v.startsWith("cuenta:")&&v.length>7&&v.length<=135?v:"legado"}catch{return "legado"}}
let prayerProfile=activeProfile();
const prayerKey=(base,profile=prayerProfile)=>profile==="legado"?base:base+":"+encodeURIComponent(profile.slice(7));
function rawValue(key){try{return localStorage.getItem(key)}catch{return null}}
function readLocal(base,profile=prayerProfile){try{return JSON.parse(rawValue(prayerKey(base,profile))||"null")}catch{return null}}
function historyFor(profile=prayerProfile){const data=readLocal(HISTORY,profile);return Array.isArray(data)?data:[]}
function savedPrayer(profile=prayerProfile){
 const data=readLocal(STORAGE,profile);
 return data&&GROUPS.concat("all").includes(data.group)&&["es","en","la"].includes(data.lang)&&["credo","psalm"].includes(data.open)&&["angelus","regina"].includes(data.finale)?data:null;
}
function canCopyLegacy(){return prayerProfile!=="legado"&&rawValue(prayerKey(STORAGE))===null&&rawValue(prayerKey(HISTORY))===null&&(!!savedPrayer("legado")||!!historyFor("legado").length)}
function updateHistoryCount(count=historyFor().length){
 U("historyCount").textContent=U("complete-count").textContent=String(count);
 for(const id of ["clear-history","clear-history-complete"])U(id).disabled=count===0;
}
function showLocalState(){updateHistoryCount();U("resume").hidden=!savedPrayer();U("legacy-copy").hidden=!canCopyLegacy();}
let copyProfile=null,historyProfile=null,historyOpener=null;
function changeProfile(){
 const next=activeProfile();
 if(next===prayerProfile)return false;
 clean();if(U("legacy-dialog").open)U("legacy-dialog").close();if(U("history-dialog").open)U("history-dialog").close();historyProfile=null;historyOpener=null;
 copyProfile=null;state=null;prayerProfile=next;clear(U("prayer-content"));U("intention").value="";U("save-history").checked=false;U("local-status").textContent=U("complete-local-status").textContent="";
 configure();return true;
}

const langIndex=()=>["es","en","la"].indexOf(state?.lang||U("lang").value);
const t=(k)=>I18N[state?.lang||U("lang").value][k];
const p=(k)=>PRAYERS[state?.lang||U("lang").value][k];
const pick=(tri)=>tri[langIndex()];
function store(){if(state){try{localStorage.setItem(prayerKey(STORAGE),JSON.stringify(state));}catch{U("local-status").textContent=t("storageError")}}}

const VOICE_LANGS=["es","en","la"], VOICE_DEFAULT={es:"es-AR",en:"en-US",la:"la"};
function voiceLanguage(v){return String(v?.lang||"").toLowerCase().split(/[-_]/)[0];}
function voiceKey(v){return JSON.stringify([v.voiceURI||"",v.name||"",v.lang||""]);}
function availableVoices(){try{return Array.from(window.speechSynthesis?.getVoices()||[]);}catch{return [];}}
function voicePreferenceKey(){return prayerKey("lumina-rosario-voices-v1",activeProfile());}
let voicePrefs={},voiceProfile="";
function loadVoicePrefs(){
  const key=voicePreferenceKey();
  if(key===voiceProfile)return;
  voiceProfile=key; voicePrefs={};
  try{const saved=JSON.parse(localStorage.getItem(key)||"{}"); for(const lang of VOICE_LANGS)if(typeof saved?.[lang]==="string")voicePrefs[lang]=saved[lang];}catch{}
}
function voiceChoices(lang,voices=availableVoices()){
  const exact=voices.filter(v=>voiceLanguage(v)===lang);
  const approx=lang==="la"?voices.filter(v=>voiceLanguage(v)==="it"):[];
  return {exact,approx};
}
function resolveVoice(lang,selection,voices=availableVoices()){
  const {exact,approx}=voiceChoices(lang,voices);
  if(selection){const found=[...exact,...approx].find(v=>voiceKey(v)===selection);if(found)return found;}
  return exact.find(v=>v.default)||exact.find(v=>v.lang.toLowerCase()===VOICE_DEFAULT[lang].toLowerCase())||exact[0]||null;
}
function displayVoiceSelect(select,hint,lang){
  const {exact,approx}=voiceChoices(lang);
  const selected=voicePrefs[lang]||"";
  const choices=[...exact,...approx];
  clear(select);
  const auto=el("option","",t("voiceAutomatic"));auto.value="";select.append(auto);
  for(const v of choices){
    const o=el("option","",v.name+" ("+v.lang+")"+(voiceLanguage(v)==="it"?" · "+t("voiceItalian"):""));
    o.value=voiceKey(v);select.append(o);
  }
  const missing=selected&&!choices.some(v=>voiceKey(v)===selected);
  if(missing){const o=el("option","",t("voiceSavedMissing"));o.value=selected;o.disabled=true;select.append(o);}
  select.value=selected;
  select.disabled=!choices.length;
  hint.textContent=(lang==="la"&&!exact.length?t("voiceLatinMissing"):!exact.length?t("voiceUnavailable"):"")+(missing?" "+t("voiceSavedMissing"):"");
}
function refreshVoiceSelectors(){
  loadVoicePrefs();
  for(const lang of VOICE_LANGS)displayVoiceSelect(U("voice-"+lang),U("voice-"+lang+"-hint"),lang);
  const lang=state?.lang||U("lang").value;
  displayVoiceSelect(U("voice-in-prayer"),U("voice-in-prayer-hint"),lang);
}
function saveVoice(lang,value){
  loadVoicePrefs();
  if(value&&! [...voiceChoices(lang).exact,...voiceChoices(lang).approx].some(v=>voiceKey(v)===value))return;
  if(value)voicePrefs[lang]=value;else delete voicePrefs[lang];
  try{localStorage.setItem(voiceProfile,JSON.stringify(voicePrefs));}catch{}
  clean();refreshVoiceSelectors();
}
let voiceGeneration=0;
function clean(){++voiceGeneration;voiceActive=false;window.speechSynthesis?.cancel();U("read-aloud").textContent=t("listen");U("voice-status").textContent="";}
const el=(tag,css,text)=>{const x=document.createElement(tag);if(css)x.className=css;if(text!==undefined)x.textContent=text;return x;};
function clear(x){x.replaceChildren();}
function optionText(){document.documentElement.lang=U("lang").value;document.querySelectorAll("[data-i18n]").forEach(x=>x.textContent=I18N[U("lang").value][x.dataset.i18n]);}
function defaultGroup(){const d=new Date().getDay();return {0:"glory",1:"joy",2:"sorrow",3:"glory",4:"light",5:"sorrow",6:"joy"}[d];}
function groupName(id){return {joy:["Gozosos","Joyful","Gaudiosa"],light:["Luminosos","Luminous","Luminosa"],sorrow:["Dolorosos","Sorrowful","Dolorosa"],glory:["Gloriosos","Glorious","Gloriosa"]}[id][langIndex()];}
function isEasterSeason(){
const y=new Date().getFullYear(),a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k+7)%7,m=Math.floor((a+11*h+22*l)/451),month=Math.floor((h+l-7*m+114)/31),day=((h+l-7*m+114)%31)+1;
const easter=new Date(y,month-1,day),pentecost=new Date(y,month-1,day+49),now=new Date();now.setHours(0,0,0,0);return now>=easter&&now<=pentecost;
}
function displayGroups(){const sel=U("group");const previous=sel.value||defaultGroup();clear(sel);for(const g of [...GROUPS,"all"]){const o=el("option","",g==="all"?t("all"):groupName(g)+(g===defaultGroup()?" · "+t("suggestion"):""));o.value=g;sel.append(o);}sel.value=previous;U("easter-hint").hidden=!isEasterSeason();U("easter-hint").textContent=isEasterSeason()?t("paschal"):"";}
function configure(){state=null;U("setup").hidden=false;U("reader").hidden=true;U("complete").hidden=true;optionText();displayGroups();showLocalState();clean();refreshVoiceSelectors();}
function buildSteps(){
const a=[{type:"cross"},{type:state.open}];
const indexes=state.group==="all"?MYSTERIES.map((_,i)=>i):MYSTERIES.map((m,i)=>m[0]===state.group?i:-1).filter(i=>i>=0);
for(const i of indexes){a.push({type:"mystery",index:i});a.push({type:"father",index:i});for(let n=1;n<=10;n++)a.push({type:"mary",index:i,n});a.push({type:"glory",index:i});if(state.fatima)a.push({type:"fatima",index:i});if(state.voc)a.push({type:"voc",index:i});}
a.push({type:"salve"});
if(state.litanies)a.push({type:"litany"});
a.push({type:"pope"},{type:"father",closing:true});
if(state.finale==="angelus"){for(let i=0;i<3;i++)a.push({type:"angelus",n:i},{type:"mary",closing:true,n:i+1});a.push({type:"angelusEnd"});}
else {a.push({type:"regina"});for(let i=1;i<=3;i++)a.push({type:"mary",closing:true,n:i});}
a.push({type:"glory",closing:true});if(state.fatima)a.push({type:"fatima",closing:true});if(state.voc)a.push({type:"voc",closing:true});a.push({type:"end"});
return a;
}
function start(resume=false){
if(changeProfile())return;if(resume){state=savedPrayer();if(!state)return configure();}
else{state={lang:U("lang").value,group:U("group").value,open:U("opening").value,mode:U("prayer-mode").value,finale:U("finale").value,readBible:U("bible").checked,trad:U("trad").checked,litanies:U("litanies").checked,fatima:U("fatima").checked,voc:U("voc").checked,intention:U("intention").value.slice(0,300),saveHistory:U("save-history").checked,position:0,started:new Date().toISOString()};store();}
if(state.mode!=="together")state.mode="solo"; // Old saved prayers stay individual without changing position.
if(!Number.isInteger(state.position)||state.position<0||state.position>=buildSteps().length)state.position=0;optionText();U("setup").hidden=true;U("reader").hidden=false;U("complete").hidden=true;U("lang").value=state.lang;optionText();U("lang-in-prayer").value=state.lang;refreshVoiceSelectors();render();
}
function finish(){
clean();const history=historyFor();let count=history.length;try{if(state.saveHistory){history.push({date:new Date().toISOString(),group:state.group,lang:state.lang,count:state.group==="all"?20:5});localStorage.setItem(prayerKey(HISTORY),JSON.stringify(history.slice(-100)));count=Math.min(history.length,100)}localStorage.removeItem(prayerKey(STORAGE));}catch{U("local-status").textContent=t("storageError");}
U("reader").hidden=true;U("complete").hidden=false;U("complete-title").textContent=t("completed");U("complete-text").textContent=t("doneText");updateHistoryCount(count);U("complete-local-status").textContent="";state=null;
}
async function readBible(m,placeholder){
if(!state.readBible)return;
const title=el("h3","",t("verse")+" · "+m[1]);placeholder.append(title);
const para=el("p","bible-content",t("verseEdition")+" · …");placeholder.append(para);
try{
if(!scripture){const response=await fetch("./Biblia_Catolica_Completa.json");if(!response.ok)throw Error("Bible unavailable");scripture=await response.json();}
if(!document.contains(para))return;
const match=m[1].match(/^(\w+)\s+(\d+),(\d+)(?:-(\d+))?/);
const books={Lc:"EVANGELIO SEGUN SAN LUCAS",Mt:"EVANGELIO SEGUN SAN MATEO",Mc:"EVANGELIO SEGUN SAN MARCOS",Jn:"EVANGELIO SEGUN SAN JUAN",Hch:"HECHOS DE LOS APOSTOLES",Ap:"APOCALIPSIS"};const normalizeBook=value=>String(value||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().trim();
if(!match)throw Error("ref");let [ref,book,chapter,first,last]=match;first=+first;last=+(last||first);let verses=scripture.filter(x=>normalizeBook(x.Libro)===books[book]&&+x.Capitulo===+chapter&&+x.Versiculo>=first&&+x.Versiculo<=last);if(!verses.length)throw Error("verse");para.textContent=verses.slice(0,5).map(v=>v.Versiculo+" "+v.Texto).join(" ");if(verses.length>5){para.textContent+=" …";const details=el("details","full-scripture");details.append(el("summary","",t("readFull")));details.append(el("p","bible-content",verses.map(v=>v.Versiculo+" "+v.Texto).join(" ")));placeholder.append(details);}
}catch{if(document.contains(para))para.textContent=t("bibleMissing");}
}
async function readTrad(m,placeholder){
  const heading=el("h3","",t("trad")+" · "+t("verseEdition"));placeholder.append(heading);
  const para=el("p","trad-content",state.lang==="es"?"Buscando un comentario de la Catena Aurea…":"Catena Aurea (texto original en español)…");placeholder.append(para);
  try{
    const ref=m[1].match(/^(\w+)\s+(\d+),(\d+)(?:-(\d+))?/);
    const names={Lc:"lucas",Mt:"mateo",Mc:"marcos",Jn:"juan"};
    if(!ref||!names[ref[1]])throw Error("Not in Catena");
    if(!tradition){const response=await fetch("./Catena_Aurea_Completa.json");if(!response.ok)throw Error("Unavailable");tradition=await response.json();}
    if(!document.contains(para))return;
    const chap=Number(ref[2]),start=Number(ref[3]),end=Number(ref[4]||ref[3]);
    const relevant=tradition.filter(x=>{
      const name=(x.Referencia_Biblica||"").toLowerCase();
      if(!name.includes("san "+names[ref[1]]))return false;
      const match=name.match(/,\s*(\d+):(\d+)(?:-(\d+))?/);
      if(!match||Number(match[1])!==chap)return false;
      const a=Number(match[2]),b=Number(match[3]||match[2]);
      return a<=end&&b>=start;
    });
    const item=relevant.find(x=>/san |orígenes|jerónimo|ambrosio|agustín|beda|cirilo|gregorio/i.test(x.Autor||"")&&x.Texto_Comentario?.length>90)||relevant.find(x=>x.Texto_Comentario?.length>90);
    if(!item)throw Error("No matching comment");
    const source=(item.Texto_Comentario||"").replace(/\s+/g," ").trim();
    const sentences=source.match(/^.{70,450}?[.!?](?=\s|$)/);
    const excerpt=sentences?sentences[0]:(source.length<420?source:source.slice(0,400).trim()+"…");
    para.textContent=excerpt;
    placeholder.append(el("p","source-warning",(item.Autor||"Tradición")+" · Catena Aurea · "+item.Referencia_Biblica+" (fragmento)"));
  }catch{
    if(document.contains(para))para.textContent=state.lang==="es"?"No hay comentario patrístico comprobado para este pasaje en la Catena Aurea. Podés seguir contemplando el misterio.":state.lang==="en"?"No matching patristic commentary in the available Catena Aurea for this passage.":"Commentarius Patrum huic loco in Catena Aurea non invenitur.";
  }
}
function render(){
if(!state)return;clean();const steps=buildSteps();if(state.position>=steps.length)return finish();
const s=steps[state.position],main=U("prayer-content");clear(main);document.documentElement.lang=state.lang;
U("counter").textContent=(state.position+1)+" / "+steps.length;U("fill").style.width=(100*(state.position+1)/steps.length).toFixed(2)+"%";U("prayer-progress").setAttribute("aria-valuemax",steps.length);U("prayer-progress").setAttribute("aria-valuenow",state.position+1);U("prayer-progress").setAttribute("aria-label",t("progress"));
U("previous").disabled=state.position===0;U("advance").textContent=state.position===steps.length-1?t("finish"):t("next");
const heading=el("p","prayer-kicker",t("title"));main.append(heading);
let title="",text="",intro="";
if(s.type==="mystery"){
const m=MYSTERIES[s.index];title=groupName(m[0])+" · "+t("mysteryNumber")+" "+(s.index%5+1);main.append(el("h2","mystery-title",title));main.append(el("h3","mystery-name",pick(m[2])));main.append(el("p","petition",t("pet")+" "+pick(m[3])+"."));
if(state.intention)main.append(el("p","personal-intention",t("intentionShow")+": "+state.intention));
if(state.readBible){const place=el("section","bible-box");main.append(place);readBible(m,place);}
if(state.trad){const ct=el("section","trad-box");main.append(ct);readTrad(m,ct);if(s.index===18)ct.append(el("p","source-warning",t("noteMarian")));if(s.index===19)ct.append(el("p","source-warning",t("noteCrown")));}
main.append(el("p","meditative",t("pause")));return;
}
if(s.type==="pope"){title=t("pope");text=t("faith");}
else if(s.type==="angelus"){title=t("prayerAngelus")+" · "+(s.n+1)+"/3";text=p("angelus")[s.n];}
else if(s.type==="angelusEnd"){title=t("prayerAngelus");text=p("angelusEnd");}
else if(s.type==="litany"){
title=t("prayerLit");const lit=el("div","litany-lines");LITANY[state.lang].forEach((x,i)=>{const response=i<5?"":i<9?(state.lang==="la"?"Miserere nobis.":state.lang==="es"?"Ten piedad de nosotros.":"Have mercy on us."):(state.lang==="la"?"Ora pro nobis.":state.lang==="es"?"Ruega por nosotros.":"Pray for us.");lit.append(el("p","",x+(response?" — "+response:"")));});lit.append(el("p","",LIT_END[state.lang]));main.append(el("h2","prayer-title",title));main.append(lit);return;
}
else if(s.type==="end"){title=t("prayerClose");text=p("cross");}
else if(s.type==="regina"){title=t("prayerRegina");text=p("regina");}
else{const mapping={cross:"prayerCross",credo:"prayerCreed",psalm:"prayerPsalm",father:"prayerFather",mary:"prayerMary",glory:"prayerGlory",fatima:"prayerFatima",voc:"prayerVoc",salve:"prayerSalve"};title=t(mapping[s.type]);text=p(s.type);if(s.n){intro=s.closing?t("pope")+" · "+s.n+"/3":t("mysteryNumber")+" "+((s.index%5)+1)+" · "+s.n+"/10";}}
if(intro)main.append(el("p","counter-label",intro));
main.append(el("h2","prayer-title",title));
if(s.type==="psalm")main.append(el("p","source-warning",t("psalmRef")));
const parts=state.mode==="together"?prayerParts(s.type,state.lang,text):null;
if(parts){
  const responses=el("div","prayer-responses");
  parts.forEach((part,i)=>{
    const block=el("section","prayer-part");
    block.append(el("h3","prayer-role",t(i===0?"leader":"response")),el("p","prayer-text",part));
    responses.append(block);
  });
  main.append(responses);
}else main.append(el("p","prayer-text",text));
if(s.type==="voc")main.append(el("p","source-warning",state.lang==="es"?"Oración vocacional de uso devocional, no fórmula obligatoria.":state.lang==="en"?"Devotional vocational prayer; English adaptation, not a prescribed formula.":"Precatio devotionis; versio Latina accommodata, non formula praescripta."));
}
function voice(){
if(!state||!window.speechSynthesis||typeof SpeechSynthesisUtterance==="undefined"){U("voice-status").textContent=t("noVoice");return;}
if(voiceActive){clean();return;}
refreshVoiceSelectors();
const selected=resolveVoice(state.lang,voicePrefs[state.lang]);
if(!selected){U("voice-status").textContent=state.lang==="la"?t("voiceLatinMissing"):t("voiceUnavailable");return;}
clean();const generation=voiceGeneration;
const utterance=new SpeechSynthesisUtterance(U("prayer-content").innerText);
utterance.voice=selected;utterance.lang=selected.lang;utterance.rate=.88;
const done=error=>{if(generation!==voiceGeneration)return;voiceActive=false;U("read-aloud").textContent=t("listen");if(error)U("voice-status").textContent=t("noVoice");};
utterance.onend=()=>done(false);utterance.onerror=()=>done(true);
voiceActive=true;U("read-aloud").textContent=t("silence");
try{window.speechSynthesis.speak(utterance);}catch{done(true);}
}
function navigate(delta){if(changeProfile()||!state)return;const steps=buildSteps();const next=state.position+delta;if(next>=steps.length){finish();return;}if(next<0)return;state.position=next;store();render();}
function changeLang(lang){if(changeProfile()||!I18N[lang])return;const previous=state?.lang;if(state){state.lang=lang;store();}U("lang").value=lang;optionText();displayGroups();refreshVoiceSelectors();if(state)render();}
U("lang").addEventListener("change",()=>changeLang(U("lang").value));
U("lang-in-prayer").addEventListener("change",()=>changeLang(U("lang-in-prayer").value));
U("begin").addEventListener("click",()=>start());
U("resume").addEventListener("click",()=>start(true));
U("previous").addEventListener("click",()=>navigate(-1));
U("advance").addEventListener("click",()=>navigate(1));
U("read-aloud").addEventListener("click",voice);
U("stop").addEventListener("click",()=>{clean();configure();});
U("again").addEventListener("click",configure);
U("group").value=defaultGroup();optionText();displayGroups();showLocalState();
for(const lang of VOICE_LANGS)U("voice-"+lang).addEventListener("change",e=>saveVoice(lang,e.target.value));
U("voice-in-prayer").addEventListener("change",e=>saveVoice(state?.lang||U("lang").value,e.target.value));
window.speechSynthesis?.addEventListener?.("voiceschanged",refreshVoiceSelectors);
const refreshProfile=()=>{if(!changeProfile())refreshVoiceSelectors()};
window.addEventListener("pageshow",refreshProfile);
window.addEventListener("focus",refreshProfile);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)refreshProfile()});
window.addEventListener("storage",e=>{if(!e.key||e.key==="lumina_perfil_activo_v1"){refreshProfile();return}if(e.key===voicePreferenceKey()){voiceProfile="";refreshVoiceSelectors()}if(!state&&(e.key===prayerKey(STORAGE)||e.key===prayerKey(HISTORY)||e.key===STORAGE||e.key===HISTORY))showLocalState()});
U("legacy-copy").addEventListener("click",()=>{if(changeProfile()||!canCopyLegacy())return;copyProfile=prayerProfile;U("legacy-dialog").showModal();U("legacy-cancel").focus()});
U("legacy-cancel").addEventListener("click",()=>U("legacy-dialog").close());
U("legacy-dialog").addEventListener("close",()=>{copyProfile=null;if(!U("legacy-copy").hidden)U("legacy-copy").focus()});
U("legacy-confirm").addEventListener("click",()=>{
 if(changeProfile()||copyProfile!==prayerProfile||!canCopyLegacy())return U("legacy-dialog").close();
 try{
  const saved=savedPrayer("legado"),history=historyFor("legado");
  if(saved)localStorage.setItem(prayerKey(STORAGE),JSON.stringify(saved));
  if(history.length)localStorage.setItem(prayerKey(HISTORY),JSON.stringify(history));
  U("local-status").textContent=t("copied");
 }catch{U("local-status").textContent=t("storageError")}
 U("legacy-dialog").close();showLocalState();
});
refreshVoiceSelectors();

// Borrado explícito y acotado al historial del perfil activo. Guardar []
// conserva la decisión de empezar desde cero, incluso si existen datos antiguos
// del modo local, sin tocar la oración pendiente ni otras claves.
for(const id of ["clear-history","clear-history-complete"])U(id).addEventListener("click",()=>{
 if(changeProfile()||!historyFor().length)return;
 historyProfile=prayerProfile;historyOpener=U(id);
 U("history-dialog").showModal();U("history-cancel").focus();
});
U("history-cancel").addEventListener("click",()=>U("history-dialog").close());
U("history-dialog").addEventListener("close",()=>{
 if(U("history-dialog").open)return;
 const trigger=historyOpener;historyProfile=null;historyOpener=null;
 if(trigger&&!trigger.disabled)trigger.focus();
 else if(trigger)U(trigger.id==="clear-history-complete"?"complete-count":"historyCount").focus();
});
U("history-confirm").addEventListener("click",()=>{
 if(changeProfile()||historyProfile!==prayerProfile)return U("history-dialog").close();
 let message;
 try{
  localStorage.setItem(prayerKey(HISTORY),"[]");
  if(rawValue(prayerKey(HISTORY))!=="[]")throw Error("No guardado");
  message=t("historyCleared");
 }catch{message=t("storageError")}
 showLocalState();U("local-status").textContent=U("complete-local-status").textContent=message;
 U("history-dialog").close();
});
