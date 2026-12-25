import type { Messages } from '../messages'

const pl: Messages = {
  meta: {
    title: 'OpenVitals - Panel zdrowia na Androida, dane zostają w telefonie',
    description:
      'OpenVitals to aplikacja na Androida do przeglądania, zapisywania, importowania i lepszego rozumienia danych z Health Connect. Dane zostają w telefonie. Bez konta, reklam i analityki.',
    ogDescription:
      'Panel zdrowia na Androida oparty na Health Connect. Dane zostają w telefonie. Bez konta, reklam i analityki.',
    twitterDescription:
      'Narzędzia zdrowotne na Androida dla danych z Health Connect. Dane zostają w telefonie. Bez konta, reklam i analityki.'
  },
  hale: {
    eyebrow: 'Bezpłatne aplikacje zdrowotne offline na Androida',
    title: 'Twoje dane o zdrowiu w Twoim telefonie i nigdzie indziej.',
    text: 'Hale MTÜ to stowarzyszenie non-profit stojące za OpenVitals, OpenWatch i OpenBridge. Aplikacje działają bez kont, bez reklam, bez analityki i bez chmury.',
    appsLabel: 'Aplikacje',
    apps: {
      openvitals: { text: 'Pulpit. Odczytuje Twoje rekordy Health Connect i zamienia je w dzienny widok; importuje, rejestruje i zapisuje, wszystko w telefonie.', link: 'O OpenVitals' },
      openwatch: { text: 'Urządzenia. Paruje zegarki Garmin, Wear OS i Huawei, wagę Xiaomi, ciśnieniomierze Omron oraz standardowe urządzenia zdrowotne Bluetooth i kopiuje ich zapisy do Health Connect.', link: 'O OpenWatch' },
      openbridge: { text: 'Wyjście na zewnątrz. Opcjonalna aplikacja, która przekazuje dane udostępnione przez OpenVitals do usług online. Pobiera też mapy offline dla OpenVitals. Wczesna faza.', link: 'O OpenBridge' }
    },
    metaTitle: 'Hale - Bezpłatne aplikacje zdrowotne offline na Androida',
    metaDescription: 'Hale MTÜ to stowarzyszenie non-profit stojące za OpenVitals, OpenWatch i OpenBridge: bezpłatne aplikacje zdrowotne na Androida z otwartym kodem, bez kont, reklam i chmury.',
    principlesTitle: 'Co łączy trzy aplikacje',
    principles: [
      { title: 'Bez konta, bez chmury Hale', text: 'Nie trzeba się rejestrować i nie ma serwera Hale. Twoje dane zostają w Health Connect na Androidzie, chyba że sam zdecydujesz się je przekazać.' },
      { title: 'Bez reklam i analityki w aplikacjach', text: 'Żadna aplikacja nie zawiera SDK śledzących i nikt nie robi interesów na Twoich danych.' },
      { title: 'Wolne i otwarte oprogramowanie', text: 'Każda aplikacja to wolne oprogramowanie na licencji AGPL-3.0-or-later, z kodem źródłowym na GitHubie.' },
      { title: 'Prowadzone przez stowarzyszenie non-profit', text: 'Hale MTÜ to stowarzyszenie non-profit. Jego przychody służą wyłącznie jego celom i nigdy nie są dzielone.' }
    ],
    aboutTitle: 'O Hale',
    aboutText: 'Hale to stare angielskie słowo oznaczające zdrowy, jak w „hale and hearty”. Stowarzyszenie wydaje aplikacje i dba o ich kod i społeczność. Napisz na hello@hale.ngo.'
  },
  openwatch: {
    metaTitle: 'OpenWatch - Zegarki i waga dla Health Connect',
    metaDescription: 'OpenWatch paruje zegarki Garmin, Wear OS i Huawei, wagę Xiaomi oraz ciśnieniomierze Omron przez Bluetooth i kopiuje ich zapisy do Health Connect. Bez konta, bez serwera, bez uprawnienia do internetu.',
    eyebrow: 'Zegarki i waga dla Health Connect',
    lede: 'OpenWatch paruje Twój zegarek i wagę przez Bluetooth, kopiuje ich zapisy do Health Connect i nimi zarządza. Bez konta, bez serwera, bez uprawnienia do internetu.',
    devicesTitle: 'Obsługiwane urządzenia',
    devices: [
      { title: 'Zegarki Garmin', text: 'Aktywności, sen i samopoczucie synchronizowane własnym protokołem Bluetooth Garmina, a do tego powiadomienia, sterowanie muzyką, pogoda, kalendarz, alarmy i znajdowanie zegarka.' },
      { title: 'Zegarki Wear OS', text: 'Aplikacja OpenWatch na zegarek zapisuje tętno, kroki i piętra, treningi z GPS, celem, strefami tętna i pomiarem regeneracji tętna, pływanie w basenie, a w nocy zmienność rytmu serca, na zegarku Samsung także SpO2 i temperaturę skóry. Z czujników ruchu wylicza dynamikę biegu, długości i ruchy podczas pływania oraz serie i powtórzenia w treningu siłowym. Zapisuj na nadgarstku wodę, wagę lub ciśnienie krwi, mierz doraźnie tętno lub HRV i synchronizuj wszystko jednym dotknięciem lub według harmonogramu, co noc z szacunkiem snu.' },
      { title: 'Opaski Huawei i Honor', text: 'Przez własny protokół Bluetooth Huawei, bez aplikacji i konta Huawei: kroki, tętno, natlenienie krwi, sen z fazami, HRV i treningi z trasą synchronizowane z Health Connect, a do tego powiadomienia i połączenia telefonu, sterowanie muzyką, pogoda, kalendarz, alarmy, tarcze, spust aparatu i GPS telefonu dla treningów. Sprawdzone na HUAWEI Band 11. Nowość w OpenWatch 0.10.0.' },
      { title: 'Waga Xiaomi S400', text: 'Każde ważenie trafia od razu do Health Connect, przy otwartej lub zamkniętej aplikacji. Tkankę tłuszczową, beztłuszczową masę ciała i wodę szacuje telefon.' },
      { title: 'Ciśnieniomierze Omron', text: 'X2+ Connect i M2+ Connect, odczytywane własnym protokołem Omron. Każdy odczyt trafia do Health Connect razem z pulsem wkrótce po jego wykonaniu, przy otwartej lub zamkniętej aplikacji. Nowość w OpenWatch 0.9.0.' },
      { title: 'Standardowe urządzenia Bluetooth', text: 'Pasy do pomiaru tętna, wagi, ciśnieniomierze i glukometry obsługujące standardowe profile zdrowotne Bluetooth: ich odczyty trafiają do Health Connect. Od OpenWatch 0.12.0 także rowerowe czujniki prędkości, kadencji i mocy oraz biegowe czujniki na but, do treningu nagrywanego w OpenVitals.' },
      { title: 'AirPods i Beats przez LibrePods', text: 'Tętno mierzone przez AirPods Pro 3, które LibrePods zapisuje w Health Connect, odczytywane z powrotem jako tętno na żywo dla treningu nagrywanego w OpenVitals. OpenWatch nie łączy się ze słuchawkami i niczego nie zapisuje. Nowość w OpenWatch 0.11.0.' }
    ],
    privacyTitle: 'Dokąd trafiają Twoje dane',
    privacy: [
      { title: 'Bez uprawnienia do internetu', text: 'Aplikacja w telefonie nie ma dostępu do internetu. Wszystko przechodzi przez Bluetooth między urządzeniem a telefonem.' },
      { title: 'Do Health Connect', text: 'To, co zapisze urządzenie, trafia do magazynu danych zdrowotnych Androida, gdzie może to odczytać OpenVitals i każda aplikacja, której na to pozwolisz.' },
      { title: 'Reszta zostaje w telefonie', text: 'Pomiary, których Health Connect nie przechowuje, na przykład stres lub Body Battery, zostają we własnej bazie danych OpenWatch.' }
    ],
    pairText: 'OpenWatch to źródło danych; OpenVitals to miejsce, w którym je oglądasz.'
  },
  openbridge: {
    metaTitle: 'OpenBridge - Przekazywanie danych z OpenVitals do usług online',
    metaDescription: 'OpenBridge to opcjonalna aplikacja na Androida, która odczytuje dane udostępniane przez OpenVitals, może przekazywać je do usług online i pobiera mapy offline dla OpenVitals. Wczesna faza.',
    eyebrow: 'Opcjonalna, wczesna faza',
    lede: 'OpenVitals nigdy nie łączy się z internetem. OpenBridge to osobna aplikacja, która to potrafi: odczytuje tylko to, co pozwolisz udostępnić OpenVitals, i może przekazać to do usług online. Pobiera też mapy offline dla OpenVitals.',
    maps: {
      title: 'Mapy offline dla OpenVitals',
      text: 'OpenVitals rysuje Twoje trasy na mapach offline, ale nie może ich pobrać. OpenBridge pobiera je na telefonie i przekazuje do OpenVitals.',
      cards: [
        { title: 'Wybierz region', text: 'Wybierz kontynent, potem kraj lub jego część, i zobacz, ile zajmuje mapa i kiedy powstała. Pobierz ją i wyślij do OpenVitals, które zaimportuje ją w tle.' },
        { title: 'Z kafelkami wysokościowymi', text: 'Razem z mapą można pobrać kafelki wysokościowe regionu. OpenVitals poprawia na ich podstawie wysokość Twoich tras. Dla bardzo dużych regionów nie są pobierane.' },
        { title: 'Duże mapy i aktualizacje', text: 'Duże kraje są też podzielone na regiony, a przy dużej mapie OpenBridge podaje, ile potrwa pobieranie. Działa ono w tle i po przerwaniu rusza od miejsca, w którym stanęło. Gdy jest nowsza mapa, OpenBridge ją proponuje.' }
      ]
    },
    satellites: {
      title: 'Dane satelitarne dla zegarków Huawei',
      text: 'Zegarek Huawei z GPS znajduje pozycję w kilka sekund, gdy telefon poda mu orbity satelitów. OpenWatch nie ma dostępu do internetu, więc prosi o nie OpenBridge. To funkcja eksperymentalna, wyłączona, dopóki jej nie włączysz, i wymaga OpenBridge 0.3.0 oraz OpenWatch 0.12.0 lub nowszych wersji.',
      cards: [
        { title: 'Bieżące orbity z danych publicznych', text: 'Powstają z tego, co nadają satelity GPS, GLONASS, Galileo i BeiDou, a publikuje BKG, niemiecki federalny urząd kartografii i geodezji. Są pobierane tylko wtedy, gdy zegarek o nie poprosi, najwyżej co 15 minut.' },
        { title: 'Prognozowane orbity od Huawei', text: 'Drugi przełącznik dodaje orbity na najbliższe dni, o które zegarek też prosi, a które tworzy tylko Huawei. Pochodzą z serwerów Huawei, bez konta Huawei.' },
        { title: 'Sprawdzone przed wysłaniem', text: 'Błędne dane satelitarne uszkodziły już zegarki, dlatego każdy satelita jest sprawdzany. Ten, który nie jest na swoim miejscu, zostaje pominięty, a w razie wątpliwości zegarek nie dostaje nic.' }
      ]
    },
    stepsTitle: 'Jak otrzymuje dane',
    steps: [
      'W ustawieniach OpenVitals włącz udostępnianie innym aplikacjom. Domyślnie jest wyłączone.',
      'W OpenBridge poproś o grupy, które chcesz udostępnić. Android zapyta raz o każdą z jedenastu grup, a odpowiedź możesz później zmienić w jego ustawieniach.',
      'Odczytaj jedną grupę lub wszystkie: dzienne sumy z ostatniego tygodnia, próbki z ostatniego dnia, sesje i trasy z ostatniego miesiąca.'
    ],
    privacyTitle: 'Dokąd trafiają Twoje dane',
    privacy: [
      { title: 'Nic nie wysyła się samo', text: 'Dane zdrowotne opuszczają telefon dopiero wtedy, gdy podłączysz usługę i stukniesz przycisk wysyłania. Żadna usługa nie jest jeszcze podłączona.' },
      { title: 'Pobieranie bez danych zdrowotnych', text: 'Serwery widzą, jaki plik pobiera Twój telefon, jego adres IP i wersję aplikacji. Nie są do nich wysyłane dane zdrowotne ani trasy.' },
      { title: 'Bez konta, bez serwera Hale', text: 'Mapy pochodzą z publicznego serwera lustrzanego map Mapsforge, a dane satelitarne z BKG i, tylko jeśli to włączysz, od Huawei.' }
    ],
    statusTitle: 'Na jakim jest etapie',
    statusText: 'Żadna usługa online nie jest jeszcze podłączona. Odczyt udostępnianych danych wymaga OpenVitals 2.18.0 lub nowszej wersji, a mapy 2.22.3 lub nowszej. Dane satelitarne są eksperymentalne i wymagają OpenBridge 0.3.0 oraz OpenWatch 0.12.0 lub nowszych wersji. Śledź prace na GitHubie.'
  },
  websitePrivacy: {
    metaDescription: 'Co hale.ngo zbiera podczas wizyty: statystyki bez plików cookie, plik cookie z językiem i logi hostingu.',
    title: 'Prywatność w witrynie',
    intro: 'Ta informacja dotyczy witryny hale.ngo, a nie aplikacji. Aplikacje nie zawierają analityki.',
    appsIntro: 'Każda aplikacja ma własną politykę prywatności:',
    sections: [
      {
        title: 'Kto jest administratorem',
        text: [
          'Mittetulundusühing Hale (Hale MTÜ), stowarzyszenie non-profit zarejestrowane w Estonii, numer rejestrowy 80677610. Kontakt: hello@hale.ngo.'
        ]
      },
      {
        title: 'Statystyki witryny',
        text: [
          'Do pomiaru odwiedzin używamy usługi Plausible Analytics, która przetwarza te dane w naszym imieniu. Zapisuje ona wyświetlaną stronę, witrynę lub kampanię, z której przychodzisz, Twoją przeglądarkę, system operacyjny i typ urządzenia, przybliżoną lokalizację (kraj, region i miasto), czas wizyty, jak daleko przewijasz stronę i jak długo na niej zostajesz. Zapisuje też kliknięcia linków do innych witryn i pobrania plików.',
          'Plausible nie używa plików cookie i niczego nie zapisuje na Twoim urządzeniu. Na podstawie adresu IP i danych przeglądarki (User-Agent) ustala lokalizację i typ urządzenia oraz tworzy identyfikator, który pozwala odróżniać wizyty. Identyfikator opiera się na losowej wartości usuwanej co 24 godziny. Plausible nie przechowuje Twojego adresu IP ani pełnego User-Agent.',
          'Niektóre adresy, na przykład hale.ngo/, przekierowują na inną stronę witryny. Do linku jest wtedy na chwilę dodawany adres strony, z której przychodzisz, bez parametrów wyszukiwania, abyśmy mogli mierzyć, skąd pochodzą wizyty. Nowa strona usuwa go z paska adresu.'
        ]
      },
      {
        title: 'Dlaczego używamy statystyk',
        text: [
          'Pomagają nam zrozumieć, jak użytkownicy znajdują witrynę i z niej korzystają, oraz ją ulepszać. Podstawą prawną jest nasz prawnie uzasadniony interes w tym zakresie (art. 6 ust. 1 lit. f RODO).'
        ]
      },
      {
        title: 'Gdzie i jak długo przechowujemy statystyki',
        text: [
          'Plausible przechowuje dane odwiedzających w UE. Przechowujemy statystyki tak długo, jak korzystamy z Plausible, chyba że usuniemy je wcześniej.'
        ],
        link: { hrefKey: 'plausible', label: 'Polityka danych Plausible' }
      },
      {
        title: 'Plik cookie z językiem',
        text: [
          'Gdy otwierasz stronę, witryna zapisuje jej język w pliku cookie NEXT_LOCALE na maksymalnie rok, aby następnym razem hale.ngo/ otworzyło się w tym języku. Nie jest on używany do statystyk i możesz go usunąć w przeglądarce.'
        ]
      },
      {
        title: 'Hosting i przycisk wsparcia',
        text: [
          'Witryna jest hostowana w GitHub Pages. GitHub ze względów bezpieczeństwa rejestruje adresy IP odwiedzających i może przetwarzać je poza UE. Podstawą prawną jest nasz prawnie uzasadniony interes w zapewnieniu bezpiecznej i działającej witryny (art. 6 ust. 1 lit. f RODO).',
          'Obraz przycisku wsparcia na stronie OpenVitals jest wczytywany z liberapay.com, więc Liberapay otrzymuje wtedy Twój adres IP.'
        ],
        link: { hrefKey: 'github', label: 'Oświadczenie GitHub o ochronie prywatności' }
      },
      {
        title: 'Twoje prawa',
        text: [
          'Możesz poprosić nas o dostęp do swoich danych osobowych, ich sprostowanie, usunięcie lub ograniczenie przetwarzania. Możesz też wnieść sprzeciw wobec ich przetwarzania. Napisz na hello@hale.ngo. Możemy nie być w stanie ustalić, które statystyki dotyczą Ciebie, ponieważ Plausible nie tworzy trwałego identyfikatora.',
          'Możesz też złożyć skargę do swojego organu ochrony danych. W Estonii jest to Inspekcja Ochrony Danych.'
        ],
        link: { hrefKey: 'authority', label: 'Estońska Inspekcja Ochrony Danych' }
      }
    ],
    updated: 'Ostatnia aktualizacja:'
  },
  banner: {
    text: 'Aplikacje zdrowotne Hale są bezpłatne dla wszystkich.',
    link: 'Przekaż darowiznę na bezpłatne aplikacje zdrowotne.'
  },
  donate: {
    metaDescription: 'Dlaczego Hale prosi o darowizny i co wsparłaby Twoja.',
    title: 'Dlaczego prosimy o darowizny',
    why: [
      'Gdybyśmy siedzieli z Tobą przy jednym stole, zaczęlibyśmy tak: aplikacje Hale są bezpłatne i chcemy, żeby takie pozostały dla wszystkich. Nie ma w nich reklam i nie zarabiamy na Twoich danych.',
      'Prowadzenie stowarzyszenia mimo to kosztuje. Według dotychczas opublikowanych rozliczeń wszystkie przychody pochodzą z darowizn. We wrześniu i październiku 2026 r. wydaliśmy więcej, niż otrzymaliśmy.',
      'Korzystanie z aplikacji nigdy nie wymaga darowizny. Jeśli jednak Ci pomagają i możesz przekazać 5 €, pomożesz nam opłacić kolejny rachunek. Dziękujemy.'
    ],
    button: 'Wpłać przez Liberapay',
    supportTitle: 'Co wsparłaby Twoja darowizna',
    supportText: 'Wszystkie darowizny, niezależnie od kwoty, trafiają do wspólnej puli. Pomagają opłacić to, czego potrzebujemy do prowadzenia Hale, na przykład pocztę e-mail, przechowywanie plików i opłaty za sklepy z aplikacjami.',
    plansIntro: 'Gdy darowizn będzie więcej, chcemy też:',
    plans: [
      'zbudować własną infrastrukturę CI, czyli automatycznego systemu, który kompiluje i testuje nasze aplikacje',
      'kupić urządzenia z iOS do programowania i testów, aby wydać aplikację w ekosystemie Apple',
      'nagradzać osoby współtworzące projekt',
      'opłacić znak towarowy'
    ],
    accountsText: 'W Liberapay możesz samodzielnie wybrać kwotę. Co miesiąc publikujemy w naszych publicznych rozliczeniach, ile otrzymujemy i wydajemy.',
    reports: 'Zobacz miesięczne raporty i dane'
  },
  nav: {
    primary: 'Główna nawigacja',
    docs: 'Dokumentacja',
    blog: 'Blog',
    donate: 'Dla darczyńców',
    menu: 'Menu',
    closeMenu: 'Zamknij menu',
    install: 'Instalacja',
    home: 'Strona główna Hale',
    language: 'Język'
  },
  hero: {
    eyebrow: 'Narzędzia zdrowotne na Androida, dane w telefonie',
    lede:
      'Prywatny panel danych z Health Connect, w którym przeglądasz, zapisujesz, importujesz i lepiej rozumiesz swoje dane zdrowotne. Bez konta, reklam, analityki i bez chmury OpenVitals.',
    install: 'Zainstaluj na Androidzie',
    docs: 'Przeczytaj dokumentację',
    actionsLabel: 'Działania OpenVitals'
  },
  proof: {
    label: 'Gwarancje prywatności OpenVitals',
    points: [
      'Bez konta w chmurze OpenVitals',
      'Aplikacja nie ma uprawnienia do internetu',
      'Bez reklam i bez SDK analitycznych',
      'Health Connect pozostaje głównym źródłem danych'
    ]
  },
  intro: {
    eyebrow: 'Dla ludzi, nie dla profili',
    title: 'Dane o zdrowiu mają Ci służyć, a nie zasilać cudze bazy danych.',
    text:
      'OpenVitals odczytuje obsługiwane dane z Health Connect, zamienia je w czytelne widoki dnia i ekrany szczegółów, a kontrola zostaje na urządzeniu. To Ty decydujesz, jakie uprawnienia przyznać i kiedy cokolwiek zostanie zapisane.'
  },
  privacy: {
    eyebrow: 'Podejście do prywatności',
    title: 'Bez konta. Bez portalu społecznościowego. Bez handlu danymi w tle.',
    text:
      'Aplikacja na Androida działa na urządzeniu i zawsze wiadomo, co robi. Odczytuje Health Connect, przechowuje ustawienia w telefonie, a zmiany w danych zdrowotnych wprowadza tylko wtedy, gdy coś zapiszesz, zaimportujesz, nagrasz, zmienisz lub usuniesz.',
    link: 'Zobacz szczegóły prywatności',
    detailsLabel: 'Szczegóły prywatności',
    items: [
      {
        title: 'Domyślnie na urządzeniu',
        text: 'Panel w aplikacji nie potrzebuje serwera OpenVitals.'
      },
      {
        title: 'Dostęp tylko za Twoją zgodą',
        text: 'Uprawnienia Health Connect są zawsze widoczne i przyznawane świadomie.'
      },
      {
        title: 'Otwarty kod źródłowy',
        text: 'Aplikacja na Androida i dokumentacja są dostępne na GitHubie.'
      }
    ]
  },
  devices: {
    eyebrow: 'Urządzenia noszone',
    title: 'Działa z Twoim zegarkiem.',
    text:
      'Sparuj zegarki Garmin, Wear OS i Huawei oraz wagę Xiaomi w OpenWatch z tego samego projektu albo połącz dowolne inne urządzenie noszone przez Gadgetbridge lub oficjalną aplikację producenta. Wszystko trafia do Health Connect, a OpenVitals zbiera to w jednym prywatnym panelu.',
    link: 'Jak działa synchronizacja z Health Connect',
    listLabel: 'Obsługa zegarków i czujników',
    points: [
      {
        title: 'Każde urządzenie, które zapisuje do Health Connect',
        text: 'Niezależnie od tego, czy korzysta z OpenWatch, Gadgetbridge, czy z oficjalnej aplikacji producenta: jeśli aplikacja towarzysząca przesyła dane do Health Connect, OpenVitals je widzi. Z OpenWatch na telefonie obie aplikacje mają jeden profil ciała, a panel pokazuje Twój zegarek z baterią i przyciskiem synchronizacji.'
      },
      {
        title: 'Sen, tętno, kroki i treningi',
        text: 'Wszystkie pomiary z urządzenia trafiają do Health Connect: fazy snu, tętno, HRV, kroki i treningi widzisz w jednym czytelnym panelu.'
      },
      {
        title: 'Czujniki na żywo przez OpenWatch',
        text: 'Pasy do pomiaru tętna, rowerowe czujniki prędkości, kadencji i mocy oraz biegowe czujniki na but parujesz w OpenWatch. Przesyłają do OpenVitals dane na żywo, gdy rejestrujesz trening, podobnie jak tętno z Twojego zegarka.'
      }
    ]
  },
  features: {
    eyebrow: 'Co potrafi',
    title: 'Zobacz, zaimportuj, nagraj, zapisz i zrozum. Wszystko w telefonie.',
    cards: [
      {
        title: 'Wszystkie wskaźniki w jednym miejscu',
        text: 'Aktywność, sen, serce, ciało, nawodnienie, odżywianie, cykl i leki w jednym dziennym panelu. Trendy, statystyki i ekrany szczegółów są o jedno dotknięcie dalej, gdy chcesz wiedzieć, co się zmieniło. Każdy kafelek ma rozmiar od małego do dużego, a kroki, napoje i sen rysują wykres, gdy mają miejsce.',
        accent: '#0f766e'
      },
      {
        title: 'Zaimportuj to, co już masz',
        text: 'Wczytaj eksporty z Apple Health oraz pliki FIT, GPX, KML/KMZ, TCX i CSV, pojedynczo albo całymi folderami. Plik CSV może zawierać pomiary z wagi, noce z aplikacji do snu, dziennik ciśnienia krwi, arkusz posiłków, listę produktów albo wyeksportowane treningi. Historia zebrana gdzie indziej przechodzi razem z Tobą.',
        accent: '#2f6f9f'
      },
      {
        title: 'Rejestruj aktywności i treningi',
        text: 'Trasy GPS na mapach offline, które obracają się i podążają za Tobą, nawigacja CoMaps na żywo ze wskazówkami zakręt po zakręcie i zaplanowaną trasą na mapie, czujniki BLE tętna, kadencji i mocy, komunikaty głosowe, okrążenia i liczenie powtórzeń. Spacer, bieg lub jazda z GPS mogą same się wstrzymać i wznowić. Nagranie może mieć cel: czas, dystans, tempo, interwały, strefę tętna lub energię. Plany treningowe tworzysz raz i uruchamiasz jako sesje prowadzone krok po kroku: serie, ciężar i przerwa dla każdego ćwiczenia, powtórzenia liczone przez telefon i przerwy z odliczaniem. Zaimportowane i nagrane trasy mają poprawianą wysokość na podstawie kafelków wysokościowych zapisanych w telefonie. Każdy trening możesz wyeksportować bez trasy jako TCX, FIT lub CSV. Do Health Connect trafia dopiero wtedy, gdy go zapiszesz.',
        accent: '#d95c3f'
      },
      {
        title: 'Działa z Twoim zegarkiem',
        text: 'Zegarki Garmin i Wear OS oraz waga Xiaomi synchronizują się przez OpenWatch z tego samego projektu, każde inne urządzenie noszone przez Gadgetbridge lub aplikację producenta. Wszystko trafia do Health Connect i do jednego wspólnego panelu. Z OpenWatch na telefonie obie aplikacje mają jeden profil ciała i dzienny cel nawodnienia, panel pokazuje baterię zegarka z przyciskiem synchronizacji, nagrywanie może korzystać z tętna z zegarka, a bieg nagrany na zegarku Wear OS pokazuje dynamikę biegu.',
        accent: '#a07b00'
      },
      {
        title: 'Zapisuj liczby, które znasz tylko Ty',
        text: 'Cały pomiar z wagi analitycznej, od wagi i tłuszczu po wodę w organizmie, wzrost, ciśnienie krwi z okolicznościami pomiaru, porównaniem poranków z wieczorami i kategoriami według wybranych wytycznych (ACC/AHA, ESH, ESC lub ISH), HRV, glukoza, VO2 max, posiłki, napoje, produkty, które raz definiujesz razem ze składnikami odżywczymi i zapisujesz porcjami, dzienne sumy dowolnych składników odżywczych wpisywane bezpośrednio, noc snu lub drzemka oraz minuty mindfulness. Szybkie ręczne wpisy z przypomnieniami i widżetami na ekranie głównym.',
        accent: '#1f9d55'
      },
      {
        title: 'Raport zdrowotny, który wręczysz lekarzowi',
        text: 'Wybierz wskaźniki i okres, a aplikacja utworzy PDF na Twoim telefonie: wykresy, statystyki i sekcje kliniczne dotyczące ciśnienia krwi, glukozy, treningów, snu, śledzenia cyklu i leków. Każdy składnik, który zapisujesz, od błonnika po selen, może mieć własny wykres. Udostępnij go lub zapisz; nic nie jest nigdzie wysyłane.',
        accent: '#4f5d9e'
      },
      {
        title: 'Śledzenie cyklu, które zostaje Twoje',
        text: 'Dziennik dnia: krwawienie, ból, nastrój, energia, objawy, notatki i testy, zapisywane po jednej rzeczy naraz. Przewidywany zakres dat następnej miesiączki wynika z Twojej własnej historii, schemat pigułki antykoncepcyjnej przypomina o niej w dni, w które ją bierzesz, a Health Connect przechowuje swoje wpisy, podczas gdy dziennik zostaje w telefonie, chroniony osobnym uprawnieniem.',
        accent: '#b03a5b'
      },
      {
        title: 'Leki według Twojego harmonogramu',
        text: 'Harmonogram może być codzienny, w wybrane dni tygodnia, co kilka dni albo w razie potrzeby. Przypomnienie o każdej dawce pozwala oznaczyć ją jako przyjętą, pominąć ją albo odłożyć przypomnienie o 10 minut, a dziennik dawek pokazuje liczby i wykres. Aplikacja może liczyć, ile zostało Ci w domu, a przypomnienie powie, kiedy dokupić. Przy witaminie lub suplemencie możesz podać, co zawiera jedna tabletka, a każda przyjęta dawka dodaje to do Twojego odżywiania. Nazwy leków są podpowiadane z publicznych rejestrów podczas pisania, a od Androida 14 lek jest też w Twojej dokumentacji medycznej.',
        accent: '#a3459a'
      },
      {
        title: 'Oceny liczone w Twoim telefonie',
        text: 'Wynik snu, energia ciała i codzienna gotowość są liczone na urządzeniu względem Twoich własnych poziomów bazowych. Energia ciała ocenia nie tylko długość snu, ale też to, jak dobrze Ci się spało: efektywność, czas czuwania, sen głęboki i REM. Żadna chmura nie czyta Twoich danych, żeby ocenić Twój sen.',
        accent: '#6b5dd3'
      },
      {
        title: 'Kopia lokalna Health Connect',
        text: 'OpenVitals przechowuje kopię wpisów Health Connect, które może odczytywać, a ekrany czytają tę kopię zamiast czekać na Health Connect, więc otwierają się szybko, a limit zapytań już ich nie opróżnia. To, co zapisujesz lub importujesz, od razu trafia do kopii i dociera do Health Connect tak szybko, jak ten je przyjmuje, więc nawet duży eksport z Apple Health dobiega końca. Kopia zostaje w Twoim telefonie, a w sekcji Ustawienia, Kopia zapasowa zapiszesz wszystko w jednym pliku zaszyfrowanym hasłem, który zachowujesz u siebie.',
        accent: '#52606d'
      }
    ]
  },
  screens: {
    label: 'Zrzuty ekranu OpenVitals',
    eyebrow: 'Widoki aplikacji',
    title: 'Zaprojektowane tak, by szybko przejrzeć dzień i zajrzeć głębiej, gdy to ważne.',
    items: [
      {
        src: '/images/screens/pl/heart-rate-day.png',
        alt: 'OpenVitals: Tętno',
        label: 'Tętno'
      },
      {
        src: '/images/screens/pl/log-metrics.png',
        alt: 'OpenVitals: Dodaj wpis',
        label: 'Dodaj wpis'
      },
      {
        src: '/images/screens/pl/imports.png',
        alt: 'OpenVitals: Import i eksport',
        label: 'Import i eksport'
      },
      {
        src: '/images/screens/pl/health-report.png',
        alt: 'OpenVitals: Raport zdrowotny',
        label: 'Raport zdrowotny'
      }
    ]
  },
  reviews: {
    label: 'Opinie z Google Play',
    eyebrow: 'Z Google Play',
    title: 'Co mówią ludzie, którzy używają aplikacji od jakiegoś czasu.',
    text: 'Dosłowne cytaty z publicznych opinii w Google Play, w oryginalnym języku.',
    link: 'Przeczytaj wszystkie opinie w Google Play',
    trackLabel: 'Karuzela opinii, przewiń w bok, aby zobaczyć więcej',
    ratingLabel: '{rating} z 5 gwiazdek',
    translatedNote: 'Przetłumaczone przez Google',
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
    eyebrow: 'Pobierz OpenVitals',
    title: 'Zainstaluj OpenVitals na Androidzie.',
    text: 'Wybierz źródło, które pasuje do tego, jak aktualizujesz aplikacje na Androidzie. OpenVitals jest też dostępny jako podpisane wydania dla osób, które wolą pobierać bezpośrednio od projektu.',
    moreLabel: 'Więcej o instalacji',
    guide: 'Instrukcja instalacji',
    haleFdroid: 'Repozytorium F-Droid Hale',
    cards: [
      {
        title: 'Google Play',
        text: 'Standardowa instalacja i aktualizacje na Androidzie.',
        hrefKey: 'playStore',
        badge: '/images/google-play-badge.png',
        alt: 'Pobierz z Google Play'
      },
      {
        title: 'F-Droid',
        text: 'Instalacja przez sklep z wolnymi aplikacjami o otwartym kodzie na Androida.',
        hrefKey: 'fdroid',
        badge: '/images/fdroid-badge.svg',
        alt: 'Pobierz z F-Droid'
      },
      {
        title: 'Wydania na GitHubie',
        text: 'Pobierz podpisane pliki APK bezpośrednio od projektu.',
        hrefKey: 'releases',
        badge: '/images/github-releases-badge.svg',
        alt: 'Pobierz z GitHuba'
      }
    ]
  },
  support: {
    eyebrow: 'Wesprzyj projekt',
    title: 'Pomóż OpenVitals się rozwijać.',
    text: 'Zostaw pozytywną opinię w Google Play, przetłumacz aplikację na Androida dla większej liczby osób albo wesprzyj finansowo bieżący rozwój, testy, dokumentację, wydania i utrzymanie tego wolnego projektu o otwartym kodzie.',
    actionsLabel: 'Wesprzyj OpenVitals',
    review: 'Oceń w Google Play',
    translate: 'Przetłumacz OpenVitals',
    liberapayAlt: 'Wesprzyj OpenVitals w Liberapay',
    more: 'Więcej sposobów wsparcia'
  },
  footer: {
    publisher: 'Wydawca: Hale MTÜ, stowarzyszenie non-profit.',
    nav: 'Nawigacja w stopce',
    documentation: 'Dokumentacja',
    privacy: 'Prywatność',
    source: 'Kod źródłowy',
    translate: 'Przetłumacz',
    support: 'Wesprzyj'
  }
}

export default pl
