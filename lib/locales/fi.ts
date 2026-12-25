import type { Messages } from '../messages'

const fi: Messages = {
  meta: {
    title: 'OpenVitals - Paikallisesti toimiva terveysyhteenveto Androidille',
    description:
      'OpenVitals on paikallisesti toimiva Android-sovellus, jolla voit katsella, kirjata, tuoda ja ymmärtää Health Connect -tietojasi ilman tiliä, mainoksia tai analytiikkaa.',
    ogDescription:
      'Health Connectin varaan rakennettu, paikallisesti toimiva terveysyhteenveto Androidille. Ei tiliä, ei mainoksia, ei analytiikkaa.',
    twitterDescription:
      'Paikallisesti toimivat terveystyökalut Androidille ja Health Connect -tiedoillesi ilman tiliä, mainoksia tai analytiikkaa.'
  },
  hale: {
    eyebrow: 'Ilmaisia, verkottomia terveyssovelluksia Androidille',
    title: 'Terveystietosi omassa puhelimessasi, eikä missään muualla.',
    text: 'Hale MTÜ on voittoa tavoittelematon yhdistys OpenVitalsin, OpenWatchin ja OpenBridgen takana. Sovelluksissa ei ole tilejä, mainoksia, analytiikkaa eikä pilveä.',
    appsLabel: 'Sovellukset',
    apps: {
      openvitals: { text: 'Kojelauta. Lukee Health Connect -tietueesi ja kokoaa niistä päivänäkymän; tuo, tallentaa ja kirjaa, kaikki puhelimessa.', link: 'Tietoa OpenVitalsista' },
      openwatch: { text: 'Laitteet. Yhdistää Garmin-, Wear OS- ja Huawei-kellot, Xiaomi-vaa\'an, Omron-verenpainemittarit sekä vakio-Bluetooth-profiileja käyttävät terveyslaitteet ja kopioi niiden tallenteet Health Connectiin.', link: 'Tietoa OpenWatchista' },
      openbridge: { text: 'Ulospääsy. Valinnainen sovellus, joka välittää OpenVitalsin jakamat tiedot verkkopalveluihin. Se lataa myös offline-karttoja OpenVitalsille. Varhaisessa vaiheessa.', link: 'Tietoa OpenBridgesta' }
    },
    metaTitle: 'Hale - Ilmaisia, verkottomia terveyssovelluksia Androidille',
    metaDescription: 'Hale MTÜ on voittoa tavoittelematon yhdistys OpenVitalsin, OpenWatchin ja OpenBridgen takana: ilmaisia avoimen lähdekoodin terveyssovelluksia Androidille ilman tilejä, mainoksia tai pilveä.',
    principlesTitle: 'Mitä kolmella sovelluksella on yhteistä',
    principles: [
      { title: 'Ei tiliä, ei Halen pilveä', text: 'Ei rekisteröitymistä eikä Halen palvelinta. Tietosi pysyvät Androidin Health Connectissa, ellet itse päätä välittää niitä eteenpäin.' },
      { title: 'Sovelluksissa ei mainoksia eikä analytiikkaa', text: 'Missään sovelluksessa ei ole seurantakirjastoja, eikä tiedoillasi tehdä liiketoimintaa.' },
      { title: 'Vapaata ja avointa lähdekoodia', text: 'Jokainen sovellus on vapaata ohjelmistoa AGPL-3.0-or-later-lisenssillä, ja sen lähdekoodi on GitHubissa.' },
      { title: 'Voittoa tavoittelemattoman yhdistyksen ylläpitämä', text: 'Hale MTÜ on voittoa tavoittelematon yhdistys. Sen tulot käytetään vain sen tarkoituksiin eikä niitä jaeta.' }
    ],
    aboutTitle: 'Tietoa Halesta',
    aboutText: 'Hale on vanha englannin sana, joka tarkoittaa tervettä, kuten ilmauksessa ”hale and hearty”. Yhdistys julkaisee sovellukset ja huolehtii niiden koodista ja yhteisöstä. Kirjoita osoitteeseen hello@hale.ngo.'
  },
  openwatch: {
    metaTitle: 'OpenWatch - Kellot ja vaaka Health Connectiin',
    metaDescription: 'OpenWatch yhdistää Garmin-, Wear OS- ja Huawei-kellot, Xiaomi-vaa\'an sekä Omron-verenpainemittarit Bluetoothilla ja kopioi niiden tallenteet Health Connectiin. Ilman tiliä, ilman palvelinta, ilman internet-lupaa.',
    eyebrow: 'Kellot ja vaaka Health Connectiin',
    lede: 'OpenWatch yhdistää kellosi ja vaakasi Bluetoothilla, kopioi niiden tallenteet Health Connectiin ja hallitsee niitä. Ilman tiliä, ilman palvelinta, ilman internet-lupaa.',
    devicesTitle: 'Tuetut laitteet',
    devices: [
      { title: 'Garmin-kellot', text: 'Aktiviteetit, uni ja hyvinvointi synkronoidaan Garminin omalla Bluetooth-protokollalla, lisäksi ilmoitukset, musiikin ohjaus, sää, kalenteri, herätykset ja kellon etsiminen.' },
      { title: 'Wear OS -kellot', text: 'OpenWatchin kellosovellus tallentaa sykkeen, askeleet ja kerrokset, GPS-treenit tavoitteineen, sykealueineen ja palautumismittauksineen, allasuinnit sekä yöllä sykevälivaihtelun ja Samsung-kellossa myös SpO2:n ja ihon lämpötilan. Liikeantureista se laskee juoksun dynamiikan, uinnin altaanmitat ja vedot sekä voimaharjoittelun sarjat ja toistot. Kirjaa kellossa vesi, paino tai verenpaine, mittaa syke tai HRV kertamittauksena ja synkronoi kaikki napautuksella tai aikataulun mukaan, joka yöltä arvio unesta.' },
      { title: 'Huawein ja Honorin rannekkeet', text: 'Huawein omalla Bluetooth-protokollalla, ilman Huawein sovellusta tai tiliä: askeleet, syke, veren happipitoisuus, uni vaiheineen, sykevälivaihtelu ja treenit reitteineen synkronoidaan Health Connectiin, lisäksi puhelimen ilmoitukset ja puhelut, musiikin ohjaus, sää, kalenteri, herätykset, kellotaulut, kameran laukaisin ja puhelimen GPS treeneihin. Kokeiltu HUAWEI Band 11:llä. Uutta OpenWatch 0.10.0:ssa.' },
      { title: 'Xiaomi S400 -vaaka', text: 'Jokainen punnitus tallentuu heti Health Connectiin, oli sovellus auki tai kiinni. Kehon rasvan, rasvattoman massan ja kehon veden arvioi puhelin.' },
      { title: 'Omron-verenpainemittarit', text: 'X2+ Connect ja M2+ Connect, joita luetaan Omronin omalla protokollalla. Jokainen lukema tallentuu pulsseineen Health Connectiin pian mittauksen jälkeen, oli sovellus auki tai kiinni. Uutta OpenWatchin versiossa 0.9.0.' },
      { title: 'Vakio-Bluetooth-laitteet', text: 'Sykevyöt, vaa\'at, verenpainemittarit ja verensokerimittarit, jotka käyttävät Bluetoothin vakiomuotoisia terveysprofiileja: niiden lukemat menevät Health Connectiin. OpenWatchin versiosta 0.12.0 alkaen myös pyörän nopeus-, kadenssi- ja tehoanturit sekä juoksun jalka-anturit harjoitukseen, jonka tallennat OpenVitalsissa.' },
      { title: 'AirPods ja Beats LibrePodsin kautta', text: 'AirPods Pro 3:n mittaama syke, jonka LibrePods kirjoittaa Health Connectiin, luetaan takaisin reaaliaikaisena sykkeenä harjoitukselle, jonka tallennat OpenVitalsissa. OpenWatch ei yhdisty kuulokkeisiin eikä kirjoita mitään. Uutta OpenWatchin versiossa 0.11.0.' }
    ],
    privacyTitle: 'Minne tietosi menevät',
    privacy: [
      { title: 'Ei internet-lupaa', text: 'Puhelinsovellus ei pääse internetiin. Kaikki kulkee Bluetoothilla laitteen ja puhelimen välillä.' },
      { title: 'Health Connectiin', text: 'Mitä laite tallentaa, päätyy Androidin terveystietovarastoon, josta OpenVitals ja jokainen sallimasi sovellus voi lukea sen.' },
      { title: 'Loput pysyvät puhelimessa', text: 'Mittaukset, joita Health Connect ei voi säilyttää, kuten stressi tai Body Battery, pysyvät OpenWatchin omassa tietokannassa.' }
    ],
    pairText: 'OpenWatchilla tiedot tulevat sisään; OpenVitalsilla katsot niitä.'
  },
  openbridge: {
    metaTitle: 'OpenBridge - OpenVitalsin tietojen välitys verkkopalveluihin',
    metaDescription: 'OpenBridge on valinnainen Android-sovellus, joka lukee OpenVitalsin jakamat tiedot, voi välittää ne verkkopalveluihin ja lataa offline-karttoja OpenVitalsille. Varhaisessa vaiheessa.',
    eyebrow: 'Valinnainen, varhaisessa vaiheessa',
    lede: 'OpenVitals ei koskaan yhdisty internetiin. OpenBridge on erillinen sovellus, joka voi: se lukee vain sen, minkä annat OpenVitalsin jakaa, ja voi välittää sen verkkopalveluihin. Se lataa myös offline-karttoja OpenVitalsille.',
    maps: {
      title: 'Offline-kartat OpenVitalsille',
      text: 'OpenVitals piirtää reittisi offline-kartoille, mutta ei voi ladata niitä. OpenBridge lataa ne puhelimessa ja antaa ne OpenVitalsille.',
      cards: [
        { title: 'Valitse alue', text: 'Valitse maanosa, sitten maa tai sen osa, ja katso, kuinka suuri kartta on ja milloin se on tehty. Lataa se ja lähetä OpenVitalsille, joka tuo sen taustalla.' },
        { title: 'Mukana korkeusruudut', text: 'Alueen korkeusruudut voi ladata kartan mukana. OpenVitals korjaa niillä reittiesi korkeustiedot. Hyvin suurille alueille niitä ei ladata.' },
        { title: 'Suuret kartat ja päivitykset', text: 'Suuret maat on jaettu myös alueisiin, ja OpenBridge kertoo, kuinka kauan suuren kartan lataus kestää. Lataus etenee taustalla ja jatkuu katkon jälkeen siitä, mihin se jäi. Kun uudempi kartta on saatavilla, OpenBridge tarjoaa sitä.' }
      ]
    },
    satellites: {
      title: 'Satelliittitiedot Huawei-kelloille',
      text: 'GPS:llä varustettu Huawei-kello löytää sijaintinsa sekunneissa, kun puhelin antaa sille satelliittien radat. OpenWatchilla ei ole pääsyä internetiin, joten se pyytää ne OpenBridgeltä. Toiminto on kokeellinen, pois päältä, kunnes otat sen käyttöön, ja vaatii OpenBridgen version 0.3.0 ja OpenWatchin version 0.12.0 tai uudemman.',
      cards: [
        { title: 'Nykyiset radat julkisista tiedoista', text: 'Ne perustuvat siihen, mitä GPS-, GLONASS-, Galileo- ja BeiDou-satelliitit lähettävät ja mitä Saksan liittovaltion kartografia- ja geodesiavirasto BKG julkaisee. Ne ladataan vain, kun kello pyytää, enintään 15 minuutin välein.' },
        { title: 'Ennustetut radat Huaweilta', text: 'Toinen kytkin lisää lähipäivien radat, joita kello myös pyytää ja joita tekee vain Huawei. Ne tulevat Huawein palvelimilta ilman Huawei-tiliä.' },
        { title: 'Tarkistettu ennen lähetystä', text: 'Väärät satelliittitiedot ovat rikkoneet kelloja, joten jokainen satelliitti tarkistetaan. Väärässä paikassa oleva jätetään pois, ja epäselvässä tapauksessa kello ei saa mitään.' }
      ]
    },
    stepsTitle: 'Miten se saa tiedot',
    steps: [
      'Ota OpenVitalsin asetuksista käyttöön jakaminen muiden sovellusten kanssa. Se on aluksi pois päältä.',
      'Pyydä OpenBridgessa ryhmät, jotka haluat jakaa. Android kysyy kerran kustakin yhdestätoista ryhmästä, ja voit muuttaa vastausta myöhemmin sen asetuksissa.',
      'Lue yksi ryhmä tai kaikki: viimeisen viikon päiväsummat, viimeisen päivän näytteet, viimeisen kuukauden harjoitukset ja reitit.'
    ],
    privacyTitle: 'Minne tietosi menevät',
    privacy: [
      { title: 'Mitään ei lähetetä itsestään', text: 'Terveystiedot lähtevät puhelimestasi vasta, kun yhdistät palvelun ja napautat lähetystä. Yhtään palvelua ei ole vielä yhdistetty.' },
      { title: 'Lataukset ilman terveystietoja', text: 'Palvelimet näkevät, minkä tiedoston puhelimesi lataa, sen IP-osoitteen ja sovelluksen version. Terveystietoja tai reittejä niille ei lähetetä.' },
      { title: 'Ei tiliä, ei Halen palvelinta', text: 'Kartat tulevat Mapsforge-karttojen julkiselta peilipalvelimelta ja satelliittitiedot BKG:ltä sekä Huaweilta vain, jos otat sen käyttöön.' }
    ],
    statusTitle: 'Missä mennään',
    statusText: 'Yhtään verkkopalvelua ei ole vielä yhdistetty. Jaettujen tietojen lukeminen vaatii OpenVitalsin version 2.18.0 tai uudemman ja kartat version 2.22.3 tai uudemman. Satelliittitiedot ovat kokeellisia ja vaativat OpenBridgen version 0.3.0 ja OpenWatchin version 0.12.0 tai uudemman. Seuraa työtä GitHubissa.'
  },
  websitePrivacy: {
    metaDescription: 'Mitä hale.ngo kerää vierailusi aikana: evästeettömät tilastot, kielieväste ja palvelinlokit.',
    title: 'Verkkosivuston tietosuoja',
    intro: 'Tämä seloste koskee hale.ngo-sivustoa, ei sovelluksia. Sovelluksissa ei ole analytiikkaa.',
    appsIntro: 'Jokaisella sovelluksella on oma tietosuojaselosteensa:',
    sections: [
      {
        title: 'Rekisterinpitäjä',
        text: [
          'Mittetulundusühing Hale (Hale MTÜ), Viroon rekisteröity voittoa tavoittelematon yhdistys, rekisterinumero 80677610. Yhteystiedot: hello@hale.ngo.'
        ]
      },
      {
        title: 'Sivuston tilastot',
        text: [
          'Mittaamme käyntejä Plausible Analytics -palvelulla, joka käsittelee tietoja puolestamme. Se tallentaa katsomasi sivun, sivuston tai kampanjan, jonka kautta tulit, selaimesi, käyttöjärjestelmäsi ja laitetyyppisi, likimääräisen sijaintisi (maa, alue ja kaupunki), käynnin ajankohdan, kuinka pitkälle vierität ja kuinka kauan viivyt. Se tallentaa myös muille sivustoille vievien linkkien klikkaukset ja tiedostojen lataukset.',
          'Plausible ei käytä evästeitä eikä tallenna mitään laitteellesi. Se päättelee IP-osoitteestasi ja selaimesi tiedoista (User-Agent) sijainnin ja laitetyypin sekä luo tunnisteen, jolla käynnit erotetaan toisistaan. Tunniste perustuu satunnaiseen arvoon, joka poistetaan 24 tunnin välein. Plausible ei tallenna IP-osoitettasi eikä täydellistä User-Agent-tietoa.',
          'Jotkin osoitteet, kuten hale.ngo/, ohjaavat sinut sivuston toiselle sivulle. Silloin linkkiin lisätään hetkeksi sen sivun osoite, jolta tulit, ilman hakuparametreja, jotta voimme mitata, mistä käynnit tulevat. Uusi sivu poistaa sen osoiteriviltä.'
        ]
      },
      {
        title: 'Miksi käytämme tilastoja',
        text: [
          'Niiden avulla ymmärrämme, miten sivusto löydetään ja miten sitä käytetään, ja voimme parantaa sitä. Oikeusperuste on oikeutettu etumme tähän (yleisen tietosuoja-asetuksen 6 artiklan 1 kohdan f alakohta).'
        ]
      },
      {
        title: 'Missä ja kuinka kauan tilastoja säilytetään',
        text: [
          'Plausible säilyttää kävijätiedot EU:ssa. Säilytämme tilastot niin kauan kuin käytämme Plausiblea, ellemme poista niitä aiemmin.'
        ],
        link: { hrefKey: 'plausible', label: 'Plausiblen tietokäytäntö' }
      },
      {
        title: 'Kielieväste',
        text: [
          'Kun avaat sivun, sivusto tallentaa sen kielen NEXT_LOCALE-evästeeseen enintään vuodeksi, jotta hale.ngo/ avautuu seuraavalla kerralla samalla kielellä. Sitä ei käytetä tilastoihin, ja voit poistaa sen selaimessasi.'
        ]
      },
      {
        title: 'Palvelin ja lahjoituspainike',
        text: [
          'Sivusto toimii GitHub Pages -palvelussa. GitHub kirjaa kävijöiden IP-osoitteet turvallisuussyistä ja voi käsitellä niitä EU:n ulkopuolella. Oikeusperuste on oikeutettu etumme pitää sivusto turvallisena ja toimivana (yleisen tietosuoja-asetuksen 6 artiklan 1 kohdan f alakohta).',
          'OpenVitals-sivun lahjoituspainikkeen kuva ladataan osoitteesta liberapay.com, joten Liberapay saa IP-osoitteesi kuvan latautuessa.'
        ],
        link: { hrefKey: 'github', label: 'GitHubin tietosuojaseloste' }
      },
      {
        title: 'Oikeutesi',
        text: [
          'Voit pyytää meiltä pääsyä henkilötietoihisi, niiden oikaisemista tai poistamista tai niiden käsittelyn rajoittamista. Voit myös vastustaa niiden käsittelyä. Kirjoita osoitteeseen hello@hale.ngo. Emme välttämättä pysty tunnistamaan sinua koskevia tilastoja, koska Plausible ei luo pysyvää tunnistetta.',
          'Voit myös tehdä valituksen tietosuojaviranomaisellesi. Virossa se on Viron tietosuojaviranomainen Andmekaitse Inspektsioon.'
        ],
        link: { hrefKey: 'authority', label: 'Viron tietosuojaviranomainen' }
      }
    ],
    updated: 'Päivitetty viimeksi:'
  },
  banner: {
    text: 'Halen terveyssovellukset ovat kaikille ilmaisia.',
    link: 'Lahjoita ilmaisten terveyssovellusten tueksi.'
  },
  donate: {
    metaDescription: 'Miksi Hale pyytää lahjoituksia ja mitä lahjoituksesi tukisi.',
    title: 'Miksi pyydämme lahjoituksia',
    why: [
      'Jos istuisimme kanssasi saman pöydän ääressä, aloittaisimme tästä: Halen sovellukset ovat ilmaisia, ja haluamme niiden pysyvän ilmaisina kaikille. Niissä ei ole mainoksia, emmekä ansaitse rahaa tiedoillasi.',
      'Yhdistyksen toiminta maksaa silti. Tähän mennessä julkaistussa kirjanpidossamme kaikki tulot ovat lahjoituksia. Syys- ja lokakuussa 2026 käytimme enemmän kuin saimme.',
      'Sovellusten käyttö ei koskaan edellytä lahjoitusta. Mutta jos niistä on sinulle apua ja voit antaa 5 €, autat meitä maksamaan seuraavan laskun. Kiitos.'
    ],
    button: 'Lahjoita Liberapayn kautta',
    supportTitle: 'Mitä lahjoituksesi tukisi',
    supportText: 'Kaikki lahjoitukset menevät samaan kassaan niiden koosta riippumatta. Niillä maksetaan Halen toiminnan kuluja, kuten sähköpostia, tiedostojen tallennusta ja sovelluskauppojen maksuja.',
    plansIntro: 'Kun lahjoitukset kasvavat, haluamme myös:',
    plans: [
      'rakentaa oman infrastruktuurin CI:lle eli automaattiselle järjestelmälle, joka kokoaa ja testaa sovelluksemme',
      'ostaa iOS-laitteita kehitykseen ja testaukseen, jotta voimme julkaista sovelluksen Applen ekosysteemissä',
      'palkita projektiin osallistuvia',
      'maksaa tavaramerkin'
    ],
    accountsText: 'Voit valita summan itse Liberapayssa. Julkaisemme joka kuukausi julkisessa kirjanpidossamme, mitä saamme ja käytämme.',
    reports: 'Katso kuukausiraportit ja tiedot'
  },
  nav: {
    primary: 'Päävalikko',
    docs: 'Ohjeet',
    blog: 'Blogi',
    donate: 'Lahjoittajille',
    menu: 'Valikko',
    closeMenu: 'Sulje valikko',
    install: 'Asenna',
    home: 'Halen etusivu',
    language: 'Kieli'
  },
  hero: {
    eyebrow: 'Paikallisesti toimivat terveystyökalut Androidille',
    lede:
      'Yksityinen Health Connect -yhteenveto, jolla katselet, kirjaat, tuot ja ymmärrät terveystietojasi ilman tiliä, mainoksia, analytiikkaa tai OpenVitalsin pilvipalvelua.',
    install: 'Asenna Androidille',
    docs: 'Lue ohjeet',
    actionsLabel: 'OpenVitals-toiminnot'
  },
  proof: {
    label: 'OpenVitalsin tietosuojalupaukset',
    points: [
      'Ei OpenVitals-pilvitiliä',
      'Sovelluksella ei ole internet-oikeutta',
      'Ei mainoksia eikä sisäänrakennettua analytiikkaa',
      'Health Connect pysyy ensisijaisena tietolähteenä'
    ]
  },
  intro: {
    eyebrow: 'Tehty ihmisille, ei profiileille',
    title: 'Terveystietojesi kuuluu palvella sinua, ei päätyä jonkun muun tietokantaan.',
    text:
      'OpenVitals lukee tuettuja Health Connect -merkintöjä ja koostaa niistä selkeät päivänäkymät ja yksityiskohtaiset näkymät. Hallinta pysyy laitteellasi: sinä päätät, mitkä luvat annat ja milloin jotain kirjoitetaan.'
  },
  privacy: {
    eyebrow: 'Tietosuoja',
    title: 'Ei tiliä. Ei uutisvirtaa. Ei tietokauppaa taustalla.',
    text:
      'Android-sovellus perustuu selkeisiin, paikallisiin toimintoihin. Se lukee Health Connectia, tallentaa sovelluksen asetukset laitteelle ja kirjoittaa terveystietoja vain, kun tallennat merkinnän, tuot tiedoston, tallennat treenin, muokkaat tai poistat jotain.',
    link: 'Lue lisää tietosuojasta',
    detailsLabel: 'Tietosuojan yksityiskohdat',
    items: [
      {
        title: 'Oletuksena paikallinen',
        text: 'Sovelluksen yhteenveto ei tarvitse OpenVitals-palvelinta.'
      },
      {
        title: 'Pääsy vain luvallasi',
        text: 'Health Connect -luvat pysyvät näkyvillä ja annat ne harkiten.'
      },
      {
        title: 'Avoin lähdekoodi',
        text: 'Android-sovellus ja dokumentaatio löytyvät GitHubista.'
      }
    ]
  },
  devices: {
    eyebrow: 'Puettavat laitteet',
    title: 'Toimii kellosi kanssa.',
    text:
      'Yhdistä Garmin-, Wear OS- ja Huawei-kellot sekä Xiaomi-vaaka saman projektin OpenWatchiin, tai mikä tahansa muu puettava laite Gadgetbridgen tai valmistajan virallisen sovelluksen kautta. Kaikki kulkee Health Connectiin ja OpenVitals kokoaa sen yhdeksi yksityiseksi yhteenvedoksi.',
    link: 'Näin synkronointi Health Connectin kanssa toimii',
    listLabel: 'Tuetut kellot ja anturit',
    points: [
      {
        title: 'Mikä tahansa laite, joka kirjoittaa Health Connectiin',
        text: 'Käytitpä OpenWatchia, Gadgetbridgeä tai valmistajan virallista sovellusta: jos oheissovellus synkronoi Health Connectiin, OpenVitals näkee tiedot. Kun puhelimessa on OpenWatch, molemmilla sovelluksilla on yksi kehoprofiili ja yhteenveto näyttää kellosi akun ja synkronointipainikkeen.'
      },
      {
        title: 'Uni, syke, askeleet ja treenit',
        text: 'Kaikki puettavan laitteesi mittaukset päätyvät Health Connectiin: univaiheet, syke, HRV, askeleet ja treenit näkyvät yhdessä selkeässä yhteenvedossa.'
      },
      {
        title: 'Reaaliaikaiset anturit OpenWatchin kautta',
        text: 'Sykevyöt, pyörän nopeus-, kadenssi- ja tehoanturit sekä juoksun jalka-anturit yhdistetään OpenWatchissa, ja ne antavat OpenVitalsille reaaliaikaista tietoa, kun tallennat treeniä, samoin kuin kellosi syke.'
      }
    ]
  },
  features: {
    eyebrow: 'Mitä sovellus tekee',
    title: 'Katso, tuo, tallenna, kirjaa ja ymmärrä. Kaikki puhelimessa.',
    cards: [
      {
        title: 'Kaikki mittarit yhdessä paikassa',
        text: 'Aktiivisuus, uni, sydän, keho, nesteytys, ravinto, kierto ja lääkkeet samassa päivän yhteenvedossa. Trendit, tilastot ja yksityiskohtaiset näkymät ovat yhden napautuksen päässä, kun haluat tietää, mikä muuttui. Jokaisen ruudun koon voi valita pienestä suureen, ja askeleet, juomat ja uni piirtävät kaavion, kun tilaa on.',
        accent: '#0f766e'
      },
      {
        title: 'Tuo se, mitä sinulla jo on',
        text: 'Tuo Apple Health -viennit sekä FIT-, GPX-, KML/KMZ-, TCX- ja CSV-tiedostot yksitellen tai kokonaisina kansioina. CSV-tiedostossa voi olla vaa\'an punnitukset, unisovelluksen yöt, verenpaineloki, aterioiden taulukko, ruokaluettelo tai viedyt harjoitukset. Muualla kertynyt historiasi tulee mukanasi.',
        accent: '#2f6f9f'
      },
      {
        title: 'Tallenna aktiviteetteja ja treenejä',
        text: 'GPS-reitit offline-kartoilla, jotka kääntyvät ja seuraavat sinua, CoMapsin reaaliaikainen käännöskohtainen opastus ja suunniteltu reitti kartalla, BLE-syke-, kadenssi- ja tehoanturit, ääni-ilmoitukset, kierrokset ja toistojen laskenta. GPS-kävely, -juoksu tai -pyöräily voi keskeytyä ja jatkua itsestään. Tallennukselle voi asettaa tavoitteen: ajan, matkan, tahdin, intervallit, sykealueen tai energiankulutuksen. Treenisuunnitelman teet kerran ja käyt sen läpi ohjattuna treeninä: jokaiselle harjoitukselle omat sarjat, paino ja lepoaika, puhelin laskee toistot ja lepoaika laskee alaspäin. Tuotujen ja tallennettujen reittien korkeustiedot korjataan puhelimeen tallennettujen korkeusruutujen avulla. Minkä tahansa treenin voi viedä ilman reittiä TCX-, FIT- tai CSV-tiedostona. Health Connectiin kirjoitetaan vasta, kun tallennat.',
        accent: '#d95c3f'
      },
      {
        title: 'Toimii kellosi kanssa',
        text: 'Garmin-, Wear OS- ja Huawei-kellot sekä Xiaomi-vaaka synkronoituvat saman projektin OpenWatchin kautta, mikä tahansa muu puettava laite Gadgetbridgen tai valmistajan sovelluksen kautta. Kaikki päätyy Health Connectiin ja yhteen yhtenäiseen yhteenvetoon. Kun puhelimessa on OpenWatch, molemmilla sovelluksilla on yksi kehoprofiili ja päivittäinen juomatavoite, yhteenveto näyttää kellon akun ja synkronointipainikkeen, tallennus voi käyttää kellon sykettä, ja Wear OS -kellolla tallennetulle juoksulle näytetään juoksun dynamiikka.',
        accent: '#a07b00'
      },
      {
        title: 'Kirjaa luvut, jotka vain sinä tiedät',
        text: 'Koko kehonkoostumusmittaus painosta ja rasvasta kehon nesteeseen, pituus, verenpaine mittaustilanteineen, aamujen ja iltojen vertailuineen ja luokiteltuna valitsemasi ohjeiston mukaan (ACC/AHA, ESH, ESC tai ISH), HRV, verensokeri, VO2 max, ateriat, juomat, ruoat, joiden ravintoaineet määrität kerran ja jotka kirjaat annoksittain, minkä tahansa ravintoaineen päiväsummat suoraan syötettyinä, yön uni tai päiväunet sekä mindfulness-minuutit. Nopea käsin kirjaus, muistutukset ja aloitusnäytön widgetit.',
        accent: '#1f9d55'
      },
      {
        title: 'Terveysraportti lääkärin käteen',
        text: 'Valitse mittarit ja aikaväli, niin sovellus koostaa puhelimessasi PDF:n: kaaviot, tilastot ja kliiniset osiot verenpaineesta, verensokerista, treeneistä, unesta, kuukautiskierron seurannasta ja lääkkeistä. Jokainen kirjaamasi ravintoaine kuidusta seleeniin voi saada oman kaavionsa. Jaa tai tallenna se. Mitään ei ladata verkkoon.',
        accent: '#4f5d9e'
      },
      {
        title: 'Kierron seuranta, joka pysyy sinun omanasi',
        text: 'Päivän merkintään kirjaat vuodon, kivun, mielialan, energian, oireet, muistiinpanot ja testit, yksi asia kerrallaan. Seuraavien kuukautisten arvioidut vaihteluvälit perustuvat omaan historiaasi, ehkäisypillerin rytmi muistuttaa sinua ottopäivinä ja Health Connect säilyttää omat merkintänsä, kun taas päiväkirja pysyy puhelimessasi oman lupansa takana.',
        accent: '#b03a5b'
      },
      {
        title: 'Lääkkeet omalla aikataulullasi',
        text: 'Aikataulu voi olla joka päivä, tiettyinä viikonpäivinä, muutaman päivän välein tai tarvittaessa. Jokaisen annoksen muistutuksesta merkitset annoksen otetuksi, ohitat sen tai pyydät muistutuksen uudelleen 10 minuutin päästä, ja annosloki näyttää määrät ja kaavion. Sovellus voi laskea, paljonko kotona on jäljellä, ja muistutus kertoo, milloin on aika ostaa lisää. Vitamiinille tai ravintolisälle voi merkitä, mitä yksi tabletti sisältää, ja jokainen otettu annos lisää sen ravintoosi. Lääkkeiden nimiä ehdotetaan kirjoittaessasi julkisista rekistereistä, ja Android 14:ssä ja uudemmissa lääke on myös terveystiedoissasi.',
        accent: '#a3459a'
      },
      {
        title: 'Havainnot syntyvät puhelimessasi',
        text: 'Unipisteet, kehon energia ja päivän valmius lasketaan laitteella omiin perustasoihisi verraten. Kehon energia huomioi, kuinka hyvin nukuit (tehokkuus, hereillä oltu aika, syvä uni ja REM-uni), ei vain kuinka kauan. Mikään pilvipalvelu ei lue tietojasi kertoakseen, miten nukuit.',
        accent: '#6b5dd3'
      },
      {
        title: 'Paikallinen kopio Health Connectista',
        text: 'OpenVitals pitää kopion niistä Health Connectin tiedoista, joita se saa lukea, ja näkymät lukevat kopiota odottamatta Health Connectia, joten ne avautuvat nopeasti eikä pyyntöraja enää tyhjennä niitä. Mitä tallennat tai tuot, menee heti kopioon ja sieltä Health Connectiin niin nopeasti kuin se ottaa vastaan, joten suurikin Apple Health -vienti menee loppuun asti. Kopio pysyy puhelimessasi, ja kohdassa Asetukset, Varmuuskopio tallennat kaiken yhteen salasanalla salattuun tiedostoon, jonka pidät itselläsi.',
        accent: '#52606d'
      }
    ]
  },
  screens: {
    label: 'Kuvakaappauksia OpenVitalsista',
    eyebrow: 'Näkymiä sovelluksesta',
    title: 'Päivä yhdellä silmäyksellä ja tarkemmin silloin, kun sillä on väliä.',
    items: [
      {
        src: '/images/screens/fi/heart-rate-day.png',
        alt: 'OpenVitals: Syke',
        label: 'Syke'
      },
      {
        src: '/images/screens/fi/log-metrics.png',
        alt: 'OpenVitals: Lisää merkintä',
        label: 'Lisää merkintä'
      },
      {
        src: '/images/screens/fi/imports.png',
        alt: 'OpenVitals: Tuonti & vienti',
        label: 'Tuonti & vienti'
      },
      {
        src: '/images/screens/fi/health-report.png',
        alt: 'OpenVitals: Terveysraportti',
        label: 'Terveysraportti'
      }
    ]
  },
  reviews: {
    label: 'Google Play -arviot',
    eyebrow: 'Google Playsta',
    title: 'Mitä käyttäjät sanovat pidemmän käytön jälkeen.',
    text: 'Suoria lainauksia Google Playn julkisista arvioista, alkuperäisellä kielellään.',
    link: 'Lue kaikki arviot Google Playssa',
    trackLabel: 'Arvioiden karuselli, vieritä sivuttain nähdäksesi lisää',
    ratingLabel: '{rating} tähteä viidestä',
    translatedNote: 'Googlen kääntämä',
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
    eyebrow: 'Hanki OpenVitals',
    title: 'Asenna OpenVitals Androidille.',
    text: 'Valitse kanava sen mukaan, miten päivität sovelluksiasi. OpenVitals on saatavilla myös allekirjoitettuina julkaisuina, jos haluat ladata sen suoraan projektilta.',
    moreLabel: 'Lisää asennusohjeita',
    guide: 'Asennusohje',
    haleFdroid: 'Halen F-Droid-ohjelmalähde',
    cards: [
      {
        title: 'Google Play',
        text: 'Androidin tavallinen tapa asentaa ja päivittää sovelluksia.',
        hrefKey: 'playStore',
        badge: '/images/google-play-badge.png',
        alt: 'Lataa Google Playsta'
      },
      {
        title: 'F-Droid',
        text: 'Asenna vapaiden ja avoimen lähdekoodin Android-sovellusten kaupasta.',
        hrefKey: 'fdroid',
        badge: '/images/fdroid-badge.svg',
        alt: 'Lataa F-Droidista'
      },
      {
        title: 'Julkaisut GitHubissa',
        text: 'Lataa allekirjoitetut APK-tiedostot suoraan projektilta.',
        hrefKey: 'releases',
        badge: '/images/github-releases-badge.svg',
        alt: 'Lataa GitHubista'
      }
    ]
  },
  support: {
    eyebrow: 'Tue projektia',
    title: 'Auta OpenVitalsia kasvamaan.',
    text: 'Jätä myönteinen arvio Google Playhin, käännä Android-sovellus useammille ihmisille tai rahoita tämän vapaan ja avoimen lähdekoodin projektin jatkuvaa kehitystä, testausta, dokumentaatiota, julkaisuja ja ylläpitoa.',
    actionsLabel: 'Tue OpenVitalsia',
    review: 'Arvioi Google Playssa',
    translate: 'Käännä OpenVitals',
    liberapayAlt: 'Tue OpenVitalsia Liberapayssa',
    more: 'Muita tapoja tukea'
  },
  footer: {
    publisher: 'Julkaisija Hale MTÜ, voittoa tavoittelematon yhdistys.',
    nav: 'Alatunnisteen valikko',
    documentation: 'Dokumentaatio',
    privacy: 'Tietosuoja',
    source: 'Lähdekoodi',
    translate: 'Käännä',
    support: 'Tue'
  }
}

export default fi
