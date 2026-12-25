import type { Messages } from '../messages'

const gl: Messages = {
  meta: {
    title: 'OpenVitals - Panel de saúde para Android que funciona en local',
    description:
      'OpenVitals é unha app Android que funciona en local para ver, rexistrar, importar e entender os datos de Health Connect, sen contas, anuncios nin analíticas.',
    ogDescription:
      'Un panel de saúde para Android que funciona en local sobre Health Connect, sen contas, anuncios nin analíticas.',
    twitterDescription:
      'Ferramentas de saúde para Android que funcionan en local cos datos de Health Connect, sen contas, anuncios nin analíticas.'
  },
  hale: {
    eyebrow: 'Apps de saúde gratuítas e sen conexión para Android',
    title: 'Os teus datos de saúde, no teu teléfono e en ningún outro sitio.',
    text: 'Hale MTÜ é a asociación sen ánimo de lucro detrás de OpenVitals, OpenWatch e OpenBridge. As apps non teñen contas, anuncios, analíticas nin nube.',
    appsLabel: 'As apps',
    apps: {
      openvitals: { text: 'O panel. Le os teus rexistros de Health Connect e convérteos nunha vista diaria; importa, rexistra e anota, todo no teléfono.', link: 'Sobre OpenVitals' },
      openwatch: { text: 'Os dispositivos. Emparella reloxos Garmin, Wear OS e Huawei, unha báscula Xiaomi, tensiómetros Omron e dispositivos de saúde con Bluetooth estándar e copia o que rexistran en Health Connect.', link: 'Sobre OpenWatch' },
      openbridge: { text: 'A saída. Unha app opcional que pasa os datos que OpenVitals comparte a servizos en liña. Tamén descarga mapas sen conexión para OpenVitals. En fase inicial.', link: 'Sobre OpenBridge' }
    },
    metaTitle: 'Hale - Apps de saúde gratuítas e sen conexión para Android',
    metaDescription: 'Hale MTÜ é a asociación sen ánimo de lucro detrás de OpenVitals, OpenWatch e OpenBridge: apps de saúde libres e gratuítas para Android, sen contas, sen anuncios e sen nube.',
    principlesTitle: 'O que comparten as tres apps',
    principles: [
      { title: 'Sen conta, sen nube de Hale', text: 'Nada que rexistrar e ningún servidor de Hale. Os teus rexistros quedan en Health Connect de Android agás que decidas envialos a outro sitio.' },
      { title: 'Sen anuncios nin analíticas nas apps', text: 'Ningún SDK de seguimento en ningunha app, e ningún negocio montado sobre os teus datos.' },
      { title: 'Libres e de código aberto', text: 'Todas as apps son software libre baixo a AGPL-3.0-or-later, co seu código en GitHub.' },
      { title: 'Xestionadas por unha asociación sen ánimo de lucro', text: 'Hale MTÜ é unha asociación sen ánimo de lucro. Os seus ingresos destínanse só aos seus fins e nunca se reparten.' }
    ],
    aboutTitle: 'Sobre Hale',
    aboutText: 'Hale é a antiga palabra inglesa para san, como en «hale and hearty». A asociación publica as apps e coida do seu código e da súa comunidade. Escribe a hello@hale.ngo.'
  },
  openwatch: {
    metaTitle: 'OpenWatch - Reloxos e unha báscula para Health Connect',
    metaDescription: 'OpenWatch emparella reloxos Garmin, Wear OS e Huawei, unha báscula Xiaomi e tensiómetros Omron por Bluetooth e copia o que rexistran en Health Connect. Sen conta, sen servidor, sen permiso de internet.',
    eyebrow: 'Reloxos e unha báscula para Health Connect',
    lede: 'OpenWatch emparella o teu reloxo e a túa báscula por Bluetooth, copia o que rexistran en Health Connect e xestiónaos. Sen conta, sen servidor, sen permiso de internet.',
    devicesTitle: 'Os dispositivos compatibles',
    devices: [
      { title: 'Reloxos Garmin', text: 'Actividades, sono e benestar sincronizados co propio protocolo Bluetooth de Garmin, ademais de notificacións, control da música, tempo, calendario, alarmas e buscar o reloxo.' },
      { title: 'Reloxos Wear OS', text: 'A app de OpenWatch para o reloxo rexistra o pulso, os pasos e os pisos, adestramentos con GPS, un obxectivo, zonas de frecuencia cardíaca e unha medición da recuperación cardíaca, natación en piscina e, pola noite, a variabilidade da frecuencia cardíaca e, nun reloxo Samsung, SpO2 e temperatura da pel. Cos seus sensores de movemento calcula a dinámica dunha carreira, os largos e as brazadas dunha sesión de natación, e as series e repeticións dun adestramento de forza. Rexistra auga, peso ou presión arterial no propio reloxo, mide ao momento o pulso ou a VFC e sincronízao todo cun toque ou de forma programada, cunha estimación do sono cada noite.' },
      { title: 'Pulseiras Huawei e Honor', text: 'Co protocolo Bluetooth propio de Huawei, sen app nin conta de Huawei: pasos, frecuencia cardíaca, osíxeno no sangue, sono coas súas fases, VFC e adestramentos coa súa ruta sincronizados con Health Connect, ademais das notificacións e chamadas do teléfono, controis de música, o tempo, o calendario, alarmas, esferas, un disparador da cámara e o GPS do teléfono para os adestramentos. Probado cunha HUAWEI Band 11. Novo en OpenWatch 0.10.0.' },
      { title: 'Báscula Xiaomi S400', text: 'Cada pesaxe gárdase en Health Connect ao momento, coa app aberta ou pechada. A graxa corporal, a masa magra e a auga corporal estímanse no teléfono.' },
      { title: 'Tensiómetros Omron', text: 'O X2+ Connect e o M2+ Connect, lidos co protocolo propio de Omron. Cada lectura gárdase en Health Connect co seu pulso pouco despois de tomala, coa app aberta ou pechada. Novidade en OpenWatch 0.9.0.' },
      { title: 'Dispositivos Bluetooth estándar', text: 'Bandas de frecuencia cardíaca, básculas, tensiómetros e glucómetros compatibles cos perfís de saúde estándar de Bluetooth: as súas lecturas van a Health Connect. Desde OpenWatch 0.12.0 tamén os sensores de velocidade, cadencia e potencia dunha bicicleta e os sensores de pé para correr, para un adestramento que gravas en OpenVitals.' },
      { title: 'AirPods e Beats, a través de LibrePods', text: 'A frecuencia cardíaca que miden uns AirPods Pro 3 e que LibrePods escribe en Health Connect, lida de volta como frecuencia cardíaca en directo para un adestramento que graves en OpenVitals. OpenWatch non se conecta aos auriculares nin escribe nada. Novidade en OpenWatch 0.11.0.' }
    ],
    privacyTitle: 'Onde van os teus datos',
    privacy: [
      { title: 'Sen permiso de internet', text: 'A app do teléfono non pode acceder a internet. Todo viaxa por Bluetooth entre o dispositivo e o teléfono.' },
      { title: 'A Health Connect', text: 'O que rexistra un dispositivo acaba no almacén de saúde de Android, onde OpenVitals e calquera app que permitas poden lelo.' },
      { title: 'O resto queda no teléfono', text: 'As medidas que Health Connect non admite, como o estrés ou Body Battery, quedan na base de datos propia de OpenWatch.' }
    ],
    pairText: 'OpenWatch é de onde veñen os datos; OpenVitals é onde os miras.'
  },
  openbridge: {
    metaTitle: 'OpenBridge - Envía os datos de OpenVitals a servizos en liña',
    metaDescription: 'OpenBridge é unha app opcional para Android que le os datos que OpenVitals comparte, pode envialos a servizos en liña e descarga mapas sen conexión para OpenVitals. En fase inicial.',
    eyebrow: 'Opcional, en fase inicial',
    lede: 'OpenVitals nunca se conecta a internet. OpenBridge é a app á parte que si pode: le só o que deixas compartir a OpenVitals e pode envialo a servizos en liña. Tamén descarga mapas sen conexión para OpenVitals.',
    maps: {
      title: 'Mapas sen conexión para OpenVitals',
      text: 'OpenVitals debuxa as túas rutas sobre mapas sen conexión, pero non pode descargalos. OpenBridge descárgaos no teléfono e pásallos a OpenVitals.',
      cards: [
        { title: 'Escolle unha rexión', text: 'Escolle un continente e logo un país ou unha parte del, e mira canto ocupa o mapa e cando se fixo. Descárgao e envíao a OpenVitals, que o importa en segundo plano.' },
        { title: 'Con teselas de elevación', text: 'As teselas de elevación da rexión poden vir co mapa. OpenVitals úsaas para corrixir a altitude das túas rutas. As rexións moi grandes veñen sen elas.' },
        { title: 'Mapas grandes e actualizacións', text: 'Os países grandes tamén están divididos en rexións, e OpenBridge diche canto tarda un mapa grande. A descarga segue en segundo plano e, se se corta, continúa onde quedou. Cando hai un mapa máis novo, OpenBridge ofrécecho.' }
      ]
    },
    satellites: {
      title: 'Datos de satélites para reloxos Huawei',
      text: 'Un reloxo Huawei con GPS atopa a súa posición en segundos cando o teléfono lle dá as órbitas dos satélites. OpenWatch non ten acceso a internet, así que llas pide a OpenBridge. É experimental, está desactivado ata que o actives e precisa OpenBridge 0.3.0 e OpenWatch 0.12.0 ou posteriores.',
      cards: [
        { title: 'Órbitas actuais de datos públicos', text: 'Obtéñense do que emiten os satélites de GPS, GLONASS, Galileo e BeiDou, publicado por BKG, a axencia federal alemá de cartografía e xeodesia. Descárganse só cando o reloxo as pide, como moito cada 15 minutos.' },
        { title: 'Órbitas previstas de Huawei', text: 'Un segundo interruptor engade as órbitas dos próximos días, que o reloxo tamén pide e que só fai Huawei. Veñen dos servidores de Huawei, sen conta de Huawei.' },
        { title: 'Comprobados antes de envialos', text: 'Uns datos de satélites erróneos chegaron a danar reloxos, así que se comproba cada satélite. O que non está no seu sitio descártase e, ante a dúbida, o reloxo non recibe nada.' }
      ]
    },
    stepsTitle: 'Como obtén os datos',
    steps: [
      'Nos axustes de OpenVitals, activa compartir con outras apps. Vén desactivado.',
      'En OpenBridge, pide os grupos que queiras compartir. Android pregunta unha vez por cada un dos once grupos e podes cambiar a resposta despois nos seus axustes.',
      'Le un grupo ou todos: totais diarios da última semana, mostras do último día, sesións e rutas do último mes.'
    ],
    privacyTitle: 'Onde van os teus datos',
    privacy: [
      { title: 'Nada se envía só', text: 'Os datos de saúde só saen do teléfono cando conectas un servizo e tocas Enviar. Aínda non hai ningún servizo conectado.' },
      { title: 'Descargas sen datos de saúde', text: 'Os servidores ven que ficheiro descarga o teu teléfono, o seu enderezo IP e a versión da app. Non se lles envían datos de saúde nin rutas.' },
      { title: 'Sen conta, sen servidor de Hale', text: 'Os mapas veñen dunha réplica pública dos mapas de Mapsforge, e os datos de satélites, de BKG e, só se o activas, de Huawei.' }
    ],
    statusTitle: 'En que punto está',
    statusText: 'Aínda non hai ningún servizo en liña conectado. Ler os datos compartidos precisa OpenVitals 2.18.0 ou posterior, e os mapas, a 2.22.3 ou posterior. Os datos de satélites son experimentais e precisan OpenBridge 0.3.0 e OpenWatch 0.12.0 ou posteriores. Segue o traballo en GitHub.'
  },
  websitePrivacy: {
    metaDescription: 'Que recolle hale.ngo cando o visitas: estatísticas sen cookies, unha cookie de idioma e rexistros do aloxamento.',
    title: 'Privacidade do sitio web',
    intro: 'Este aviso refírese ao sitio web hale.ngo, non ás apps. As apps non conteñen analíticas.',
    appsIntro: 'Cada app ten a súa propia política de privacidade:',
    sections: [
      {
        title: 'Quen é o responsable',
        text: [
          'Mittetulundusühing Hale (Hale MTÜ), unha asociación sen ánimo de lucro rexistrada en Estonia, número de rexistro 80677610. Contacto: hello@hale.ngo.'
        ]
      },
      {
        title: 'Estatísticas do sitio web',
        text: [
          'Para medir as visitas usamos Plausible Analytics, que trata estes datos pola nosa conta. Rexistra a páxina que ves, o sitio ou a campaña desde onde chegas, o teu navegador, sistema operativo e tipo de dispositivo, a túa localización aproximada (país, rexión e cidade), a hora da visita, ata onde te desprazas e canto tempo quedas. Tamén rexistra os clics en ligazóns a outros sitios e as descargas de ficheiros.',
          'Plausible non usa cookies nin garda nada no teu dispositivo. Utiliza o teu enderezo IP e os datos do navegador (User-Agent) para determinar a localización e o tipo de dispositivo, e para crear un identificador que distingue as visitas. O identificador depende dun valor aleatorio que se elimina cada 24 horas. Plausible non garda o teu enderezo IP nin o User-Agent completo.',
          'Algúns enderezos, como hale.ngo/, rediríxente a outra páxina do sitio. Nese momento engádese brevemente á ligazón o enderezo da páxina da que vés, sen os seus parámetros de busca, para medir de onde chegan as visitas. A nova páxina elimínao da barra de enderezos.'
        ]
      },
      {
        title: 'Por que usamos estatísticas',
        text: [
          'Usámolas para entender como se atopa e se utiliza o sitio web, e para melloralo. A base xurídica é o noso interese lexítimo en facelo (artigo 6.1.f do RXPD).'
        ]
      },
      {
        title: 'Onde e canto tempo se gardan as estatísticas',
        text: [
          'Plausible garda os datos dos visitantes na UE. Conservamos as estatísticas mentres usemos Plausible, agás que as eliminemos antes.'
        ],
        link: { hrefKey: 'plausible', label: 'Política de datos de Plausible' }
      },
      {
        title: 'Cookie de idioma',
        text: [
          'Cando abres unha páxina, o sitio web garda o seu idioma na cookie NEXT_LOCALE durante un máximo dun ano, para que hale.ngo/ se abra nese idioma a próxima vez. Non se usa para estatísticas e podes eliminala desde o navegador.'
        ]
      },
      {
        title: 'Aloxamento e botón de doazón',
        text: [
          'O sitio web está aloxado en GitHub Pages. GitHub rexistra os enderezos IP dos visitantes por motivos de seguridade e pode tratalos fóra da UE. A base xurídica é o noso interese lexítimo en que o sitio web sexa seguro e funcione (artigo 6.1.f do RXPD).',
          'A imaxe do botón de doazón da páxina de OpenVitals cárgase desde liberapay.com, polo que Liberapay recibe o teu enderezo IP ao cargala.'
        ],
        link: { hrefKey: 'github', label: 'Declaración de privacidade de GitHub' }
      },
      {
        title: 'Os teus dereitos',
        text: [
          'Podes pedirnos acceder aos teus datos persoais, rectificalos, suprimilos ou limitar o seu tratamento. Tamén podes opoñerte ao seu tratamento. Escribe a hello@hale.ngo. É posible que non poidamos saber que estatísticas son túas, porque Plausible non crea ningún identificador permanente.',
          'Tamén podes reclamar ante a túa autoridade de protección de datos. En Estonia é a Inspección de Protección de Datos.'
        ],
        link: { hrefKey: 'authority', label: 'Inspección de Protección de Datos de Estonia' }
      }
    ],
    updated: 'Última actualización:'
  },
  banner: {
    text: 'As apps de saúde de Hale son gratuítas para todo o mundo.',
    link: 'Doa para apoiar as apps de saúde gratuítas.'
  },
  donate: {
    metaDescription: 'Por que Hale pide doazóns e que apoiaría a túa.',
    title: 'Por que pedimos doazóns',
    why: [
      'Se estivésemos contigo na mesma mesa, comezariamos por isto: as apps de Hale son gratuítas e queremos que o sigan sendo para todo o mundo. Non teñen anuncios e non gañamos cartos cos teus datos.',
      'Aínda así, manter a asociación custa cartos. Nas contas que publicamos ata agora, todos os ingresos proceden de doazóns. En setembro e outubro de 2026 gastamos máis do que recibimos.',
      'Nunca terás que doar para usar as apps. Pero se che axudan e podes achegar 5 €, axudarasnos a pagar a próxima factura. Grazas.'
    ],
    button: 'Doar con Liberapay',
    supportTitle: 'Que apoiaría a túa doazón',
    supportText: 'Todas as doazóns van a un fondo común, sexa cal sexa o seu importe. Axudan a pagar o que necesitamos para manter Hale, como o correo, o almacenamento de ficheiros e as tarifas das tendas de apps.',
    plansIntro: 'A medida que aumenten as doazóns, tamén queremos:',
    plans: [
      'montar a nosa propia infraestrutura de CI, o sistema automático que compila e proba as nosas apps',
      'mercar dispositivos iOS para desenvolvemento e probas, e así publicar a app no ecosistema de Apple',
      'recompensar as persoas que colaboran no proxecto',
      'pagar o rexistro dunha marca'
    ],
    accountsText: 'En Liberapay podes elixir o importe. Cada mes publicamos nas nosas contas públicas o que recibimos e gastamos.',
    reports: 'Ver os informes mensuais e os datos'
  },
  nav: {
    primary: 'Navegación principal',
    docs: 'Documentación',
    blog: 'Blog',
    donate: 'Para doantes',
    menu: 'Menú',
    closeMenu: 'Pechar menú',
    install: 'Instalar',
    home: 'Inicio de Hale',
    language: 'Idioma'
  },
  hero: {
    eyebrow: 'Ferramentas de saúde en local para Android',
    lede:
      'Un panel privado de Health Connect para ver, rexistrar, importar e entender os teus datos de saúde sen contas, anuncios, analíticas nin nube de OpenVitals.',
    install: 'Instalar en Android',
    docs: 'Ler a documentación',
    actionsLabel: 'Accións de OpenVitals'
  },
  proof: {
    label: 'Garantías de privacidade de OpenVitals',
    points: [
      'Sen conta na nube de OpenVitals',
      'A app non ten permiso de internet',
      'Sen anuncios nin SDK de analíticas',
      'Health Connect segue sendo a fonte de referencia'
    ]
  },
  intro: {
    eyebrow: 'Feita para persoas, non para perfís',
    title: 'Os datos de saúde deberían ser útiles sen acabar na base de datos doutra persoa.',
    text:
      'OpenVitals le os rexistros compatibles de Health Connect, convérteos en vistas diarias claras e pantallas de detalle, e mantén o control no dispositivo. Ti decides que permisos concedes e cando se escribe algo.'
  },
  privacy: {
    eyebrow: 'A nosa postura sobre a privacidade',
    title: 'Sen conta. Sen fío de novas. Sen negocio de datos ás agachadas.',
    text:
      'A app de Android está pensada arredor de accións locais e explícitas. Le Health Connect, garda as súas preferencias no dispositivo e só escribe rexistros de saúde despois de que gardes, importes, graves, edites ou borres algo.',
    link: 'Revisar os detalles de privacidade',
    detailsLabel: 'Detalles de privacidade',
    items: [
      {
        title: 'Local por defecto',
        text: 'O panel da app non precisa ningún servidor de OpenVitals.'
      },
      {
        title: 'Acceso que ti concedes',
        text: 'Os permisos de Health Connect seguen á vista e concédense a propósito.'
      },
      {
        title: 'Código aberto',
        text: 'A app de Android e a documentación están dispoñibles en GitHub.'
      }
    ]
  },
  devices: {
    eyebrow: 'Wearables',
    title: 'Funciona co teu reloxo.',
    text:
      'Emparella reloxos Garmin, Wear OS e Huawei e a báscula Xiaomi en OpenWatch, do mesmo proxecto, ou conecta calquera outro wearable con Gadgetbridge ou coa app oficial do fabricante. Todo chega a Health Connect, e OpenVitals xúntao nun só panel privado.',
    link: 'Como funciona a sincronización con Health Connect',
    listLabel: 'Compatibilidade con reloxos e sensores',
    points: [
      {
        title: 'Calquera wearable que escriba en Health Connect',
        text: 'Tanto se usa OpenWatch como Gadgetbridge ou a app oficial do fabricante, se a app que o acompaña sincroniza con Health Connect, OpenVitals ve os datos. Con OpenWatch no teléfono, as dúas apps comparten un perfil corporal e o panel mostra o teu reloxo coa súa batería e un botón para sincronizar.'
      },
      {
        title: 'Sono, frecuencia cardíaca, pasos e adestramentos',
        text: 'Todas as métricas do teu wearable chegan a Health Connect: fases do sono, frecuencia cardíaca, VFC, pasos e adestramentos aparecen nun panel claro.'
      },
      {
        title: 'Sensores en directo a través de OpenWatch',
        text: 'As bandas de frecuencia cardíaca, os sensores de velocidade, cadencia e potencia dunha bicicleta e os sensores de pé para correr emparéllanse en OpenWatch e dan datos en directo a OpenVitals mentres gravas un adestramento, igual que a frecuencia cardíaca do teu reloxo.'
      }
    ]
  },
  features: {
    eyebrow: 'Que fai',
    title: 'Ver, importar, gravar, rexistrar e entender. Todo no teléfono.',
    cards: [
      {
        title: 'Todas as métricas nun só lugar',
        text: 'Actividade, sono, corazón, corpo, hidratación, nutrición, ciclo e medicamentos nun panel diario. As tendencias, as estatísticas e as pantallas de detalle están a un toque cando queres saber que cambiou. Cada tarxeta pode ir de pequena a grande, e os pasos, as bebidas e o sono debuxan un gráfico cando teñen espazo.',
        accent: '#0f766e'
      },
      {
        title: 'Importa o que xa tes',
        text: 'Trae exportacións de Apple Health e ficheiros FIT, GPX, KML/KMZ, TCX e CSV, dun en un ou por cartafoles enteiros. Un CSV pode traer as pesaxes dunha báscula, as noites dunha app de sono, un rexistro de presión arterial, unha folla de comidas, unha lista de alimentos ou os adestramentos que exportaches. O historial que fixeches noutro sitio vén contigo.',
        accent: '#2f6f9f'
      },
      {
        title: 'Grava actividades e adestramentos',
        text: 'Rutas GPS sobre mapas sen conexión que xiran e te seguen, guía xiro a xiro de CoMaps en directo coa ruta planificada no mapa, sensores BLE de frecuencia cardíaca, cadencia e potencia, avisos de voz, voltas e reconto de repeticións. Unha camiñada, carreira ou saída en bicicleta con GPS pode pararse e continuar soa. Unha gravación pode ter un obxectivo: un tempo, unha distancia, un ritmo, intervalos, unha zona de frecuencia cardíaca ou enerxía. Plans de adestramento que creas unha vez e segues como sesións guiadas, con series, peso e descanso por exercicio, repeticións contadas polo teléfono e descansos con conta atrás. As rutas importadas e gravadas corrixen a súa altitude coas teselas de elevación gardadas no teléfono. Calquera adestramento pódese exportar sen a súa ruta como TCX, FIT ou CSV. Só se escribe en Health Connect cando gardas.',
        accent: '#d95c3f'
      },
      {
        title: 'Funciona co teu reloxo',
        text: 'Os reloxos Garmin, Wear OS e Huawei e a báscula Xiaomi sincronízanse a través de OpenWatch, do mesmo proxecto; calquera outro wearable, con Gadgetbridge ou coa app do fabricante. Todo chega a Health Connect e a un único panel. Con OpenWatch no teléfono, as dúas apps comparten un perfil corporal e o obxectivo diario de auga, o panel mostra a batería do teu reloxo cun botón para sincronizar, unha gravación pode usar a frecuencia cardíaca do reloxo e unha carreira gravada nun reloxo Wear OS mostra a súa dinámica de carreira.',
        accent: '#a07b00'
      },
      {
        title: 'Rexistra os números que só ti coñeces',
        text: 'Toda a pesaxe dunha báscula de composición corporal, do peso e a graxa á auga corporal, altura, presión arterial co seu contexto de medición, as mañás comparadas coas noites e categorías segundo a guía que escollas (ACC/AHA, ESH, ESC ou ISH), VFC, glicosa en sangue, VO2 máx, comidas, bebidas, alimentos que defines unha vez cos seus nutrientes e rexistras por porción, totais diarios de calquera nutriente escritos directamente, unha noite de sono ou unha sesta, e minutos de atención plena. Entrada manual rápida, con recordatorios e widgets na pantalla de inicio.',
        accent: '#1f9d55'
      },
      {
        title: 'Un informe que o teu médico pode ter na man',
        text: 'Escolle métricas e un intervalo de tempo, e a app crea un PDF no teu teléfono: gráficos, estatísticas e seccións clínicas de presión arterial, glicosa en sangue, adestramentos, sono, seguimento do ciclo e medicamentos. Cada nutriente que rexistras, da fibra ao selenio, pode ter o seu propio gráfico. Compárteo ou gárdao; non se sobe nada.',
        accent: '#4f5d9e'
      },
      {
        title: 'Un seguimento do ciclo que segue sendo teu',
        text: 'Un rexistro do día para sangrado, dor, ánimo, enerxía, síntomas, notas e tests, cousa a cousa. O intervalo previsto para o seguinte período sae do teu propio historial, unha pauta de pílula anticonceptiva lémbrache os días de toma, e Health Connect garda os seus rexistros mentres o diario queda no teu teléfono, protexido polo seu propio permiso.',
        accent: '#b03a5b'
      },
      {
        title: 'Medicamentos segundo a túa pauta',
        text: 'Pautas para todos os días, certos días da semana, cada varios días ou cando sexa necesario. Co recordatorio de cada toma márcala como tomada, omítela ou pides que te avise outra vez en 10 minutos, e o rexistro de tomas mostra recontos e un gráfico. Pode contar o que che queda na casa, e o recordatorio avisa cando toca mercar máis. Unha vitamina ou un suplemento pode indicar o que contén un comprimido, e cada toma que marques como tomada súmao á túa nutrición. Os nomes de medicamentos saen de rexistros públicos mentres escribes e, desde Android 14, o medicamento tamén queda no teu historial médico.',
        accent: '#a3459a'
      },
      {
        title: 'Indicadores calculados no teu teléfono',
        text: 'A puntuación do sono, a Enerxía corporal e a Preparación diaria calcúlanse no dispositivo comparando coas túas propias liñas base. A Enerxía corporal mira que tal durmiches (eficiencia, tempo esperto, sono profundo e REM), non só canto. Ningunha nube le os teus datos para dicirche como durmiches.',
        accent: '#6b5dd3'
      },
      {
        title: 'Unha copia local de Health Connect',
        text: 'OpenVitals garda unha copia dos rexistros de Health Connect que pode ler, e as súas pantallas len esa copia en vez de agardar por Health Connect, así que se abren axiña e o límite de peticións xa non as deixa baleiras. O que gardas ou importas entra na copia ao momento e chega a Health Connect tan rápido como o acepta, así que unha exportación grande de Apple Health chega ata o final. A copia queda no teu teléfono, e en Axustes, Copia de seguridade gardas todo nun único ficheiro cifrado con contrasinal que conservas ti.',
        accent: '#52606d'
      }
    ]
  },
  screens: {
    label: 'Capturas de pantalla de OpenVitals',
    eyebrow: 'A app por dentro',
    title: 'Pensada para ver o día dunha ollada e afondar cando importa.',
    items: [
      {
        src: '/images/screens/gl/heart-rate-day.png',
        alt: 'OpenVitals: Frecuencia cardíaca',
        label: 'Frecuencia cardíaca'
      },
      {
        src: '/images/screens/gl/log-metrics.png',
        alt: 'OpenVitals: Engadir entrada',
        label: 'Engadir entrada'
      },
      {
        src: '/images/screens/gl/imports.png',
        alt: 'OpenVitals: Importar e exportar',
        label: 'Importar e exportar'
      },
      {
        src: '/images/screens/gl/health-report.png',
        alt: 'OpenVitals: Informe de saúde',
        label: 'Informe de saúde'
      }
    ]
  },
  reviews: {
    label: 'Opinións de Google Play',
    eyebrow: 'Desde Google Play',
    title: 'O que di a xente despois de usala no día a día.',
    text: 'Citas literais de opinións públicas na ficha de Google Play, na súa lingua orixinal.',
    link: 'Ler todas as opinións en Google Play',
    trackLabel: 'Carrusel de opinións, despraza cara aos lados para ver máis',
    ratingLabel: '{rating} de 5 estrelas',
    translatedNote: 'Traducido por Google',
    // Verbatim from the Google Play listing, newest first.
    items: [
      {
        author: 'Peter',
        rating: 5,
        date: '2026-08-31',
        text: 'fantastic app, no account no cloud and much better features than google health. And the vest part: it is open source.'
      },
      {
        author: 'James Wiles',
        rating: 5,
        date: '2026-08-27',
        text: "It's like the Fitbit app from back when the Fitbit app was good. Fantastic work!"
      },
      {
        author: 'Vlastní Cestou',
        rating: 5,
        date: '2026-08-25',
        text: "Refreshing to find a health app that actually respects privacy - no account, no ads, no tracking, and it reads Health Connect data more reliably than Google's own Fit app. Daily Readiness and Body Energy insights are genuinely useful, and the dev is quick to respond to feedback. Open source too - impressive work for a solo project!"
      },
      {
        author: 'Przemyslaw Kusiak',
        rating: 5,
        date: '2026-08-23',
        text: 'Great app! I use it to import FIT and TCX workouts to Google Health'
      },
      {
        author: 'José Papaianni',
        rating: 5,
        date: '2026-08-10',
        text: 'Finally! A transparent health tracking app'
      },
      {
        author: 'Ezequiel Aciar',
        rating: 5,
        date: '2026-08-10',
        text: 'everything I was looking for!'
      },
      {
        author: 'aniket kadam',
        rating: 5,
        date: '2026-07-06',
        text: "great app! The developer deserves big praise. He's great with feedback and resolution. Thank you!"
      },
      {
        author: 'Joshua King',
        rating: 5,
        date: '2026-07-04',
        text: 'Exactly what I wanted from the Google Health app but better! Great work man! 👏'
      },
      {
        author: 'Karan Dhillon',
        rating: 5,
        date: '2026-06-13',
        text: "as an android engineer, i am really disappointed how google's own google health app cannot correct query their own health connect repo. Yet this app does that job flawlessly!"
      },
      {
        author: 'Rob Pitt',
        rating: 5,
        date: '2026-06-05',
        text: "Cool little tool that displays health data with no forced data collection, in fact according to Gemini, it currently doesn't even have system level permission to access the Internet."
      }
    ]
  },
  install: {
    eyebrow: 'Consegue OpenVitals',
    title: 'Instala OpenVitals en Android.',
    text: 'Escolle a canle de Android que mellor encaixe coa túa forma de actualizar as apps. OpenVitals tamén está dispoñible en versións asinadas para quen prefira descargalas directamente do proxecto.',
    moreLabel: 'Máis recursos de instalación',
    guide: 'Guía de instalación',
    haleFdroid: 'Repositorio F-Droid de Hale',
    cards: [
      {
        title: 'Google Play',
        text: 'Usa a vía habitual de instalación e actualización de Android.',
        hrefKey: 'playStore',
        badge: '/images/google-play-badge.png',
        alt: 'Dispoñible en Google Play'
      },
      {
        title: 'F-Droid',
        text: 'Instálaa desde a tenda de apps libres e de código aberto para Android.',
        hrefKey: 'fdroid',
        badge: '/images/fdroid-badge.svg',
        alt: 'Dispoñible en F-Droid'
      },
      {
        title: 'Versións en GitHub',
        text: 'Descarga os APK asinados directamente do proxecto.',
        hrefKey: 'releases',
        badge: '/images/github-releases-badge.svg',
        alt: 'Dispoñible en GitHub'
      }
    ]
  },
  support: {
    eyebrow: 'Apoia o proxecto',
    title: 'Axuda a que OpenVitals medre.',
    text: 'Deixa unha opinión positiva en Google Play, traduce a app de Android para chegar a máis xente ou financia o desenvolvemento, as probas, a documentación, as versións e o mantemento continuos deste proxecto libre e de código aberto.',
    actionsLabel: 'Apoiar OpenVitals',
    review: 'Valorar en Google Play',
    translate: 'Traducir OpenVitals',
    liberapayAlt: 'Apoiar OpenVitals en Liberapay',
    more: 'Máis formas de apoiar'
  },
  footer: {
    publisher: 'Publicado por Hale MTÜ, unha asociación sen ánimo de lucro.',
    nav: 'Navegación do pé de páxina',
    documentation: 'Documentación',
    privacy: 'Privacidade',
    source: 'Código fonte',
    translate: 'Traducir',
    support: 'Apoiar'
  }
}

export default gl
