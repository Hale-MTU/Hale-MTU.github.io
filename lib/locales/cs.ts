import type { Messages } from '../messages'

const cs: Messages = {
  meta: {
    title: 'OpenVitals - Přehled zdraví pro Android, data zůstávají v telefonu',
    description:
      'OpenVitals je aplikace pro Android, ve které data z Health Connect prohlížíte, zapisujete, importujete a lépe jim rozumíte. Data zůstávají v telefonu. Bez účtu, reklam a analytiky.',
    ogDescription:
      'Přehled zdraví pro Android postavený na Health Connect. Data zůstávají v telefonu. Bez účtu, reklam a analytiky.',
    twitterDescription:
      'Nástroje pro zdraví na Androidu, které pracují s daty z Health Connect. Data zůstávají v telefonu. Bez účtu, reklam a analytiky.'
  },
  hale: {
    eyebrow: 'Bezplatné offline zdravotní aplikace pro Android',
    title: 'Vaše zdravotní data ve vašem telefonu a nikde jinde.',
    text: 'Hale MTÜ je neziskový spolek, který stojí za aplikacemi OpenVitals, OpenWatch a OpenBridge. Aplikace jsou bez účtů, bez reklam, bez analytiky a bez cloudu.',
    appsLabel: 'Aplikace',
    apps: {
      openvitals: { text: 'Přehled. Čte vaše záznamy z Health Connect a převádí je na denní přehled; importuje, zaznamenává a eviduje, vše v telefonu.', link: 'O aplikaci OpenVitals' },
      openwatch: { text: 'Zařízení. Páruje hodinky Garmin, Wear OS a Huawei, váhu Xiaomi, tlakoměry Omron a standardní zdravotní přístroje s Bluetooth a kopíruje, co zaznamenají, do Health Connect.', link: 'O aplikaci OpenWatch' },
      openbridge: { text: 'Cesta ven. Volitelná aplikace, která předává data sdílená aplikací OpenVitals online službám. Stahuje také offline mapy pro OpenVitals. V rané fázi.', link: 'O aplikaci OpenBridge' }
    },
    metaTitle: 'Hale - Bezplatné offline zdravotní aplikace pro Android',
    metaDescription: 'Hale MTÜ je neziskový spolek, který stojí za aplikacemi OpenVitals, OpenWatch a OpenBridge: bezplatné zdravotní aplikace pro Android s otevřeným zdrojovým kódem, bez účtů, reklam a cloudu.',
    principlesTitle: 'Co mají všechny tři aplikace společné',
    principles: [
      { title: 'Žádný účet, žádný cloud Hale', text: 'Nikde se neregistrujete a neexistuje žádný server Hale. Vaše záznamy zůstávají v Health Connect v Androidu, dokud je sami nepředáte dál.' },
      { title: 'V aplikacích žádné reklamy ani analytika', text: 'Žádná aplikace neobsahuje sledovací SDK a nikdo nepodniká s vašimi daty.' },
      { title: 'Svobodný a otevřený software', text: 'Každá aplikace je svobodný software pod licencí AGPL-3.0-or-later se zdrojovým kódem na GitHubu.' },
      { title: 'Provozuje je neziskový spolek', text: 'Hale MTÜ je neziskový spolek. Jeho příjmy slouží jen jeho cílům a nikdy se nerozdělují.' }
    ],
    aboutTitle: 'O Hale',
    aboutText: 'Hale je staré anglické slovo pro zdravý, jako v „hale and hearty“. Spolek vydává aplikace a pečuje o jejich kód a komunitu. Pište na hello@hale.ngo.'
  },
  openwatch: {
    metaTitle: 'OpenWatch - Hodinky a váha pro Health Connect',
    metaDescription: 'OpenWatch páruje hodinky Garmin, Wear OS a Huawei, váhu Xiaomi a tlakoměry Omron přes Bluetooth a kopíruje, co zaznamenají, do Health Connect. Bez účtu, bez serveru, bez oprávnění k internetu.',
    eyebrow: 'Hodinky a váha pro Health Connect',
    lede: 'OpenWatch páruje vaše hodinky a váhu přes Bluetooth, kopíruje jejich záznamy do Health Connect a spravuje je. Bez účtu, bez serveru, bez oprávnění k internetu.',
    devicesTitle: 'Podporovaná zařízení',
    devices: [
      { title: 'Hodinky Garmin', text: 'Aktivity, spánek a wellness synchronizované vlastním protokolem Garmin přes Bluetooth, k tomu oznámení, ovládání hudby, počasí, kalendář, budíky a hledání hodinek.' },
      { title: 'Hodinky Wear OS', text: 'Aplikace OpenWatch v hodinkách zaznamenává tep, kroky a patra, tréninky s GPS, cílem, tepovými zónami a měřením zotavení tepu, plavání v bazénu a v noci variabilitu srdeční frekvence a na hodinkách Samsung i SpO2 a teplotu kůže. Z pohybových senzorů vypočítá dynamiku běhu, u plavání délky a záběry a u silového tréninku série a opakování. Na zápěstí zapíšete vodu, hmotnost nebo krevní tlak, jednorázově změříte tep nebo HRV a vše synchronizujete klepnutím nebo podle plánu, každou noc s odhadem spánku.' },
      { title: 'Náramky Huawei a Honor', text: 'Přes vlastní protokol Bluetooth od Huawei, bez aplikace a účtu Huawei: kroky, tep, okysličení krve, spánek s fázemi, HRV a tréninky s trasou se synchronizují do Health Connect, k tomu oznámení a hovory telefonu, ovládání hudby, počasí, kalendář, budíky, ciferníky, spoušť fotoaparátu a GPS telefonu pro tréninky. Vyzkoušeno s HUAWEI Band 11. Novinka v OpenWatch 0.10.0.' },
      { title: 'Váha Xiaomi S400', text: 'Každé vážení se uloží do Health Connect hned, ať je aplikace otevřená, nebo zavřená. Tělesný tuk, svalovou hmotu a vodu odhaduje telefon.' },
      { title: 'Tlakoměry Omron', text: 'X2+ Connect a M2+ Connect, čtené vlastním protokolem Omronu. Každé měření se i s pulzem uloží do Health Connect krátce po pořízení, ať je aplikace otevřená, nebo zavřená. Novinka v OpenWatch 0.9.0.' },
      { title: 'Standardní zařízení Bluetooth', text: 'Hrudní pásy, váhy, tlakoměry a glukometry se standardními zdravotními profily Bluetooth: jejich naměřené hodnoty putují do Health Connect. Od OpenWatch 0.12.0 také senzory rychlosti, kadence a výkonu na kolo a běžecké nožní senzory pro trénink, který zaznamenáváte v OpenVitals.' },
      { title: 'AirPods a Beats přes LibrePods', text: 'Tep, který AirPods Pro 3 měří a LibrePods zapisuje do Health Connect, se čte zpět jako živý tep pro trénink zaznamenávaný v OpenVitals. OpenWatch se ke sluchátkům nepřipojuje a nic nezapisuje. Novinka v OpenWatch 0.11.0.' }
    ],
    privacyTitle: 'Kam jdou vaše data',
    privacy: [
      { title: 'Bez oprávnění k internetu', text: 'Aplikace v telefonu se k internetu nedostane. Vše putuje přes Bluetooth mezi zařízením a telefonem.' },
      { title: 'Do Health Connect', text: 'Co zařízení zaznamená, skončí v úložišti zdravotních dat Androidu, odkud to může číst OpenVitals a každá aplikace, které to povolíte.' },
      { title: 'Zbytek zůstává v telefonu', text: 'Měření, která Health Connect neumí uložit, například stres nebo Body Battery, zůstávají ve vlastní databázi OpenWatch.' }
    ],
    pairText: 'OpenWatch je odkud data přicházejí; OpenVitals je kde se na ně díváte.'
  },
  openbridge: {
    metaTitle: 'OpenBridge - Předávání dat z OpenVitals online službám',
    metaDescription: 'OpenBridge je volitelná aplikace pro Android, která čte data sdílená aplikací OpenVitals, může je předávat online službám a stahuje pro OpenVitals offline mapy. V rané fázi.',
    eyebrow: 'Volitelná, v rané fázi',
    lede: 'OpenVitals se k internetu nikdy nepřipojí. OpenBridge je samostatná aplikace, která to umí: čte jen to, co OpenVitals dovolíte sdílet, a může to předat online službám. Stahuje také offline mapy pro OpenVitals.',
    maps: {
      title: 'Offline mapy pro OpenVitals',
      text: 'OpenVitals kreslí vaše trasy na offline mapy, ale stáhnout je neumí. OpenBridge je stáhne přímo v telefonu a předá je aplikaci OpenVitals.',
      cards: [
        { title: 'Vyberte si oblast', text: 'Zvolte světadíl, pak zemi nebo její část a uvidíte, jak je mapa velká a kdy vznikla. Stáhněte ji a odešlete do OpenVitals, která ji naimportuje na pozadí.' },
        { title: 'I s výškovými dlaždicemi', text: 'S mapou se mohou stáhnout i výškové dlaždice dané oblasti. OpenVitals podle nich opravuje nadmořskou výšku vašich tras. U velmi rozsáhlých oblastí se nestahují.' },
        { title: 'Velké mapy a aktualizace', text: 'Velké země jsou rozdělené i na regiony a u velké mapy OpenBridge předem řekne, jak dlouho stahování potrvá. Běží na pozadí a po přerušení pokračuje tam, kde skončilo. Když existuje novější mapa, OpenBridge ji nabídne.' }
      ]
    },
    satellites: {
      title: 'Satelitní data pro hodinky Huawei',
      text: 'Hodinky Huawei s GPS určí polohu během několika sekund, když jim telefon předá dráhy družic. OpenWatch nemá přístup k internetu, a proto o ně požádá OpenBridge. Funkce je experimentální, vypnutá, dokud ji nezapnete, a vyžaduje OpenBridge 0.3.0 a OpenWatch 0.12.0 nebo novější.',
      cards: [
        { title: 'Aktuální dráhy z veřejných dat', text: 'Vycházejí z toho, co vysílají družice GPS, GLONASS, Galileo a BeiDou a co zveřejňuje BKG, německý spolkový úřad pro kartografii a geodézii. Stahují se jen tehdy, když o ně hodinky požádají, nejvýše jednou za 15 minut.' },
        { title: 'Předpověděné dráhy od Huawei', text: 'Druhý přepínač přidá dráhy na příští dny, o které hodinky také žádají a které vytváří jen Huawei. Stahují se ze serverů Huawei, bez účtu Huawei.' },
        { title: 'Kontrola před odesláním', text: 'Chybná satelitní data už hodinky poškodila, proto se kontroluje každá družice. Ta, která není na svém místě, se vynechá, a v případě pochybností hodinky nedostanou nic.' }
      ]
    },
    stepsTitle: 'Jak získává data',
    steps: [
      'V nastavení OpenVitals zapněte sdílení s jinými aplikacemi. Ve výchozím stavu je vypnuté.',
      'V OpenBridge požádejte o skupiny, které chcete sdílet. Android se zeptá jednou na každou z jedenácti skupin a odpověď můžete později změnit v jeho nastavení.',
      'Načtěte jednu skupinu nebo všechny: denní souhrny za poslední týden, vzorky za poslední den, záznamy aktivit a trasy za poslední měsíc.'
    ],
    privacyTitle: 'Kam jdou vaše data',
    privacy: [
      { title: 'Nic se neodesílá samo', text: 'Zdravotní data opustí telefon, až když připojíte službu a klepnete na odeslání. Zatím není připojena žádná služba.' },
      { title: 'Stahování bez zdravotních dat', text: 'Servery vidí, který soubor telefon stahuje, jeho IP adresu a verzi aplikace. Zdravotní data ani trasy se jim neposílají.' },
      { title: 'Bez účtu, bez serveru Hale', text: 'Mapy pocházejí z veřejného zrcadla map Mapsforge, satelitní data z BKG a od Huawei jen tehdy, když to zapnete.' }
    ],
    statusTitle: 'Kde to stojí',
    statusText: 'Zatím není připojena žádná online služba. Čtení sdílených dat vyžaduje OpenVitals 2.18.0 nebo novější, mapy verzi 2.22.3 nebo novější. Satelitní data jsou experimentální a vyžadují OpenBridge 0.3.0 a OpenWatch 0.12.0 nebo novější. Vývoj můžete sledovat na GitHubu.'
  },
  websitePrivacy: {
    metaDescription: 'Co hale.ngo shromažďuje při vaší návštěvě: statistiky bez cookies, cookie s jazykem a záznamy hostingu.',
    title: 'Soukromí na webu',
    intro: 'Tyto informace se týkají webu hale.ngo, ne aplikací. Aplikace neobsahují žádnou analytiku.',
    appsIntro: 'Každá aplikace má vlastní zásady ochrany soukromí:',
    sections: [
      {
        title: 'Kdo je správcem',
        text: [
          'Mittetulundusühing Hale (Hale MTÜ), neziskový spolek registrovaný v Estonsku, registrační číslo 80677610. Kontakt: hello@hale.ngo.'
        ]
      },
      {
        title: 'Statistiky webu',
        text: [
          'K měření návštěvnosti používáme službu Plausible Analytics, která tyto údaje zpracovává naším jménem. Zaznamenává zobrazenou stránku, web nebo kampaň, odkud jste přišli, váš prohlížeč, operační systém a typ zařízení, přibližnou polohu (zemi, region a město), čas návštěvy, jak daleko stránku posunete a jak dlouho na ní zůstanete. Zaznamenává také kliknutí na odkazy na jiné weby a stahování souborů.',
          'Plausible nepoužívá cookies a nic neukládá do vašeho zařízení. Z vaší IP adresy a údajů o prohlížeči (User-Agent) zjišťuje polohu a typ zařízení a vytváří identifikátor, který odlišuje jednotlivé návštěvy. Identifikátor závisí na náhodné hodnotě, která se každých 24 hodin maže. Plausible neukládá vaši IP adresu ani úplný User-Agent.',
          'Některé adresy, například hale.ngo/, vás přesměrují na jinou stránku webu. Do odkazu se přitom nakrátko přidá adresa stránky, ze které jste přišli, bez parametrů vyhledávání, abychom mohli měřit, odkud návštěvy přicházejí. Nová stránka ji z adresního řádku odstraní.'
        ]
      },
      {
        title: 'Proč statistiky používáme',
        text: [
          'Pomáhají nám pochopit, jak lidé web nacházejí a používají, a zlepšovat ho. Právním základem je náš oprávněný zájem na tomto účelu (čl. 6 odst. 1 písm. f) GDPR).'
        ]
      },
      {
        title: 'Kde a jak dlouho statistiky uchováváme',
        text: [
          'Plausible ukládá údaje o návštěvnících v EU. Statistiky uchováváme po dobu, po kterou Plausible používáme, pokud je nesmažeme dříve.'
        ],
        link: { hrefKey: 'plausible', label: 'Zásady Plausible pro práci s daty' }
      },
      {
        title: 'Cookie s jazykem',
        text: [
          'Když otevřete stránku, web uloží její jazyk do cookie NEXT_LOCALE až na jeden rok, aby se hale.ngo/ příště otevřelo v tomto jazyce. Ke statistikám se nepoužívá a můžete ji smazat v prohlížeči.'
        ]
      },
      {
        title: 'Hosting a tlačítko pro příspěvky',
        text: [
          'Web běží na GitHub Pages. GitHub z bezpečnostních důvodů zaznamenává IP adresy návštěvníků a může je zpracovávat mimo EU. Právním základem je náš oprávněný zájem na bezpečném a funkčním webu (čl. 6 odst. 1 písm. f) GDPR).',
          'Obrázek tlačítka pro příspěvky na stránce OpenVitals se načítá z liberapay.com, takže Liberapay při jeho načtení získá vaši IP adresu.'
        ],
        link: { hrefKey: 'github', label: 'Prohlášení GitHubu o ochraně soukromí' }
      },
      {
        title: 'Vaše práva',
        text: [
          'Můžete nás požádat o přístup ke svým osobním údajům, jejich opravu, výmaz nebo omezení zpracování. Můžete také vznést námitku proti jejich zpracování. Napište na hello@hale.ngo. Možná nedokážeme určit, které statistiky se týkají vás, protože Plausible nevytváří žádný trvalý identifikátor.',
          'Můžete také podat stížnost u svého úřadu pro ochranu osobních údajů. V Estonsku je to Inspektorát pro ochranu údajů.'
        ],
        link: { hrefKey: 'authority', label: 'Estonský Inspektorát pro ochranu údajů' }
      }
    ],
    updated: 'Naposledy aktualizováno:'
  },
  banner: {
    text: 'Zdravotní aplikace Hale jsou zdarma pro všechny.',
    link: 'Přispějte na bezplatné zdravotní aplikace.'
  },
  donate: {
    metaDescription: 'Proč Hale žádá o příspěvky a co by ten váš podpořil.',
    title: 'Proč žádáme o příspěvky',
    why: [
      'Kdybychom seděli naproti vám u stolu, začali bychom takto: aplikace Hale jsou zdarma a chceme, aby zdarma zůstaly pro všechny. Nejsou v nich reklamy a na vašich datech nevyděláváme.',
      'Provoz spolku přesto něco stojí. Podle našeho dosavadního veřejného účetnictví pocházejí všechny příjmy z příspěvků. V září a říjnu 2026 jsme utratili víc, než jsme dostali.',
      'Aplikace můžete používat, aniž byste přispěli. Pokud vám ale pomáhají a můžete postrádat 5 €, pomůžete nám zaplatit další účet. Děkujeme.'
    ],
    button: 'Přispět přes Liberapay',
    supportTitle: 'Co by váš příspěvek podpořil',
    supportText: 'Všechny příspěvky jdou do společného rozpočtu, ať jsou jakkoli velké. Pomáhají platit to, co k provozu Hale potřebujeme, například e-mail, úložiště souborů a poplatky obchodům s aplikacemi.',
    plansIntro: 'Až bude příspěvků víc, chceme také:',
    plans: [
      'vybudovat vlastní infrastrukturu pro CI, automatický systém, který naše aplikace sestavuje a testuje',
      'koupit zařízení s iOS pro vývoj a testování, abychom mohli aplikaci vydat v ekosystému Apple',
      'odměňovat přispěvatele',
      'zaplatit ochrannou známku'
    ],
    accountsText: 'Na Liberapay si můžete zvolit vlastní částku. Každý měsíc ve veřejném účetnictví zveřejňujeme, kolik jsme dostali a utratili.',
    reports: 'Zobrazit měsíční přehledy a data'
  },
  nav: {
    primary: 'Hlavní navigace',
    docs: 'Dokumentace',
    blog: 'Blog',
    donate: 'Pro dárce',
    menu: 'Nabídka',
    closeMenu: 'Zavřít nabídku',
    install: 'Instalace',
    home: 'Domovská stránka Hale',
    language: 'Jazyk'
  },
  hero: {
    eyebrow: 'Nástroje pro zdraví na Androidu, data v telefonu',
    lede:
      'Soukromý přehled dat z Health Connect. Prohlížejte, zapisujte a importujte svá zdravotní data a lépe jim rozumějte. Bez účtu, reklam, analytiky i bez cloudu OpenVitals.',
    install: 'Nainstalovat na Android',
    docs: 'Přečíst dokumentaci',
    actionsLabel: 'Akce OpenVitals'
  },
  proof: {
    label: 'Záruky soukromí OpenVitals',
    points: [
      'Žádný účet v cloudu OpenVitals',
      'Aplikace nemá oprávnění k internetu',
      'Žádné reklamy ani analytické SDK',
      'Hlavním zdrojem dat zůstává Health Connect'
    ]
  },
  intro: {
    eyebrow: 'Pro lidi, ne pro profily',
    title: 'Zdravotní data mají být užitečná, aniž by skončila v cizí databázi.',
    text:
      'OpenVitals čte podporované záznamy z Health Connect, převádí je na přehledné denní souhrny a podrobné obrazovky a kontrolu nechává u vás v zařízení. Vy rozhodujete, jaká oprávnění udělíte a kdy se cokoli zapíše.'
  },
  privacy: {
    eyebrow: 'Postoj k soukromí',
    title: 'Žádný účet. Žádná sociální síť. Žádný obchod s daty v pozadí.',
    text:
      'Aplikace pro Android pracuje přímo v telefonu a vždy je jasné, co dělá. Čte Health Connect, nastavení aplikace ukládá v zařízení a zdravotní záznamy zapisuje jen tehdy, když něco uložíte, importujete, zaznamenáte, upravíte nebo smažete.',
    link: 'Projít podrobnosti o soukromí',
    detailsLabel: 'Podrobnosti o soukromí',
    items: [
      {
        title: 'Standardně v zařízení',
        text: 'Přehled v aplikaci nepotřebuje žádný server OpenVitals.'
      },
      {
        title: 'Přístup jen s vaším svolením',
        text: 'Oprávnění pro Health Connect jsou vždy vidět a udělujete je vědomě.'
      },
      {
        title: 'Otevřený zdrojový kód',
        text: 'Aplikace pro Android i dokumentace jsou k dispozici na GitHubu.'
      }
    ]
  },
  devices: {
    eyebrow: 'Nositelná zařízení',
    title: 'Funguje s vašimi hodinkami.',
    text:
      'Spárujte hodinky Garmin, Wear OS a Huawei a váhu Xiaomi v OpenWatch ze stejného projektu, nebo připojte jakékoli jiné nositelné zařízení přes Gadgetbridge či oficiální aplikaci výrobce. Vše putuje do Health Connect a OpenVitals to spojí do jednoho soukromého přehledu.',
    link: 'Jak funguje synchronizace s Health Connect',
    listLabel: 'Podpora hodinek a senzorů',
    points: [
      {
        title: 'Jakékoli zařízení, které zapisuje do Health Connect',
        text: 'Ať zařízení používá OpenWatch, Gadgetbridge, nebo oficiální aplikaci výrobce: když doprovodná aplikace synchronizuje do Health Connect, OpenVitals data uvidí. S OpenWatch v telefonu mají obě aplikace jeden tělesný profil a přehled ukazuje vaše hodinky s baterií a tlačítkem pro synchronizaci.'
      },
      {
        title: 'Spánek, srdeční tep, kroky a tréninky',
        text: 'Všechny metriky z vašeho zařízení končí v Health Connect: fáze spánku, srdeční tep, HRV, kroky a tréninky uvidíte v jednom srozumitelném přehledu.'
      },
      {
        title: 'Senzory v reálném čase přes OpenWatch',
        text: 'Hrudní pásy, senzory rychlosti, kadence a výkonu na kolo a běžecké nožní senzory se párují v OpenWatch a posílají do OpenVitals data v reálném čase, když zaznamenáváte trénink, stejně jako tep z vašich hodinek.'
      }
    ]
  },
  features: {
    eyebrow: 'Co aplikace umí',
    title: 'Zobrazit, importovat, zaznamenat, zapsat a pochopit. Vše v telefonu.',
    cards: [
      {
        title: 'Všechny metriky na jednom místě',
        text: 'Aktivita, spánek, srdce, tělo, hydratace, výživa, cyklus a léky v jednom denním přehledu. Trendy, statistiky a podrobné obrazovky máte o klepnutí dál, když chcete vědět, co se změnilo. Každou dlaždici lze nastavit od malé po velkou a kroky, nápoje a spánek při dostatku místa kreslí graf.',
        accent: '#0f766e'
      },
      {
        title: 'Importujte, co už máte',
        text: 'Přeneste si exporty z Apple Health a soubory FIT, GPX, KML/KMZ, TCX a CSV, po jednom nebo celé složky. CSV může obsahovat vážení z váhy, noci ze spánkové aplikace, deník krevního tlaku, tabulku jídel, seznam potravin nebo exportované tréninky. Historie, kterou jste nasbírali jinde, jde s vámi.',
        accent: '#2f6f9f'
      },
      {
        title: 'Zaznamenávejte aktivity a tréninky',
        text: 'Trasy GPS na offline mapách, které se otáčejí a sledují vaši polohu, navigace CoMaps v reálném čase s pokyny k odbočení a plánovanou trasou na mapě, senzory tepu, kadence a výkonu přes BLE, hlasová hlášení, kola a počítání opakování. Chůze, běh nebo jízda na kole s GPS se může sama pozastavit a znovu spustit. Záznam může mít cíl: čas, vzdálenost, tempo, intervaly, tepovou zónu nebo energii. Tréninkové plány vytvoříte jednou a pak je spouštíte jako řízené tréninky: série, váha a odpočinek u každého cviku, opakování počítá telefon a odpočinek se sám odpočítává. Importovaným i zaznamenaným trasám se opraví nadmořská výška podle výškových dlaždic uložených v telefonu. Každý trénink lze exportovat bez trasy jako TCX, FIT nebo CSV. Do Health Connect se zapíše, až když ho uložíte.',
        accent: '#d95c3f'
      },
      {
        title: 'Funguje s vašimi hodinkami',
        text: 'Hodinky Garmin a Wear OS a váha Xiaomi se synchronizují přes OpenWatch ze stejného projektu, jakékoli jiné nositelné zařízení přes Gadgetbridge nebo aplikaci výrobce. Vše končí v Health Connect a v jednom společném přehledu. S OpenWatch v telefonu mají obě aplikace jeden tělesný profil a denní cíl pitného režimu, přehled ukazuje baterii hodinek s tlačítkem pro synchronizaci, záznam může využít tep z hodinek a u běhu zaznamenaného na hodinkách Wear OS uvidíte dynamiku běhu.',
        accent: '#a07b00'
      },
      {
        title: 'Zapisujte hodnoty, které znáte jen vy',
        text: 'Celé vážení na analytické váze, od hmotnosti a tělesného tuku po tělesnou vodu, výška, krevní tlak s okolnostmi měření, porovnáním rána s večerem a kategoriemi podle doporučení, které si vyberete (ACC/AHA, ESH, ESC nebo ISH), HRV, glykémie, VO2 max, jídla, nápoje, potraviny, které jednou zadáte i s živinami a pak zapisujete po porcích, denní součty libovolné živiny zadané přímo, noc spánku nebo zdřímnutí a minuty všímavosti. Rychlé ruční zadávání s připomínkami a widgety na domovské obrazovce.',
        accent: '#1f9d55'
      },
      {
        title: 'Zdravotní zpráva, kterou dáte lékaři do ruky',
        text: 'Vyberte metriky a období a aplikace vytvoří PDF přímo v telefonu: grafy, statistiky a klinické oddíly pro krevní tlak, glykémii, tréninky, spánek, sledování cyklu a léky. Každá živina, kterou zapisujete, od vlákniny po selen, může mít vlastní graf. Sdílejte ho, nebo uložte; nic se nikam nenahrává.',
        accent: '#4f5d9e'
      },
      {
        title: 'Sledování cyklu, které zůstává jen vaše',
        text: 'Denní záznam krvácení, bolesti, nálady, energie, příznaků, poznámek a testů, vždy po jedné věci. Očekávané rozmezí příští menstruace vychází z vaší vlastní historie, schéma antikoncepční pilulky vám ve dny užívání připomene pilulku a Health Connect si nechává své záznamy, zatímco deník zůstává v telefonu, chráněný vlastním oprávněním.',
        accent: '#b03a5b'
      },
      {
        title: 'Léky podle vašeho rozvrhu',
        text: 'Rozvrh na každý den, na vybrané dny v týdnu, jednou za několik dní nebo podle potřeby. U připomenutí každé dávky ji označíte jako užitou, vynecháte, nebo odložíte o 10 minut, a záznam dávek ukáže počty a graf. Aplikace umí počítat, kolik vám doma zbývá, a připomínka řekne, kdy je čas dokoupit. U vitaminu nebo doplňku stravy můžete uvést, co obsahuje jedna tableta, a každá užitá dávka to přičte do vaší výživy. Názvy léků se při psaní nabízejí z veřejných registrů a od Androidu 14 je lék také ve vašich zdravotních záznamech.',
        accent: '#a3459a'
      },
      {
        title: 'Vyhodnocení přímo v telefonu',
        text: 'Skóre spánku, tělesná energie a denní připravenost se počítají přímo v zařízení ve srovnání s vašimi vlastními základními hodnotami. Tělesná energie nehodnotí jen délku spánku, ale i to, jak dobře jste spali: efektivitu, dobu bdění, hluboký spánek a REM. Žádný cloud nečte vaše data, aby vám řekl, jak jste spali.',
        accent: '#6b5dd3'
      },
      {
        title: 'Místní kopie Health Connect',
        text: 'OpenVitals uchovává kopii záznamů Health Connect, které smí číst, a obrazovky čtou tuto kopii místo čekání na Health Connect, takže se otevírají rychle a limit požadavků je už nevyprázdní. Co uložíte nebo importujete, se hned zapíše do kopie a do Health Connect dorazí tak rychle, jak to Health Connect dovolí, takže i velký export z Apple Health doběhne do konce. Kopie zůstává ve vašem telefonu a v Nastavení, Záloha uložíte vše do jednoho souboru šifrovaného heslem, který si necháte u sebe.',
        accent: '#52606d'
      }
    ]
  },
  screens: {
    label: 'Snímky obrazovky OpenVitals',
    eyebrow: 'Ukázky z aplikace',
    title: 'Navrženo tak, abyste dnešek viděli na první pohled a do podrobností šli, když na tom záleží.',
    items: [
      {
        src: '/images/screens/cs/heart-rate-day.png',
        alt: 'OpenVitals: Srdeční tep',
        label: 'Srdeční tep'
      },
      {
        src: '/images/screens/cs/log-metrics.png',
        alt: 'OpenVitals: Přidat záznam',
        label: 'Přidat záznam'
      },
      {
        src: '/images/screens/cs/imports.png',
        alt: 'OpenVitals: Import a export',
        label: 'Import a export'
      },
      {
        src: '/images/screens/cs/health-report.png',
        alt: 'OpenVitals: Zdravotní zpráva',
        label: 'Zdravotní zpráva'
      }
    ]
  },
  reviews: {
    label: 'Recenze z Google Play',
    eyebrow: 'Z Google Play',
    title: 'Co říkají lidé, kteří aplikaci už nějakou dobu používají.',
    text: 'Doslovné citace veřejných recenzí z Google Play v původním jazyce.',
    link: 'Přečíst všechny recenze na Google Play',
    trackLabel: 'Karusel recenzí, další zobrazíte posunutím do strany',
    ratingLabel: '{rating} z 5 hvězdiček',
    translatedNote: 'Přeložil Google',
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
    eyebrow: 'Získejte OpenVitals',
    title: 'Nainstalujte si OpenVitals na Android.',
    text: 'Vyberte si zdroj, který odpovídá tomu, jak aktualizujete aplikace v Androidu. OpenVitals je k dispozici i jako podepsaná vydání pro ty, kdo raději stahují přímo od projektu.',
    moreLabel: 'Další zdroje k instalaci',
    guide: 'Návod k instalaci',
    haleFdroid: 'Repozitář F-Droid od Hale',
    cards: [
      {
        title: 'Google Play',
        text: 'Běžná cesta instalace a aktualizací v Androidu.',
        hrefKey: 'playStore',
        badge: '/images/google-play-badge.png',
        alt: 'Nyní na Google Play'
      },
      {
        title: 'F-Droid',
        text: 'Instalace z obchodu se svobodnými aplikacemi s otevřeným kódem pro Android.',
        hrefKey: 'fdroid',
        badge: '/images/fdroid-badge.svg',
        alt: 'Nyní na F-Droid'
      },
      {
        title: 'Vydání na GitHubu',
        text: 'Stáhněte si podepsané soubory APK přímo od projektu.',
        hrefKey: 'releases',
        badge: '/images/github-releases-badge.svg',
        alt: 'Nyní na GitHubu'
      }
    ]
  },
  support: {
    eyebrow: 'Podpořte projekt',
    title: 'Pomozte OpenVitals růst.',
    text: 'Napište kladnou recenzi na Google Play, přeložte aplikaci pro Android, aby ji mohlo používat víc lidí, nebo finančně podpořte průběžný vývoj, testování, dokumentaci, vydávání a údržbu tohoto svobodného projektu s otevřeným kódem.',
    actionsLabel: 'Podpořit OpenVitals',
    review: 'Ohodnotit na Google Play',
    translate: 'Přeložit OpenVitals',
    liberapayAlt: 'Podpořit OpenVitals na Liberapay',
    more: 'Další způsoby podpory'
  },
  footer: {
    publisher: 'Vydává Hale MTÜ, neziskový spolek.',
    nav: 'Navigace v zápatí',
    documentation: 'Dokumentace',
    privacy: 'Soukromí',
    source: 'Zdrojový kód',
    translate: 'Přeložit',
    support: 'Podpořit'
  }
}

export default cs
