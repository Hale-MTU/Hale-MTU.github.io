import type { Messages } from '../messages'

const it: Messages = {
  meta: {
    title: 'OpenVitals - Dashboard per la salute su Android che funziona in locale',
    description:
      "OpenVitals è un'app Android che funziona in locale per vedere, registrare, importare e capire i dati di Health Connect, senza account, pubblicità né statistiche d'uso.",
    ogDescription:
      "Una dashboard per la salute su Android che funziona in locale con Health Connect, senza account, pubblicità né statistiche d'uso.",
    twitterDescription:
      "Strumenti per la salute su Android che funzionano in locale con i dati di Health Connect, senza account, pubblicità né statistiche d'uso."
  },
  hale: {
    eyebrow: 'App per la salute gratuite e offline per Android',
    title: 'I tuoi dati sulla salute, sul tuo telefono e da nessun\'altra parte.',
    text: 'Hale MTÜ è l\'associazione senza scopo di lucro dietro OpenVitals, OpenWatch e OpenBridge. Le app non hanno account, pubblicità, analitiche né cloud.',
    appsLabel: 'Le app',
    apps: {
      openvitals: { text: 'Il cruscotto. Legge i tuoi record di Health Connect e li trasforma in una vista giornaliera; importa, registra e annota, tutto sul telefono.', link: 'Informazioni su OpenVitals' },
      openwatch: { text: 'I dispositivi. Associa orologi Garmin, Wear OS e Huawei, una bilancia Xiaomi, misuratori di pressione Omron e dispositivi per la salute con Bluetooth standard e copia ciò che registrano in Health Connect.', link: 'Informazioni su OpenWatch' },
      openbridge: { text: 'La via d\'uscita. Un\'app facoltativa che passa i dati condivisi da OpenVitals a servizi online. Scarica anche mappe offline per OpenVitals. In fase iniziale.', link: 'Informazioni su OpenBridge' }
    },
    metaTitle: 'Hale - App per la salute gratuite e offline per Android',
    metaDescription: 'Hale MTÜ è l\'associazione senza scopo di lucro dietro OpenVitals, OpenWatch e OpenBridge: app per la salute libere e gratuite per Android, senza account, pubblicità o cloud.',
    principlesTitle: 'Cosa hanno in comune le tre app',
    principles: [
      { title: 'Nessun account, nessun cloud Hale', text: 'Niente da registrare e nessun server Hale. I tuoi dati restano in Health Connect di Android, a meno che tu non scelga di inoltrarli.' },
      { title: 'Niente pubblicità né analitiche nelle app', text: 'Nessun SDK di tracciamento in nessuna app e nessun business costruito sui tuoi dati.' },
      { title: 'Libere e open source', text: 'Ogni app è software libero con licenza AGPL-3.0-or-later e il suo codice è su GitHub.' },
      { title: 'Gestite da un\'associazione senza scopo di lucro', text: 'Hale MTÜ è un\'associazione senza scopo di lucro. Le sue entrate servono solo ai suoi scopi e non vengono mai distribuite.' }
    ],
    aboutTitle: 'Chi è Hale',
    aboutText: 'Hale è l\'antica parola inglese per sano, come in «hale and hearty». L\'associazione pubblica le app e si prende cura del loro codice e della loro comunità. Scrivi a hello@hale.ngo.'
  },
  openwatch: {
    metaTitle: 'OpenWatch - Orologi e una bilancia per Health Connect',
    metaDescription: 'OpenWatch associa orologi Garmin, Wear OS e Huawei, una bilancia Xiaomi e misuratori di pressione Omron via Bluetooth e copia ciò che registrano in Health Connect. Senza account, senza server, senza permesso di accesso a internet.',
    eyebrow: 'Orologi e una bilancia per Health Connect',
    lede: 'OpenWatch associa il tuo orologio e la tua bilancia via Bluetooth, copia ciò che registrano in Health Connect e li gestisce. Senza account, senza server, senza permesso di accesso a internet.',
    devicesTitle: 'I dispositivi supportati',
    devices: [
      { title: 'Orologi Garmin', text: 'Attività, sonno e benessere sincronizzati con il protocollo Bluetooth di Garmin, oltre a notifiche, controllo della musica, meteo, calendario, sveglie e trova orologio.' },
      { title: 'Orologi Wear OS', text: 'L\'app OpenWatch per l\'orologio registra battito, passi e piani, allenamenti con GPS, un obiettivo, zone di frequenza cardiaca e una misurazione del recupero cardiaco, nuotate in piscina e, di notte, la variabilità della frequenza cardiaca e, su un orologio Samsung, SpO2 e temperatura cutanea. Dai sensori di movimento calcola la dinamica di una corsa, le vasche e le bracciate di una nuotata, e le serie e le ripetizioni di un allenamento di forza. Registra dal polso acqua, peso o pressione sanguigna, misura all\'istante battito o HRV e sincronizza tutto con un tocco o secondo una pianificazione, con una stima del sonno ogni notte.' },
      { title: 'Braccialetti Huawei e Honor', text: 'Con il protocollo Bluetooth di Huawei, senza app né account Huawei: passi, frequenza cardiaca, ossigeno nel sangue, sonno con le fasi, HRV e allenamenti con il percorso sincronizzati con Health Connect, più notifiche e chiamate del telefono, controlli della musica, meteo, calendario, sveglie, quadranti, uno scatto remoto della fotocamera e il GPS del telefono per gli allenamenti. Provato con una HUAWEI Band 11. Novità di OpenWatch 0.10.0.' },
      { title: 'Bilancia Xiaomi S400', text: 'Ogni pesata viene salvata subito in Health Connect, con l\'app aperta o chiusa. Massa grassa, massa magra e acqua corporea sono stimate sul telefono.' },
      { title: 'Misuratori di pressione Omron', text: 'X2+ Connect e M2+ Connect, letti con il protocollo proprio di Omron. Ogni lettura viene salvata in Health Connect con il suo battito poco dopo la misurazione, con l\'app aperta o chiusa. Novità di OpenWatch 0.9.0.' },
      { title: 'Dispositivi Bluetooth standard', text: 'Fasce cardio, bilance, misuratori di pressione e glucometri compatibili con i profili standard Bluetooth per la salute: le loro letture vanno in Health Connect. Da OpenWatch 0.12.0 anche i sensori di velocità, cadenza e potenza di una bici e i foot pod per la corsa, per un allenamento che registri in OpenVitals.' },
      { title: 'AirPods e Beats, tramite LibrePods', text: 'La frequenza cardiaca misurata dagli AirPods Pro 3, che LibrePods scrive in Health Connect, riletta come frequenza cardiaca in tempo reale per un allenamento che registri in OpenVitals. OpenWatch non si collega agli auricolari e non scrive nulla. Novità di OpenWatch 0.11.0.' }
    ],
    privacyTitle: 'Dove vanno i tuoi dati',
    privacy: [
      { title: 'Nessun permesso internet', text: 'L\'app del telefono non può accedere a internet. Tutto passa via Bluetooth tra il dispositivo e il telefono.' },
      { title: 'In Health Connect', text: 'Ciò che un dispositivo registra finisce nell\'archivio salute di Android, dove OpenVitals e qualsiasi app che autorizzi possono leggerlo.' },
      { title: 'Il resto resta sul telefono', text: 'Le misure che Health Connect non può conservare, come lo stress o Body Battery, restano nel database di OpenWatch.' }
    ],
    pairText: 'OpenWatch è da dove arrivano i dati; OpenVitals è dove li guardi.'
  },
  openbridge: {
    metaTitle: 'OpenBridge - Inoltrare i dati di OpenVitals a servizi online',
    metaDescription: 'OpenBridge è un\'app Android facoltativa che legge i dati condivisi da OpenVitals, può inoltrarli a servizi online e scarica mappe offline per OpenVitals. In fase iniziale.',
    eyebrow: 'Facoltativa, in fase iniziale',
    lede: 'OpenVitals non si collega mai a internet. OpenBridge è l\'app separata che può farlo: legge solo ciò che lasci condividere a OpenVitals e può inoltrarlo a servizi online. Scarica anche mappe offline per OpenVitals.',
    maps: {
      title: 'Mappe offline per OpenVitals',
      text: 'OpenVitals disegna i tuoi percorsi su mappe offline, ma non può scaricarle. OpenBridge le scarica sul telefono e le passa a OpenVitals.',
      cards: [
        { title: 'Scegli una regione', text: 'Scegli un continente, poi un paese o una sua parte, e guarda quanto è grande la mappa e quando è stata creata. Scaricala e inviala a OpenVitals, che la importa in background.' },
        { title: 'Con i riquadri di elevazione', text: 'I riquadri di elevazione della regione possono arrivare con la mappa. OpenVitals li usa per correggere l\'altitudine dei tuoi percorsi. Le regioni molto grandi ne sono prive.' },
        { title: 'Mappe grandi e aggiornamenti', text: 'I paesi grandi sono divisi anche in regioni, e OpenBridge dice quanto tempo richiede una mappa grande. Il download prosegue in background e riprende da dove si era fermato. Quando c\'è una mappa più recente, OpenBridge la propone.' }
      ]
    },
    satellites: {
      title: 'Dati satellitari per gli orologi Huawei',
      text: 'Un orologio Huawei con GPS trova la posizione in pochi secondi quando il telefono gli dà le orbite dei satelliti. OpenWatch non ha accesso a internet, quindi le chiede a OpenBridge. È una funzione sperimentale, disattivata finché non la attivi, e richiede OpenBridge 0.3.0 e OpenWatch 0.12.0 o successivi.',
      cards: [
        { title: 'Orbite attuali da dati pubblici', text: 'Ricavate da ciò che trasmettono i satelliti GPS, GLONASS, Galileo e BeiDou, pubblicato dal BKG, l\'agenzia federale tedesca di cartografia e geodesia. Scaricate solo quando l\'orologio le chiede, al massimo ogni 15 minuti.' },
        { title: 'Orbite previste da Huawei', text: 'Un secondo interruttore aggiunge le orbite dei prossimi giorni, che l\'orologio chiede anch\'esse e che solo Huawei produce. Arrivano dai server di Huawei, senza account Huawei.' },
        { title: 'Controllati prima dell\'invio', text: 'Dati satellitari sbagliati hanno già danneggiato degli orologi, perciò ogni satellite viene controllato. Quello fuori posto viene escluso e, nel dubbio, l\'orologio non riceve nulla.' }
      ]
    },
    stepsTitle: 'Come ottiene i dati',
    steps: [
      'Nelle impostazioni di OpenVitals, attiva la condivisione con altre app. All\'inizio è disattivata.',
      'In OpenBridge, richiedi i gruppi che vuoi condividere. Android chiede una volta per ciascuno degli undici gruppi e puoi cambiare la risposta più tardi nelle sue impostazioni.',
      'Leggi un gruppo o tutti: i totali giornalieri dell\'ultima settimana, i campioni dell\'ultimo giorno, le sessioni e i percorsi dell\'ultimo mese.'
    ],
    privacyTitle: 'Dove vanno i tuoi dati',
    privacy: [
      { title: 'Niente parte da solo', text: 'I dati sulla salute lasciano il telefono solo quando colleghi un servizio e tocchi Invia. Nessun servizio è ancora collegato.' },
      { title: 'Download senza dati sulla salute', text: 'I server vedono quale file scarica il tuo telefono, il suo indirizzo IP e la versione dell\'app. Non ricevono dati sulla salute né percorsi.' },
      { title: 'Senza account, senza server Hale', text: 'Le mappe arrivano da un mirror pubblico delle mappe Mapsforge, i dati satellitari dal BKG e, solo se lo attivi, da Huawei.' }
    ],
    statusTitle: 'A che punto è',
    statusText: 'Nessun servizio online è ancora collegato. Per leggere i dati condivisi serve OpenVitals 2.18.0 o successivo, per le mappe la versione 2.22.3 o successiva. I dati satellitari sono sperimentali e richiedono OpenBridge 0.3.0 e OpenWatch 0.12.0 o successivi. Segui il lavoro su GitHub.'
  },
  websitePrivacy: {
    metaDescription: 'Cosa raccoglie hale.ngo quando lo visiti: statistiche senza cookie, un cookie per la lingua e i log dell\'hosting.',
    title: 'Privacy del sito web',
    intro: 'Questa informativa riguarda il sito hale.ngo, non le app. Le app non contengono analitiche.',
    appsIntro: 'Ogni app ha la propria informativa sulla privacy:',
    sections: [
      {
        title: 'Chi è il titolare',
        text: [
          'Mittetulundusühing Hale (Hale MTÜ), associazione senza scopo di lucro registrata in Estonia, numero di registro 80677610. Contatto: hello@hale.ngo.'
        ]
      },
      {
        title: 'Statistiche del sito',
        text: [
          'Per misurare le visite usiamo Plausible Analytics, che tratta questi dati per nostro conto. Registra la pagina che visualizzi, il sito o la campagna da cui arrivi, il browser, il sistema operativo e il tipo di dispositivo, la tua posizione approssimativa (paese, regione e città), l\'ora della visita, fin dove scorri la pagina e quanto tempo resti. Registra anche i clic sui link ad altri siti e i download di file.',
          'Plausible non usa cookie e non salva nulla sul tuo dispositivo. Usa il tuo indirizzo IP e i dati del browser (User-Agent) per ricavare la posizione e il tipo di dispositivo e per creare un identificatore che distingue le visite. L\'identificatore si basa su un valore casuale che viene eliminato ogni 24 ore. Plausible non conserva il tuo indirizzo IP né lo User-Agent completo.',
          'Alcuni indirizzi, come hale.ngo/, ti reindirizzano a un\'altra pagina del sito. In quel momento l\'indirizzo della pagina da cui arrivi, senza i parametri di ricerca, viene aggiunto brevemente al link per misurare la provenienza delle visite. La nuova pagina lo rimuove dalla barra degli indirizzi.'
        ]
      },
      {
        title: 'Perché usiamo le statistiche',
        text: [
          'Le usiamo per capire come le persone trovano e usano il sito e per migliorarlo. La base giuridica è il nostro legittimo interesse a farlo (articolo 6, paragrafo 1, lettera f, del GDPR).'
        ]
      },
      {
        title: 'Dove e per quanto tempo conserviamo le statistiche',
        text: [
          'Plausible conserva i dati dei visitatori nell\'UE. Conserviamo le statistiche finché usiamo Plausible, salvo eliminarle prima.'
        ],
        link: { hrefKey: 'plausible', label: 'Politica sui dati di Plausible' }
      },
      {
        title: 'Cookie per la lingua',
        text: [
          'Quando apri una pagina, il sito ne salva la lingua nel cookie NEXT_LOCALE per un massimo di un anno, così la volta successiva hale.ngo/ si apre in quella lingua. Non viene usato per le statistiche e puoi eliminarlo dal browser.'
        ]
      },
      {
        title: 'Hosting e pulsante per le donazioni',
        text: [
          'Il sito è ospitato su GitHub Pages. GitHub registra gli indirizzi IP dei visitatori per motivi di sicurezza e può trattarli al di fuori dell\'UE. La base giuridica è il nostro legittimo interesse ad avere un sito sicuro e funzionante (articolo 6, paragrafo 1, lettera f, del GDPR).',
          'L\'immagine del pulsante per le donazioni nella pagina di OpenVitals viene caricata da liberapay.com, quindi Liberapay riceve il tuo indirizzo IP durante il caricamento.'
        ],
        link: { hrefKey: 'github', label: 'Informativa sulla privacy di GitHub' }
      },
      {
        title: 'I tuoi diritti',
        text: [
          'Puoi chiederci di accedere ai tuoi dati personali, di rettificarli, cancellarli o limitarne il trattamento. Puoi anche opporti al loro trattamento. Scrivi a hello@hale.ngo. Potremmo non essere in grado di capire quali statistiche ti riguardano, perché Plausible non crea identificatori duraturi.',
          'Puoi anche presentare un reclamo alla tua autorità per la protezione dei dati. In Estonia è l\'Ispettorato per la protezione dei dati.'
        ],
        link: { hrefKey: 'authority', label: 'Ispettorato estone per la protezione dei dati' }
      }
    ],
    updated: 'Ultimo aggiornamento:'
  },
  banner: {
    text: 'Le app per la salute di Hale sono gratuite per tutti.',
    link: 'Dona per sostenere app per la salute gratuite.'
  },
  donate: {
    metaDescription: 'Perché Hale chiede donazioni e cosa sosterrebbe la tua.',
    title: 'Perché chiediamo donazioni',
    why: [
      'Se fossimo seduti al tavolo con te, cominceremmo da qui: le app di Hale sono gratuite e vogliamo che lo restino per tutti. Non contengono pubblicità e non guadagniamo con i tuoi dati.',
      'Mandare avanti l\'associazione ha comunque un costo. Nei conti pubblicati finora, tutte le entrate provengono da donazioni. A settembre e ottobre 2026 abbiamo speso più di quanto abbiamo ricevuto.',
      'Non dovrai mai donare per usare le app. Ma se ti aiutano e puoi donare 5 €, ci aiuterai a pagare la prossima bolletta. Grazie.'
    ],
    button: 'Dona con Liberapay',
    supportTitle: 'Cosa sosterrebbe la tua donazione',
    supportText: 'Tutte le donazioni finiscono in un fondo comune, qualunque sia l\'importo. Aiutano a pagare ciò che serve per mandare avanti Hale, come e-mail, archiviazione di file e costi degli store di app.',
    plansIntro: 'Con l\'aumento delle donazioni, vogliamo anche:',
    plans: [
      'creare la nostra infrastruttura di CI, il sistema automatico che compila e testa le nostre app',
      'acquistare dispositivi iOS per sviluppo e test, così da pubblicare l\'app nell\'ecosistema Apple',
      'premiare chi contribuisce al progetto',
      'pagare la registrazione di un marchio'
    ],
    accountsText: 'Su Liberapay puoi scegliere l\'importo. Ogni mese pubblichiamo nei nostri conti pubblici quanto riceviamo e spendiamo.',
    reports: 'Vedi i resoconti mensili e i dati'
  },
  nav: {
    primary: 'Navigazione principale',
    docs: 'Documentazione',
    blog: 'Blog',
    donate: 'Per i donatori',
    menu: 'Menu',
    closeMenu: 'Chiudi menu',
    install: 'Installa',
    home: 'Home di Hale',
    language: 'Lingua'
  },
  hero: {
    eyebrow: 'Strumenti per la salute in locale su Android',
    lede:
      "Una dashboard privata per Health Connect con cui vedere, registrare, importare e capire i tuoi dati sulla salute, senza account, pubblicità, statistiche d'uso né un cloud di OpenVitals.",
    install: 'Installa su Android',
    docs: 'Leggi la documentazione',
    actionsLabel: 'Azioni di OpenVitals'
  },
  proof: {
    label: 'Garanzie di privacy di OpenVitals',
    points: [
      'Nessun account cloud di OpenVitals',
      "Nessun permesso di accesso a Internet per l'app",
      "Nessuna pubblicità, nessun SDK di statistiche d'uso",
      'Health Connect resta la fonte di riferimento'
    ]
  },
  intro: {
    eyebrow: 'Pensata per le persone, non per i profili',
    title: 'I dati sulla salute dovrebbero essere utili senza finire nel database di qualcun altro.',
    text:
      "OpenVitals legge i dati compatibili di Health Connect, li trasforma in viste giornaliere chiare e schermate di dettaglio, e lascia il controllo sul dispositivo. Sei tu a decidere quali autorizzazioni concedere e quando viene scritto qualcosa."
  },
  privacy: {
    eyebrow: 'Il nostro approccio alla privacy',
    title: 'Nessun account. Nessun feed. Nessun commercio di dati dietro le quinte.',
    text:
      "L'app Android è progettata attorno ad azioni locali ed esplicite. Legge Health Connect, salva le sue preferenze sul dispositivo e scrive dati sulla salute solo dopo che salvi, importi, registri, modifichi o elimini qualcosa.",
    link: 'Leggi i dettagli sulla privacy',
    detailsLabel: 'Dettagli sulla privacy',
    items: [
      {
        title: 'In locale per impostazione predefinita',
        text: "La dashboard dell'app non ha bisogno di alcun server di OpenVitals."
      },
      {
        title: 'Accesso concesso da te',
        text: 'Le autorizzazioni di Health Connect restano visibili e le concedi tu, consapevolmente.'
      },
      {
        title: 'Open source',
        text: "L'app Android e la documentazione sono disponibili su GitHub."
      }
    ]
  },
  devices: {
    eyebrow: 'Dispositivi indossabili',
    title: 'Funziona con il tuo orologio.',
    text:
      "Abbina orologi Garmin, Wear OS e Huawei e la bilancia Xiaomi in OpenWatch, dello stesso progetto, o collega qualsiasi altro dispositivo indossabile tramite Gadgetbridge o l'app ufficiale del produttore. Tutto confluisce in Health Connect e OpenVitals lo riunisce in un'unica dashboard privata.",
    link: 'Come funziona la sincronizzazione con Health Connect',
    listLabel: 'Orologi e sensori supportati',
    points: [
      {
        title: 'Qualsiasi indossabile che scriva in Health Connect',
        text: "Che usi OpenWatch, Gadgetbridge o l'app ufficiale del produttore, se l'app abbinata sincronizza con Health Connect, OpenVitals vede i dati. Con OpenWatch sul telefono, le due app condividono un solo profilo corporeo e la dashboard mostra il tuo orologio con la batteria e un pulsante per sincronizzare."
      },
      {
        title: 'Sonno, frequenza cardiaca, passi e allenamenti',
        text: 'Tutte le metriche del tuo indossabile arrivano in Health Connect: fasi del sonno, frequenza cardiaca, HRV, passi e allenamenti compaiono in una dashboard chiara.'
      },
      {
        title: 'Sensori in tempo reale tramite OpenWatch',
        text: "Le fasce cardio, i sensori di velocità, cadenza e potenza di una bici e i foot pod per la corsa si associano in OpenWatch e danno dati in tempo reale a OpenVitals mentre registri un allenamento, come il battito del tuo orologio."
      }
    ]
  },
  features: {
    eyebrow: 'Cosa fa',
    title: 'Vedere, importare, registrare, annotare e capire. Tutto sul telefono.',
    cards: [
      {
        title: 'Tutte le metriche in un unico posto',
        text: "Attività, sonno, cuore, corpo, idratazione, nutrizione, ciclo e farmaci in un'unica dashboard giornaliera. Tendenze, statistiche e schermate di dettaglio sono a un tocco di distanza quando vuoi capire cosa è cambiato. Ogni riquadro va da piccolo a grande, e passi, bevande e sonno disegnano un grafico quando hanno spazio.",
        accent: '#0f766e'
      },
      {
        title: 'Importa quello che hai già',
        text: 'Aggiungi le esportazioni di Apple Health e i file FIT, GPX, KML/KMZ, TCX e CSV, uno alla volta o per cartelle intere. Un CSV può contenere le pesate di una bilancia, le notti di un\'app per il sonno, un diario della pressione, un foglio con i tuoi pasti, un elenco di alimenti o gli allenamenti che hai esportato. Lo storico che hai costruito altrove ti segue.',
        accent: '#2f6f9f'
      },
      {
        title: 'Registra attività e allenamenti',
        text: "Percorsi GPS su mappe offline che ruotano e ti seguono, indicazioni svolta per svolta di CoMaps in tempo reale con il percorso pianificato sulla mappa, sensori BLE di frequenza cardiaca, cadenza e potenza, annunci vocali, giri e conteggio delle ripetizioni. Una camminata, una corsa o un'uscita in bici con GPS può mettersi in pausa e riprendere da sola. Una registrazione può avere un obiettivo: un tempo, una distanza, un ritmo, intervalli, una zona di frequenza cardiaca o un consumo di energia. Piani di allenamento creati una volta e seguiti come sessioni guidate, con serie, peso e riposo per ogni esercizio, ripetizioni contate dal telefono e conto alla rovescia dei riposi. I percorsi importati e registrati ricevono l'altitudine corretta dai riquadri di elevazione salvati sul telefono. Qualsiasi allenamento si può esportare, senza il percorso, in TCX, FIT o CSV. Viene scritto in Health Connect solo quando salvi.",
        accent: '#d95c3f'
      },
      {
        title: 'Funziona con il tuo orologio',
        text: "Gli orologi Garmin, Wear OS e Huawei e la bilancia Xiaomi si sincronizzano tramite OpenWatch, dello stesso progetto; qualsiasi altro dispositivo indossabile tramite Gadgetbridge o l'app del produttore. Tutto arriva in Health Connect e in un'unica dashboard. Con OpenWatch sul telefono, le due app condividono un solo profilo corporeo e l'obiettivo giornaliero d'acqua, la dashboard mostra la batteria del tuo orologio con un pulsante per sincronizzare, una registrazione può usare il battito dell'orologio e una corsa registrata su un orologio Wear OS mostra la sua dinamica di corsa.",
        accent: '#a07b00'
      },
      {
        title: 'Annota i valori che conosci solo tu',
        text: 'L\'intera pesata di una bilancia impedenziometrica, dal peso e grasso corporeo all\'acqua corporea, altezza, pressione sanguigna con il contesto della misurazione, le mattine confrontate con le sere e le categorie della linea guida che scegli (ACC/AHA, ESH, ESC o ISH), HRV, glucosio nel sangue, VO2 max, pasti, bevande, alimenti che definisci una volta con i loro nutrienti e registri per porzione, totali giornalieri di qualsiasi nutriente inseriti direttamente, una notte di sonno o un pisolino, e minuti di consapevolezza. Inserimento manuale rapido, con promemoria e widget per la schermata Home.',
        accent: '#1f9d55'
      },
      {
        title: 'Un report che il tuo medico può tenere in mano',
        text: "Scegli le metriche e un intervallo di tempo, e l'app crea un PDF sul tuo telefono: grafici, statistiche e sezioni cliniche per pressione sanguigna, glucosio nel sangue, allenamenti, sonno, tracciamento del ciclo e farmaci. Ogni nutriente che registri, dalle fibre al selenio, può avere un suo grafico. Condividilo o salvalo: non viene caricato nulla.",
        accent: '#4f5d9e'
      },
      {
        title: 'Un tracciamento del ciclo che resta tuo',
        text: "Un diario del giorno per sanguinamento, dolore, umore, energia, sintomi, note e test, da compilare una voce alla volta. La finestra prevista per le prossime mestruazioni si basa sul tuo storico, uno schema della pillola anticoncezionale ti ricorda i giorni di assunzione, e Health Connect conserva i suoi dati mentre il diario resta sul telefono, protetto da un'autorizzazione tutta sua.",
        accent: '#b03a5b'
      },
      {
        title: 'Farmaci secondo il tuo programma',
        text: 'Programmi per ogni giorno, alcuni giorni della settimana, ogni tot giorni o al bisogno. Con il promemoria di ogni dose la segni come assunta, la salti o te la fai ricordare tra 10 minuti, e il registro delle dosi mostra conteggi e un grafico. L\'app può contare quanto ti resta in casa, e il promemoria dice quando è ora di ricomprare. Per una vitamina o un integratore puoi indicare cosa contiene una compressa, e ogni dose assunta lo aggiunge alla tua nutrizione. Mentre scrivi, i nomi dei farmaci vengono proposti da registri pubblici e, da Android 14, un farmaco è anche nella tua cartella clinica.',
        accent: '#a3459a'
      },
      {
        title: 'Indicatori calcolati sul tuo telefono',
        text: 'Punteggi del sonno, Energia corporea e Prontezza giornaliera vengono calcolati sul dispositivo rispetto alla tua linea di base personale. Energia corporea guarda a come hai dormito (efficienza, tempo di veglia, sonno profondo e REM), non solo a quanto. Nessun cloud legge i tuoi dati per dirti come hai dormito.',
        accent: '#6b5dd3'
      },
      {
        title: 'Una copia locale di Health Connect',
        text: 'OpenVitals conserva una copia dei dati di Health Connect che può leggere, e le schermate leggono quella copia invece di aspettare Health Connect: così si aprono in fretta e il limite di richieste non le svuota più. Quello che salvi o importi entra subito nella copia e arriva a Health Connect alla velocità con cui lo accetta, così anche una grande esportazione di Apple Health arriva in fondo. La copia resta sul tuo telefono, e da Impostazioni, Backup salvi tutto in un unico file cifrato con password che conservi tu.',
        accent: '#52606d'
      }
    ]
  },
  screens: {
    label: 'Schermate di OpenVitals',
    eyebrow: "Uno sguardo all'app",
    title: "Pensata per dare un'occhiata alla giornata e poi approfondire quando serve.",
    items: [
      {
        src: '/images/screens/it/heart-rate-day.png',
        alt: 'OpenVitals: Frequenza cardiaca',
        label: 'Frequenza cardiaca'
      },
      {
        src: '/images/screens/it/log-metrics.png',
        alt: 'OpenVitals: Aggiungi voce',
        label: 'Aggiungi voce'
      },
      {
        src: '/images/screens/it/imports.png',
        alt: 'OpenVitals: Importazione ed esportazione',
        label: 'Importazione ed esportazione'
      },
      {
        src: '/images/screens/it/health-report.png',
        alt: 'OpenVitals: Report sulla salute',
        label: 'Report sulla salute'
      }
    ]
  },
  reviews: {
    label: 'Recensioni su Google Play',
    eyebrow: 'Da Google Play',
    title: 'Cosa dice chi la usa ogni giorno.',
    text: 'Citazioni testuali da recensioni pubbliche sulla scheda Google Play, nella loro lingua originale.',
    link: 'Leggi tutte le recensioni su Google Play',
    trackLabel: 'Carosello delle recensioni, scorri di lato per vederne altre',
    ratingLabel: '{rating} stelle su 5',
    translatedNote: 'Tradotto da Google',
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
    eyebrow: 'Scarica OpenVitals',
    title: 'Installa OpenVitals su Android.',
    text: "Scegli il canale Android più adatto al modo in cui aggiorni le app. OpenVitals è disponibile anche come versioni firmate per chi preferisce scaricarle direttamente dal progetto.",
    moreLabel: "Altre risorse per l'installazione",
    guide: "Guida all'installazione",
    haleFdroid: 'Repository F-Droid di Hale',
    cards: [
      {
        title: 'Google Play',
        text: 'Usa il percorso standard di installazione e aggiornamento di Android.',
        hrefKey: 'playStore',
        badge: '/images/google-play-badge.png',
        alt: 'Disponibile su Google Play'
      },
      {
        title: 'F-Droid',
        text: 'Installala dallo store Android di app libere e open source.',
        hrefKey: 'fdroid',
        badge: '/images/fdroid-badge.svg',
        alt: 'Disponibile su F-Droid'
      },
      {
        title: 'Versioni su GitHub',
        text: 'Scarica gli APK firmati direttamente dal progetto.',
        hrefKey: 'releases',
        badge: '/images/github-releases-badge.svg',
        alt: 'Disponibile su GitHub'
      }
    ]
  },
  support: {
    eyebrow: 'Sostieni il progetto',
    title: 'Aiuta OpenVitals a crescere.',
    text: "Lascia una recensione positiva su Google Play, traduci l'app Android per raggiungere più persone o finanzia lo sviluppo, i test, la documentazione, i rilasci e la manutenzione continui di questo progetto libero e open source.",
    actionsLabel: 'Sostieni OpenVitals',
    review: 'Recensisci su Google Play',
    translate: 'Traduci OpenVitals',
    liberapayAlt: 'Sostieni OpenVitals su Liberapay',
    more: 'Altri modi per sostenerci'
  },
  footer: {
    publisher: 'Pubblicato da Hale MTÜ, associazione senza scopo di lucro.',
    nav: 'Navigazione del piè di pagina',
    documentation: 'Documentazione',
    privacy: 'Privacy',
    source: 'Codice sorgente',
    translate: 'Traduci',
    support: 'Sostieni'
  }
}

export default it
