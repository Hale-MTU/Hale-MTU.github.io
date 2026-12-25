import type { Messages } from '../messages'

const es: Messages = {
  meta: {
    title: 'OpenVitals - Panel de salud local-first para Android',
    description:
      'OpenVitals es una app Android local-first para ver, registrar, importar y entender datos de Health Connect sin cuentas, anuncios ni analítica.',
    ogDescription:
      'Un panel de salud local-first para Android impulsado por Health Connect, sin cuentas, anuncios ni analítica.',
    twitterDescription:
      'Herramientas de salud local-first para Android con datos de Health Connect, sin cuentas, anuncios ni analítica.'
  },
  hale: {
    eyebrow: 'Apps de salud gratuitas y sin conexión para Android',
    title: 'Tus datos de salud, en tu teléfono y en ningún otro sitio.',
    text: 'Hale MTÜ es la asociación sin ánimo de lucro detrás de OpenVitals, OpenWatch y OpenBridge. Las apps no tienen cuentas, anuncios, analíticas ni nube.',
    appsLabel: 'Las apps',
    apps: {
      openvitals: { text: 'El panel. Lee tus registros de Health Connect y los convierte en una vista diaria; importa, registra y anota, todo en el teléfono.', link: 'Sobre OpenVitals' },
      openwatch: { text: 'Los dispositivos. Empareja relojes Garmin, Wear OS y Huawei, una báscula Xiaomi, tensiómetros Omron y dispositivos de salud con Bluetooth estándar y copia lo que registran en Health Connect.', link: 'Sobre OpenWatch' },
      openbridge: { text: 'La salida. Una app opcional que pasa los datos que OpenVitals comparte a servicios en línea. También descarga mapas offline para OpenVitals. En fase inicial.', link: 'Sobre OpenBridge' }
    },
    metaTitle: 'Hale - Apps de salud gratuitas y sin conexión para Android',
    metaDescription: 'Hale MTÜ es la asociación sin ánimo de lucro detrás de OpenVitals, OpenWatch y OpenBridge: apps de salud libres y gratuitas para Android, sin cuentas, sin anuncios y sin nube.',
    principlesTitle: 'Lo que comparten las tres apps',
    principles: [
      { title: 'Sin cuenta, sin nube de Hale', text: 'Nada que registrar y ningún servidor de Hale. Tus registros se quedan en Health Connect de Android salvo que decidas enviarlos a otro sitio.' },
      { title: 'Sin anuncios ni analíticas en las apps', text: 'Ningún SDK de seguimiento en ninguna app, y ningún negocio montado sobre tus datos.' },
      { title: 'Libres y de código abierto', text: 'Todas las apps son software libre bajo la AGPL-3.0-or-later, con su código en GitHub.' },
      { title: 'Gestionadas por una asociación sin ánimo de lucro', text: 'Hale MTÜ es una asociación sin ánimo de lucro. Sus ingresos se destinan solo a sus fines y nunca se reparten.' }
    ],
    aboutTitle: 'Sobre Hale',
    aboutText: 'Hale es la antigua palabra inglesa para sano, como en «hale and hearty». La asociación publica las apps y cuida de su código y su comunidad. Escribe a hello@hale.ngo.'
  },
  openwatch: {
    metaTitle: 'OpenWatch - Relojes y una báscula para Health Connect',
    metaDescription: 'OpenWatch empareja relojes Garmin, Wear OS y Huawei, una báscula Xiaomi y tensiómetros Omron por Bluetooth y copia lo que registran en Health Connect. Sin cuenta, sin servidor, sin permiso de internet.',
    eyebrow: 'Relojes y una báscula para Health Connect',
    lede: 'OpenWatch empareja tu reloj y tu báscula por Bluetooth, copia lo que registran en Health Connect y los gestiona. Sin cuenta, sin servidor, sin permiso de internet.',
    devicesTitle: 'Los dispositivos compatibles',
    devices: [
      { title: 'Relojes Garmin', text: 'Actividades, sueño y bienestar sincronizados con el propio protocolo Bluetooth de Garmin, además de notificaciones, control de música, tiempo, calendario, alarmas y buscar el reloj.' },
      { title: 'Relojes Wear OS', text: 'La app de OpenWatch para el reloj registra el pulso, los pasos y los pisos, entrenamientos con GPS, un objetivo, zonas de frecuencia cardiaca y una medición de la recuperación cardiaca, natación en piscina y, por la noche, la variabilidad de la frecuencia cardiaca y, en un reloj Samsung, SpO2 y temperatura de la piel. Con sus sensores de movimiento calcula la dinámica de una carrera, los largos y las brazadas de una sesión de natación, y las series y repeticiones de un entrenamiento de fuerza. Registra agua, peso o presión arterial desde la muñeca, mide al momento el pulso o la VFC y sincronízalo todo con un toque o de forma programada, con una estimación del sueño cada noche.' },
      { title: 'Pulseras Huawei y Honor', text: 'Con el protocolo Bluetooth propio de Huawei, sin app ni cuenta de Huawei: pasos, frecuencia cardiaca, oxígeno en sangre, sueño con sus fases, VFC y entrenamientos con su ruta sincronizados con Health Connect, además de las notificaciones y llamadas del teléfono, controles de música, el tiempo, el calendario, alarmas, esferas, un disparador de cámara y el GPS del teléfono para los entrenamientos. Probado con una HUAWEI Band 11. Nuevo en OpenWatch 0.10.0.' },
      { title: 'Báscula Xiaomi S400', text: 'Cada pesaje se guarda en Health Connect al momento, con la app abierta o cerrada. La grasa corporal, la masa magra y el agua corporal se estiman en el teléfono.' },
      { title: 'Tensiómetros Omron', text: 'El X2+ Connect y el M2+ Connect, leídos con el protocolo propio de Omron. Cada lectura se guarda en Health Connect con su pulso poco después de tomarla, con la app abierta o cerrada. Novedad en OpenWatch 0.9.0.' },
      { title: 'Dispositivos Bluetooth estándar', text: 'Bandas de frecuencia cardiaca, básculas, tensiómetros y glucómetros compatibles con los perfiles de salud estándar de Bluetooth: sus lecturas van a Health Connect. Desde OpenWatch 0.12.0 también los sensores de velocidad, cadencia y potencia de una bici y los sensores de pie para correr, para un entrenamiento que grabas en OpenVitals.' },
      { title: 'AirPods y Beats, a través de LibrePods', text: 'La frecuencia cardiaca que miden unos AirPods Pro 3 y que LibrePods escribe en Health Connect, leída de vuelta como frecuencia cardiaca en directo para un entrenamiento que grabes en OpenVitals. OpenWatch no se conecta a los auriculares ni escribe nada. Novedad en OpenWatch 0.11.0.' }
    ],
    privacyTitle: 'Adónde van tus datos',
    privacy: [
      { title: 'Sin permiso de internet', text: 'La app del teléfono no puede acceder a internet. Todo viaja por Bluetooth entre el dispositivo y el teléfono.' },
      { title: 'A Health Connect', text: 'Lo que registra un dispositivo acaba en el almacén de salud de Android, donde OpenVitals y cualquier app que permitas pueden leerlo.' },
      { title: 'Lo demás se queda en el teléfono', text: 'Las medidas que Health Connect no admite, como el estrés o Body Battery, se quedan en la base de datos propia de OpenWatch.' }
    ],
    pairText: 'OpenWatch es de donde vienen los datos; OpenVitals es donde los miras.'
  },
  openbridge: {
    metaTitle: 'OpenBridge - Envía los datos de OpenVitals a servicios en línea',
    metaDescription: 'OpenBridge es una app opcional para Android que lee los datos que OpenVitals comparte, puede enviarlos a servicios en línea y descarga mapas offline para OpenVitals. En fase inicial.',
    eyebrow: 'Opcional, en fase inicial',
    lede: 'OpenVitals nunca se conecta a internet. OpenBridge es la app aparte que sí puede: lee solo lo que dejas compartir a OpenVitals y puede enviarlo a servicios en línea. También descarga mapas offline para OpenVitals.',
    maps: {
      title: 'Mapas offline para OpenVitals',
      text: 'OpenVitals dibuja tus rutas sobre mapas offline, pero no puede descargarlos. OpenBridge los descarga en el teléfono y se los pasa a OpenVitals.',
      cards: [
        { title: 'Elige una región', text: 'Elige un continente y luego un país o una parte de él, y mira cuánto ocupa el mapa y cuándo se hizo. Descárgalo y envíalo a OpenVitals, que lo importa en segundo plano.' },
        { title: 'Con teselas de elevación', text: 'Las teselas de elevación de la región pueden venir con el mapa. OpenVitals las usa para corregir la altitud de tus rutas. Las regiones muy grandes vienen sin ellas.' },
        { title: 'Mapas grandes y actualizaciones', text: 'Los países grandes también están divididos en regiones, y OpenBridge te dice cuánto tarda un mapa grande. La descarga sigue en segundo plano y, si se corta, continúa donde se quedó. Cuando hay un mapa más nuevo, OpenBridge te lo ofrece.' }
      ]
    },
    satellites: {
      title: 'Datos de satélites para relojes Huawei',
      text: 'Un reloj Huawei con GPS encuentra su posición en segundos cuando el teléfono le da las órbitas de los satélites. OpenWatch no tiene acceso a internet, así que se las pide a OpenBridge. Es experimental, está desactivado hasta que lo actives y necesita OpenBridge 0.3.0 y OpenWatch 0.12.0 o posteriores.',
      cards: [
        { title: 'Órbitas actuales de datos públicos', text: 'Se obtienen de lo que emiten los satélites de GPS, GLONASS, Galileo y BeiDou, publicado por BKG, la agencia federal alemana de cartografía y geodesia. Se descargan solo cuando el reloj las pide, como mucho cada 15 minutos.' },
        { title: 'Órbitas previstas de Huawei', text: 'Un segundo interruptor añade las órbitas de los próximos días, que el reloj también pide y que solo hace Huawei. Vienen de los servidores de Huawei, sin cuenta de Huawei.' },
        { title: 'Comprobados antes de enviarlos', text: 'Unos datos de satélites erróneos han llegado a dañar relojes, así que se comprueba cada satélite. El que no está en su sitio se descarta y, ante la duda, el reloj no recibe nada.' }
      ]
    },
    stepsTitle: 'Cómo obtiene los datos',
    steps: [
      'En los ajustes de OpenVitals, activa compartir con otras apps. Viene desactivado.',
      'En OpenBridge, pide los grupos que quieras compartir. Android pregunta una vez por cada uno de los once grupos y puedes cambiar la respuesta después en sus ajustes.',
      'Lee un grupo o todos: totales diarios de la última semana, muestras del último día, sesiones y rutas del último mes.'
    ],
    privacyTitle: 'Adónde van tus datos',
    privacy: [
      { title: 'Nada se envía solo', text: 'Los datos de salud solo salen del teléfono cuando conectas un servicio y tocas Enviar. Todavía no hay ningún servicio conectado.' },
      { title: 'Descargas sin datos de salud', text: 'Los servidores ven qué archivo descarga tu teléfono, su dirección IP y la versión de la app. No se les envían datos de salud ni rutas.' },
      { title: 'Sin cuenta, sin servidor de Hale', text: 'Los mapas vienen de una réplica pública de los mapas de Mapsforge, y los datos de satélites, de BKG y, solo si lo activas, de Huawei.' }
    ],
    statusTitle: 'En qué punto está',
    statusText: 'Todavía no hay ningún servicio en línea conectado. Leer los datos compartidos necesita OpenVitals 2.18.0 o posterior, y los mapas, la 2.22.3 o posterior. Los datos de satélites son experimentales y necesitan OpenBridge 0.3.0 y OpenWatch 0.12.0 o posteriores. Sigue el trabajo en GitHub.'
  },
  websitePrivacy: {
    metaDescription: 'Qué recoge hale.ngo cuando lo visitas: estadísticas sin cookies, una cookie de idioma y registros del alojamiento.',
    title: 'Privacidad del sitio web',
    intro: 'Este aviso se refiere al sitio web hale.ngo, no a las apps. Las apps no contienen analíticas.',
    appsIntro: 'Cada app tiene su propia política de privacidad:',
    sections: [
      {
        title: 'Quién es el responsable',
        text: [
          'Mittetulundusühing Hale (Hale MTÜ), una asociación sin ánimo de lucro registrada en Estonia, número de registro 80677610. Contacto: hello@hale.ngo.'
        ]
      },
      {
        title: 'Estadísticas del sitio web',
        text: [
          'Para medir las visitas usamos Plausible Analytics, que trata estos datos por cuenta nuestra. Registra la página que ves, el sitio o la campaña desde donde llegas, tu navegador, sistema operativo y tipo de dispositivo, tu ubicación aproximada (país, región y ciudad), la hora de la visita, hasta dónde te desplazas y cuánto tiempo te quedas. También registra los clics en enlaces a otros sitios y las descargas de archivos.',
          'Plausible no usa cookies ni guarda nada en tu dispositivo. Utiliza tu dirección IP y los datos del navegador (User-Agent) para determinar la ubicación y el tipo de dispositivo, y para crear un identificador que distingue las visitas. El identificador depende de un valor aleatorio que se elimina cada 24 horas. Plausible no guarda tu dirección IP ni el User-Agent completo.',
          'Algunas direcciones, como hale.ngo/, te redirigen a otra página del sitio. En ese momento se añade brevemente al enlace la dirección de la página de la que vienes, sin sus parámetros de búsqueda, para medir de dónde llegan las visitas. La nueva página la elimina de la barra de direcciones.'
        ]
      },
      {
        title: 'Por qué usamos estadísticas',
        text: [
          'Las usamos para entender cómo se encuentra y se utiliza el sitio web, y para mejorarlo. La base jurídica es nuestro interés legítimo en hacerlo (artículo 6.1.f del RGPD).'
        ]
      },
      {
        title: 'Dónde y cuánto tiempo se guardan las estadísticas',
        text: [
          'Plausible guarda los datos de los visitantes en la UE. Conservamos las estadísticas mientras usemos Plausible, salvo que las eliminemos antes.'
        ],
        link: { hrefKey: 'plausible', label: 'Política de datos de Plausible' }
      },
      {
        title: 'Cookie de idioma',
        text: [
          'Cuando abres una página, el sitio web guarda su idioma en la cookie NEXT_LOCALE durante un máximo de un año, para que hale.ngo/ se abra en ese idioma la próxima vez. No se usa para estadísticas y puedes eliminarla desde el navegador.'
        ]
      },
      {
        title: 'Alojamiento y botón de donación',
        text: [
          'El sitio web está alojado en GitHub Pages. GitHub registra las direcciones IP de los visitantes por motivos de seguridad y puede tratarlas fuera de la UE. La base jurídica es nuestro interés legítimo en que el sitio web sea seguro y funcione (artículo 6.1.f del RGPD).',
          'La imagen del botón de donación de la página de OpenVitals se carga desde liberapay.com, por lo que Liberapay recibe tu dirección IP al cargarla.'
        ],
        link: { hrefKey: 'github', label: 'Declaración de privacidad de GitHub' }
      },
      {
        title: 'Tus derechos',
        text: [
          'Puedes pedirnos acceder a tus datos personales, rectificarlos, suprimirlos o limitar su tratamiento. También puedes oponerte a su tratamiento. Escribe a hello@hale.ngo. Es posible que no podamos saber qué estadísticas son tuyas, porque Plausible no crea ningún identificador permanente.',
          'También puedes reclamar ante tu autoridad de protección de datos. En Estonia es la Inspección de Protección de Datos.'
        ],
        link: { hrefKey: 'authority', label: 'Inspección de Protección de Datos de Estonia' }
      }
    ],
    updated: 'Última actualización:'
  },
  banner: {
    text: 'Las apps de salud de Hale son gratuitas para todo el mundo.',
    link: 'Dona para apoyar las apps de salud gratuitas.'
  },
  donate: {
    metaDescription: 'Por qué Hale pide donaciones y qué apoyaría la tuya.',
    title: 'Por qué pedimos donaciones',
    why: [
      'Si estuviéramos contigo en la misma mesa, empezaríamos por esto: las apps de Hale son gratuitas y queremos que lo sigan siendo para todo el mundo. No tienen anuncios y no ganamos dinero con tus datos.',
      'Aun así, mantener la asociación cuesta dinero. En las cuentas que hemos publicado hasta ahora, todos los ingresos proceden de donaciones. En septiembre y octubre de 2026 gastamos más de lo que recibimos.',
      'Nunca tendrás que donar para usar las apps. Pero si te ayudan y puedes aportar 5 €, nos ayudarás a pagar la próxima factura. Gracias.'
    ],
    button: 'Donar con Liberapay',
    supportTitle: 'Qué apoyaría tu donación',
    supportText: 'Todas las donaciones van a un fondo común, sea cual sea su importe. Ayudan a pagar lo que necesitamos para mantener Hale, como el correo, el almacenamiento de archivos y las tarifas de las tiendas de apps.',
    plansIntro: 'A medida que aumenten las donaciones, también queremos:',
    plans: [
      'montar nuestra propia infraestructura de CI, el sistema automático que compila y prueba nuestras apps',
      'comprar dispositivos iOS para desarrollo y pruebas, y así publicar la app en el ecosistema de Apple',
      'recompensar a quienes colaboran en el proyecto',
      'pagar el registro de una marca'
    ],
    accountsText: 'En Liberapay puedes elegir el importe. Cada mes publicamos en nuestras cuentas públicas lo que recibimos y gastamos.',
    reports: 'Ver los informes mensuales y los datos'
  },
  nav: {
    primary: 'Navegación principal',
    docs: 'Docs',
    blog: 'Blog',
    donate: 'Para donantes',
    menu: 'Menú',
    closeMenu: 'Cerrar menú',
    install: 'Instalar',
    home: 'Inicio de Hale',
    language: 'Idioma'
  },
  hero: {
    eyebrow: 'Herramientas de salud local-first para Android',
    lede:
      'Un panel privado de Health Connect para ver, registrar, importar y entender tus datos de salud sin cuentas, anuncios, analítica ni una nube de OpenVitals.',
    install: 'Instalar en Android',
    docs: 'Leer la documentación',
    actionsLabel: 'Acciones de OpenVitals'
  },
  proof: {
    label: 'Garantías de privacidad de OpenVitals',
    points: [
      'Sin cuenta en la nube de OpenVitals',
      'Sin permiso de internet a nivel de app',
      'Sin anuncios ni SDK de analítica',
      'Health Connect sigue siendo la fuente de verdad'
    ]
  },
  intro: {
    eyebrow: 'Hecho para personas, no para perfiles',
    title: 'Los datos de salud deben servir sin convertirse en el conjunto de datos de otra persona.',
    text:
      'OpenVitals lee los registros compatibles de Health Connect, los convierte en vistas diarias claras y pantallas de detalle, y mantiene el control cerca del dispositivo. Tú decides qué permisos conceder y cuándo se escribe algo.'
  },
  privacy: {
    eyebrow: 'Enfoque de privacidad',
    title: 'Sin cuenta. Sin feed. Sin negocio de datos en segundo plano.',
    text:
      'La app de Android está pensada en torno a flujos locales explícitos. Lee Health Connect, guarda preferencias en el dispositivo y escribe registros de salud solo tras guardar, importar, grabar, editar o eliminar.',
    link: 'Revisar los detalles de privacidad',
    detailsLabel: 'Detalles de privacidad',
    items: [
      {
        title: 'Local por defecto',
        text: 'No hace falta un servidor de OpenVitals para el panel de la app.'
      },
      {
        title: 'Acceso concedido por ti',
        text: 'Los permisos de Health Connect siguen visibles y deliberados.'
      },
      {
        title: 'Código abierto',
        text: 'La app de Android y la documentación están disponibles en GitHub.'
      }
    ]
  },
  devices: {
    eyebrow: 'Wearables',
    title: 'Funciona con tu reloj.',
    text:
      'Empareja relojes Garmin, Wear OS y Huawei y la báscula Xiaomi en OpenWatch, del mismo proyecto, o conecta cualquier otro wearable a través de Gadgetbridge o la app oficial del fabricante. Todo fluye a Health Connect, y OpenVitals lo reúne en un solo panel privado.',
    link: 'Cómo funciona la sincronización con Health Connect',
    listLabel: 'Compatibilidad con relojes y sensores',
    points: [
      {
        title: 'Cualquier wearable que escriba en Health Connect',
        text: 'Ya sea OpenWatch, Gadgetbridge o la app oficial del fabricante, si la app compañera sincroniza a Health Connect, OpenVitals lo ve. Con OpenWatch en el teléfono, las dos apps comparten un perfil corporal y el panel muestra tu reloj con su batería y un botón para sincronizar.'
      },
      {
        title: 'Sueño, frecuencia cardiaca, pasos y entrenamientos',
        text: 'Todas tus métricas de wearable llegan a Health Connect: fases del sueño, frecuencia cardiaca, VFC, pasos y entrenamientos aparecen en un panel claro.'
      },
      {
        title: 'Sensores en vivo a través de OpenWatch',
        text: 'Las bandas de frecuencia cardiaca, los sensores de velocidad, cadencia y potencia de una bici y los sensores de pie para correr se emparejan en OpenWatch y dan datos en vivo a OpenVitals mientras grabas un entrenamiento, igual que la frecuencia cardiaca de tu reloj.'
      }
    ]
  },
  features: {
    eyebrow: 'Qué hace',
    title: 'Véelo, impórtalo, grábalo, regístralo y entiéndelo. Todo en el teléfono.',
    cards: [
      {
        title: 'Todas las métricas en un solo lugar',
        text: 'Actividad, sueño, corazón, cuerpo, hidratación, nutrición, ciclo y medicamentos en un panel diario. Tendencias, estadísticas y pantallas de detalle están a un toque cuando quieras saber qué cambió. Cada tarjeta puede ir de pequeña a grande, y pasos, bebidas y sueño dibujan un gráfico cuando tienen espacio.',
        accent: '#0f766e'
      },
      {
        title: 'Importa lo que ya tienes',
        text: 'Trae exportaciones de Apple Health, y archivos FIT, GPX, KML/KMZ, TCX y CSV, de uno en uno o por carpetas enteras. Un CSV puede traer los pesajes de una báscula, las noches de una app de sueño, un registro de presión arterial, una hoja de cálculo de comidas, una lista de alimentos o los entrenamientos que exportaste. El historial que construiste en otro sitio te acompaña.',
        accent: '#2f6f9f'
      },
      {
        title: 'Graba actividades y entrenamientos',
        text: 'Rutas GPS sobre mapas offline que giran y te siguen, guía turn-by-turn de CoMaps en vivo con la ruta planificada en el mapa, sensores BLE de frecuencia cardiaca, cadencia y potencia, anuncios de voz, vueltas y conteo de repeticiones. Una caminata, carrera o salida en bici con GPS puede pausarse y reanudarse sola. Una grabación puede tener un objetivo: un tiempo, una distancia, un ritmo, intervalos, una zona de frecuencia cardiaca o energía. Planes de entrenamiento que creas una vez y ejecutas como sesiones guiadas, con series, peso y descanso por ejercicio, repeticiones contadas por el teléfono y descansos con cuenta atrás. Las rutas importadas y grabadas corrigen su altitud con teselas de elevación guardadas en el teléfono. Cualquier entrenamiento se exporta sin su ruta como TCX, FIT o CSV. Se escribe en Health Connect solo cuando guardas.',
        accent: '#d95c3f'
      },
      {
        title: 'Funciona con tu reloj',
        text: 'Los relojes Garmin, Wear OS y Huawei y la báscula Xiaomi sincronizan a través de OpenWatch, del mismo proyecto; cualquier otro wearable, a través de Gadgetbridge o la app del fabricante. Todo llega a Health Connect y a un panel unificado. Con OpenWatch en el teléfono, las dos apps comparten un perfil corporal y el objetivo diario de agua, el panel muestra la batería de tu reloj con un botón para sincronizar, una grabación puede usar la frecuencia cardiaca del reloj y una carrera grabada en un reloj Wear OS muestra su dinámica de carrera.',
        accent: '#a07b00'
      },
      {
        title: 'Registra los números que solo tú conoces',
        text: 'Todo el pesaje de una báscula de composición corporal, del peso y la grasa al agua corporal, altura, presión arterial con su contexto de medición, las mañanas comparadas con las noches y categorías según la guía que elijas (ACC/AHA, ESH, ESC o ISH), VFC, glucosa, VO2 máx, comidas, bebidas, alimentos que defines una vez con sus nutrientes y registras por porción, totales diarios de cualquier nutriente escritos directamente, una noche de sueño o una siesta, y minutos de mindfulness. Entrada manual rápida, con recordatorios y widgets en la pantalla de inicio.',
        accent: '#1f9d55'
      },
      {
        title: 'Un informe que tu médico puede tener',
        text: 'Elige métricas y un intervalo, y la app genera un PDF en tu teléfono: gráficos, estadísticas y secciones clínicas para presión arterial, glucosa, entrenamientos, sueño, seguimiento del ciclo y medicamentos. Cada nutriente que registras, de la fibra al selenio, puede tener su propio gráfico. Compártelo o guárdalo; no se sube nada.',
        accent: '#4f5d9e'
      },
      {
        title: 'Seguimiento del ciclo que sigue siendo tuyo',
        text: 'Un registro diario de sangrado, dolor, ánimo, energía, síntomas, notas y tests, una cosa cada vez. Los rangos de la próxima regla salen de tu propio historial, una pauta de píldora anticonceptiva te recuerda los días de toma, y Health Connect guarda sus registros mientras el diario se queda en tu teléfono tras su propio permiso.',
        accent: '#b03a5b'
      },
      {
        title: 'Medicamentos según tu pauta',
        text: 'Pautas para todos los días, ciertos días de la semana, cada varios días o cuando sea necesario. Con el recordatorio de cada toma la marcas como tomada, la omites o pides que te lo recuerde en 10 minutos, y el registro de tomas muestra recuentos y un gráfico. Puede contar lo que te queda en casa, y el recordatorio avisa cuando toca comprar más. Una vitamina o un suplemento puede indicar lo que contiene un comprimido, y cada toma que marcas como tomada lo suma a tu nutrición. Los nombres de medicamentos salen de registros públicos mientras escribes, y desde Android 14 el medicamento también queda en tu historial médico.',
        accent: '#a3459a'
      },
      {
        title: 'Insights hechos en tu teléfono',
        text: 'Las puntuaciones de sueño, la Energía corporal y la preparación diaria se calculan en el dispositivo frente a tus propias baselines. La Energía corporal lee lo bien que dormiste - eficiencia, tiempo despierto, sueño profundo y REM - no solo cuánto. Ninguna nube lee tus datos para decirte cómo dormiste.',
        accent: '#6b5dd3'
      },
      {
        title: 'Una copia local de Health Connect',
        text: 'OpenVitals guarda una copia de los registros de Health Connect que puede leer, y sus pantallas leen esa copia en lugar de esperar a Health Connect, así que se abren rápido y el límite de Health Connect ya no las deja vacías. Lo que guardas o importas entra en la copia al momento y llega a Health Connect tan rápido como lo acepta, así que una exportación grande de Apple Health llega hasta el final. La copia se queda en tu teléfono, y en Ajustes, Copia de seguridad guardas todo en un único archivo cifrado con contraseña que conservas tú.',
        accent: '#52606d'
      }
    ]
  },
  screens: {
    label: 'Capturas de OpenVitals',
    eyebrow: 'Vistas del producto',
    title: 'Diseñado para revisar el día de un vistazo y profundizar cuando importa.',
    items: [
      {
        src: '/images/screens/es/heart-rate-day.png',
        alt: 'OpenVitals: Frecuencia cardiaca',
        label: 'Frecuencia cardiaca'
      },
      {
        src: '/images/screens/es/log-metrics.png',
        alt: 'OpenVitals: Añadir entrada',
        label: 'Añadir entrada'
      },
      {
        src: '/images/screens/es/imports.png',
        alt: 'OpenVitals: Importar y exportar',
        label: 'Importar y exportar'
      },
      {
        src: '/images/screens/es/health-report.png',
        alt: 'OpenVitals: Informe de salud',
        label: 'Informe de salud'
      }
    ]
  },
  reviews: {
    label: 'Reseñas de Google Play',
    eyebrow: 'Desde Google Play',
    title: 'Lo que dice la gente después de usarla a diario.',
    text: 'Citas literales de reseñas públicas en la ficha de Google Play.',
    link: 'Leer todas las reseñas en Google Play',
    trackLabel: 'Carrusel de reseñas, desplaza lateralmente para ver más',
    ratingLabel: '{rating} de 5 estrellas',
    translatedNote: 'Traducido por Google',
    // Literal de la ficha de Google Play, de más reciente a más antigua.
    // Las reseñas en inglés usan la traducción que Google muestra en la ficha.
    items: [
      {
        author: 'Peter',
        rating: 5,
        date: '2026-08-31',
        text: 'Una aplicación fantástica, sin cuenta, sin nube y con funciones mucho mejores que Google Health. Y lo mejor de todo: es de código abierto.',
        translated: true
      },
      {
        author: 'James Wiles',
        rating: 5,
        date: '2026-08-27',
        text: 'Es como la aplicación de Fitbit de cuando la aplicación de Fitbit era buena. ¡Un trabajo fantástico!',
        translated: true
      },
      {
        author: 'Vlastní Cestou',
        rating: 5,
        date: '2026-08-25',
        text: 'Es un alivio encontrar una aplicación de salud que realmente respeta la privacidad: sin cuentas, sin anuncios, sin seguimiento, y lee los datos de Health Connect con más fiabilidad que la propia aplicación Fit de Google. Los análisis de Preparación Diaria y Energía Corporal son realmente útiles, y el desarrollador responde rápidamente a los comentarios. Además, es de código abierto: ¡un trabajo impresionante para un proyecto individual!',
        translated: true
      },
      {
        author: 'Przemyslaw Kusiak',
        rating: 5,
        date: '2026-08-23',
        text: '¡Excelente aplicación! La uso para importar entrenamientos de FIT y TCX a Google Health.',
        translated: true
      },
      {
        author: 'Leandro Ferri',
        rating: 5,
        date: '2026-08-11',
        text: 'buenísima app de código abierto que no solo sirve por si misma, sino que ademas puedo leer y usar todos mis datos registrados por otras aplicaciones de salud 10/10'
      },
      {
        author: 'José Papaianni',
        rating: 5,
        date: '2026-08-10',
        text: '¡Por fin! Una aplicación transparente para el seguimiento de la salud.',
        translated: true
      },
      {
        author: 'Alejandra Pedragosa',
        rating: 5,
        date: '2026-08-10',
        text: 'Me resulta muy útil para sistematizar toda mi información sobre salud y son muy útiles los reportes que puedo compartir con mi médico'
      },
      {
        author: 'Ezequiel Aciar',
        rating: 5,
        date: '2026-08-10',
        text: '¡Todo lo que estaba buscando!',
        translated: true
      },
      {
        author: 'Alejandro H. Marcatili',
        rating: 5,
        date: '2026-08-10',
        text: 'Excelente aplicacion, toma con exactitud los datos y los muestra de una manera amigable y certera'
      },
      {
        author: 'aniket kadam',
        rating: 5,
        date: '2026-07-06',
        text: '¡Excelente aplicación! El desarrollador merece un gran reconocimiento. Responde rápidamente a los comentarios y resuelve los problemas. ¡Gracias!',
        translated: true
      },
      {
        author: 'Joshua King',
        rating: 5,
        date: '2026-07-04',
        text: '¡Justo lo que buscaba en la app de Google Salud, pero mejor! ¡Excelente trabajo! 👏',
        translated: true
      },
      {
        author: 'Karan Dhillon',
        rating: 5,
        date: '2026-06-13',
        text: 'Como ingeniero de Android, me decepciona mucho que la propia aplicación Google Health no pueda consultar correctamente su repositorio de Health Connect. ¡Sin embargo, esta aplicación lo hace a la perfección!',
        translated: true
      },
      {
        author: 'Rob Pitt',
        rating: 5,
        date: '2026-06-05',
        text: 'Una pequeña y genial herramienta que muestra datos de salud sin recopilar datos de forma forzada; de hecho, según Gemini, actualmente ni siquiera tiene permiso a nivel de sistema para acceder a Internet.',
        translated: true
      }
    ]
  },
  install: {
    eyebrow: 'Consigue OpenVitals',
    title: 'Instala OpenVitals en Android.',
    text: 'Elige el canal de Android que encaje con cómo actualizas apps. OpenVitals también está disponible como releases firmados para quien prefiera descargas directas del proyecto.',
    moreLabel: 'Más recursos de instalación',
    guide: 'Guía de instalación',
    haleFdroid: 'Repositorio F-Droid de Hale',
    cards: [
      {
        title: 'Google Play',
        text: 'Usa la vía estándar de instalación y actualización en Android.',
        hrefKey: 'playStore',
        badge: '/images/google-play-badge.png',
        alt: 'Disponible en Google Play'
      },
      {
        title: 'F-Droid',
        text: 'Instálala desde la tienda de apps libres y de código abierto para Android.',
        hrefKey: 'fdroid',
        badge: '/images/fdroid-badge.svg',
        alt: 'Disponible en F-Droid'
      },
      {
        title: 'Releases de GitHub',
        text: 'Descarga APKs firmados directamente desde el proyecto.',
        hrefKey: 'releases',
        badge: '/images/github-releases-badge.svg',
        alt: 'Disponible en GitHub'
      }
    ]
  },
  support: {
    eyebrow: 'Apoya el proyecto',
    title: 'Ayuda a que OpenVitals crezca.',
    text: 'Deja una reseña positiva en Google Play, traduce la app de Android para más personas o financia el desarrollo, las pruebas, la documentación, las releases y el mantenimiento de este proyecto libre y de código abierto.',
    actionsLabel: 'Apoyar OpenVitals',
    review: 'Valorar en Google Play',
    translate: 'Traducir OpenVitals',
    liberapayAlt: 'Apoyar OpenVitals en Liberapay',
    more: 'Más formas de apoyar'
  },
  footer: {
    publisher: 'Publicado por Hale MTÜ, una asociación sin ánimo de lucro.',
    nav: 'Navegación del pie',
    documentation: 'Documentación',
    privacy: 'Privacidad',
    source: 'Código',
    translate: 'Traducir',
    support: 'Apoyo'
  }
}

export default es
