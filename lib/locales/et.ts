import type { Messages } from '../messages'

const et: Messages = {
  meta: {
    title: 'OpenVitals - Seadmes töötav tervisekokkuvõte Androidile',
    description:
      'OpenVitals on seadmes töötav Androidi rakendus, millega saad oma Health Connecti andmeid vaadata, logida, importida ja mõista ilma konto, reklaamide ja analüütikata.',
    ogDescription:
      'Seadmes töötav tervisekokkuvõte Androidile, mis põhineb Health Connectil. Pole kontot, reklaame ega analüütikat.',
    twitterDescription:
      'Seadmes töötavad tervisetööriistad Androidile ja sinu Health Connecti andmetele, ilma konto, reklaamide ja analüütikata.'
  },
  hale: {
    eyebrow: 'Tasuta võrguühenduseta terviserakendused Androidile',
    title: 'Sinu terviseandmed, sinu telefonis ja mitte kusagil mujal.',
    text: 'Hale MTÜ on mittetulundusühing rakenduste OpenVitals, OpenWatch ja OpenBridge taga. Rakendustes pole kontosid, reklaame, analüütikat ega pilve.',
    appsLabel: 'Rakendused',
    apps: {
      openvitals: { text: 'Töölaud. Loeb sinu Health Connecti kirjeid ja teeb neist päevavaate; impordib, salvestab ja logib, kõik telefonis.', link: 'OpenVitalsist lähemalt' },
      openwatch: { text: 'Seadmed. Seob Garmini, Wear OS-i ja Huawei kellad, Xiaomi kaalu, Omroni vererõhumõõtjad ning standardsed Bluetoothi terviseseadmed ja kopeerib nende salvestused Health Connecti.', link: 'OpenWatchist lähemalt' },
      openbridge: { text: 'Väljapääs. Valikuline rakendus, mis edastab OpenVitalsi jagatud andmed veebiteenustele. Samuti laadib see OpenVitalsi jaoks alla võrguühenduseta kaarte. Varajases faasis.', link: 'OpenBridge’ist lähemalt' }
    },
    metaTitle: 'Hale - Tasuta võrguühenduseta terviserakendused Androidile',
    metaDescription: 'Hale MTÜ on mittetulundusühing rakenduste OpenVitals, OpenWatch ja OpenBridge taga: tasuta avatud lähtekoodiga terviserakendused Androidile, ilma kontode, reklaamide ja pilveta.',
    principlesTitle: 'Mis on kolmel rakendusel ühist',
    principles: [
      { title: 'Ei kontot, ei Hale pilve', text: 'Midagi pole vaja registreerida ja Hale serverit pole. Sinu kirjed jäävad Androidi Health Connecti, kui sa ise neid edasi ei saada.' },
      { title: 'Rakendustes pole reklaame ega analüütikat', text: 'Üheski rakenduses pole jälgimis-SDK-sid ega äri sinu andmetega.' },
      { title: 'Vaba ja avatud lähtekoodiga', text: 'Iga rakendus on vaba tarkvara AGPL-3.0-or-later litsentsi all ja selle lähtekood on GitHubis.' },
      { title: 'Mittetulundusühingu hallata', text: 'Hale MTÜ on mittetulundusühing. Ühingu tulu läheb ainult põhikirjaliste eesmärkide täitmiseks ja seda ei jagata.' }
    ],
    aboutTitle: 'Halest',
    aboutText: 'Hale on vana ingliskeelne sõna, mis tähendab tervet, nagu väljendis „hale and hearty“. Ühing annab rakendused välja ning hoolitseb nende koodi ja kogukonna eest. Kirjuta aadressil hello@hale.ngo.'
  },
  openwatch: {
    metaTitle: 'OpenWatch - Kellad ja kaal Health Connecti jaoks',
    metaDescription: 'OpenWatch seob Garmini, Wear OS-i ja Huawei kellad, Xiaomi kaalu ning Omroni vererõhumõõtjad Bluetoothi kaudu ja kopeerib nende salvestused Health Connecti. Ilma kontota, ilma serverita, ilma internetiloata.',
    eyebrow: 'Kellad ja kaal Health Connecti jaoks',
    lede: 'OpenWatch seob sinu kella ja kaalu Bluetoothi kaudu, kopeerib nende salvestused Health Connecti ja haldab neid. Ilma kontota, ilma serverita, ilma internetiloata.',
    devicesTitle: 'Toetatud seadmed',
    devices: [
      { title: 'Garmini kellad', text: 'Tegevused, uni ja heaolu sünkroonitakse Garmini enda Bluetoothi-protokolliga, lisaks teavitused, muusika juhtimine, ilm, kalender, äratused ja kella otsimine.' },
      { title: 'Wear OS-i kellad', text: 'OpenWatchi kellarakendus salvestab pulsi, sammud ja korrused, GPS-iga treeningud koos eesmärgi, pulsitsoonide ja pulsi taastumise mõõtmisega, basseiniujumised ning öösel pulsi varieeruvuse ja Samsungi kellal ka SpO2 ja naha temperatuuri. Liikumisandurite abil arvutab see jooksu dünaamika, ujumise basseinipikkused ja tõmbed ning jõutreeningu seeriad ja kordused. Logi randmel vett, kaalu või vererõhku, mõõda kohe pulssi või HRV-d ja sünkrooni kõik puudutusega või ajakava järgi, iga öö kohta une hinnanguga.' },
      { title: 'Huawei ja Honori käevõrud', text: 'Huawei enda Bluetoothi protokolli kaudu, ilma Huawei rakenduse ja kontota: sammud, pulss, vere hapnikusisaldus, uni koos faasidega, pulsi varieeruvus ja treeningud koos marsruudiga sünkroonitakse Health Connecti, lisaks telefoni teavitused ja kõned, muusika juhtimine, ilm, kalender, äratused, sihverplaadid, kaamera päästik ja telefoni GPS treeningute jaoks. Proovitud HUAWEI Band 11-ga. Uus OpenWatch 0.10.0-s.' },
      { title: 'Xiaomi S400 kaal', text: 'Iga kaalumine salvestub kohe Health Connecti, olgu rakendus avatud või suletud. Keharasva, rasvavaba massi ja kehavett hindab telefon.' },
      { title: 'Omroni vererõhumõõtjad', text: 'X2+ Connect ja M2+ Connect, mida loetakse Omroni enda protokolli kaudu. Iga näit salvestub koos pulsiga Health Connecti varsti pärast mõõtmist, olgu rakendus avatud või suletud. Uus OpenWatchi versioonis 0.9.0.' },
      { title: 'Standardsed Bluetoothi seadmed', text: 'Pulsivööd, kaalud, vererõhumõõtjad ja glükomeetrid, mis kasutavad Bluetoothi standardseid terviseprofiile: nende näidud lähevad Health Connecti. Alates OpenWatchi versioonist 0.12.0 ka ratta kiiruse-, kadentsi- ja võimsusandurid ning jooksu jalaandurid treeningu jaoks, mille salvestad OpenVitalsis.' },
      { title: 'AirPods ja Beats LibrePodsi kaudu', text: 'Pulss, mida AirPods Pro 3 mõõdavad ja LibrePods Health Connecti kirjutab, loetakse tagasi reaalajas pulsina treeningule, mida OpenVitalsis salvestad. OpenWatch ei ühendu kõrvaklappidega ega kirjuta midagi. Uus OpenWatchi versioonis 0.11.0.' }
    ],
    privacyTitle: 'Kuhu sinu andmed lähevad',
    privacy: [
      { title: 'Internetiluba puudub', text: 'Telefonirakendus ei pääse internetti. Kõik liigub Bluetoothi kaudu seadme ja telefoni vahel.' },
      { title: 'Health Connecti', text: 'Mida seade salvestab, jõuab Androidi terviseandmete hoidlasse, kust OpenVitals ja iga rakendus, millele loa annad, seda lugeda saab.' },
      { title: 'Ülejäänu jääb telefoni', text: 'Mõõtmised, mida Health Connect hoida ei saa, näiteks stress või Body Battery, jäävad OpenWatchi enda andmebaasi.' }
    ],
    pairText: 'OpenWatchiga andmed tulevad; OpenVitalsiga sa neid vaatad.'
  },
  openbridge: {
    metaTitle: 'OpenBridge - OpenVitalsi andmete edastamine veebiteenustele',
    metaDescription: 'OpenBridge on valikuline Androidi rakendus, mis loeb OpenVitalsi jagatud andmeid, saab neid veebiteenustele edastada ja laadib OpenVitalsi jaoks alla võrguühenduseta kaarte. Varajases faasis.',
    eyebrow: 'Valikuline, varajases faasis',
    lede: 'OpenVitals ei ühendu kunagi internetti. OpenBridge on eraldi rakendus, mis seda suudab: ta loeb ainult seda, mida lubad OpenVitalsil jagada, ja saab selle veebiteenustele edastada. Samuti laadib see OpenVitalsi jaoks alla võrguühenduseta kaarte.',
    maps: {
      title: 'Võrguühenduseta kaardid OpenVitalsile',
      text: 'OpenVitals joonistab sinu marsruudid võrguühenduseta kaartidele, kuid ei saa neid ise alla laadida. OpenBridge laadib need telefonis alla ja annab OpenVitalsile üle.',
      cards: [
        { title: 'Vali piirkond', text: 'Vali maailmajagu, siis riik või selle osa, ning vaata, kui suur kaart on ja millal see tehti. Laadi see alla ja saada OpenVitalsile, mis impordib selle taustal.' },
        { title: 'Koos kõrguspaanidega', text: 'Kaardiga saavad kaasa tulla piirkonna kõrguspaanid. OpenVitals korrigeerib nende abil sinu marsruutide kõrgust. Väga suurte piirkondade puhul neid ei laadita.' },
        { title: 'Suured kaardid ja uuendused', text: 'Suured riigid on jagatud ka piirkondadeks ja OpenBridge ütleb, kui kaua suure kaardi allalaadimine võtab. Allalaadimine käib taustal ja jätkub katkestuse järel sealt, kus pooleli jäi. Kui on olemas uuem kaart, pakub OpenBridge seda.' }
      ]
    },
    satellites: {
      title: 'Satelliidiandmed Huawei kelladele',
      text: 'GPS-iga Huawei kell leiab oma asukoha sekunditega, kui telefon annab talle satelliitide orbiidid. OpenWatchil puudub internetiühendus, seepärast küsib ta neid OpenBridge’ilt. See on katseline, välja lülitatud, kuni sa selle sisse lülitad, ja vajab OpenBridge’i versiooni 0.3.0 ja OpenWatchi versiooni 0.12.0 või uuemat.',
      cards: [
        { title: 'Praegused orbiidid avalikest andmetest', text: 'Need põhinevad sellel, mida GPS-i, GLONASS-i, Galileo ja BeiDou satelliidid edastavad ja mida avaldab Saksamaa kartograafia ja geodeesia amet BKG. Need laaditakse alla ainult siis, kui kell neid küsib, kõige rohkem iga 15 minuti järel.' },
        { title: 'Prognoositud orbiidid Huaweilt', text: 'Teine lüliti lisab lähipäevade orbiidid, mida kell samuti küsib ja mida teeb ainult Huawei. Need tulevad Huawei serveritest, ilma Huawei kontota.' },
        { title: 'Enne saatmist kontrollitud', text: 'Valed satelliidiandmed on kelli rikkunud, seepärast kontrollitakse iga satelliiti. Vales kohas olev satelliit jäetakse välja ja kahtluse korral ei saa kell midagi.' }
      ]
    },
    stepsTitle: 'Kuidas ta andmed saab',
    steps: [
      'Lülita OpenVitalsi seadetes sisse jagamine teiste rakendustega. Algul on see väljas.',
      'Küsi OpenBridge’is gruppe, mida soovid jagada. Android küsib iga üheteistkümnest grupist ühe korra ja vastust saad hiljem tema seadetes muuta.',
      'Loe üht gruppi või kõiki: viimase nädala päevakokkuvõtted, viimase päeva mõõtmised, viimase kuu treeningud ja marsruudid.'
    ],
    privacyTitle: 'Kuhu sinu andmed lähevad',
    privacy: [
      { title: 'Midagi ei saadeta iseenesest', text: 'Terviseandmed lahkuvad telefonist alles siis, kui ühendad teenuse ja puudutad saatmise nuppu. Ükski teenus pole veel ühendatud.' },
      { title: 'Allalaadimised ilma terviseandmeteta', text: 'Serverid näevad, millist faili su telefon alla laadib, selle IP-aadressi ja rakenduse versiooni. Terviseandmeid ega marsruute neile ei saadeta.' },
      { title: 'Ilma kontota, ilma Hale serverita', text: 'Kaardid tulevad Mapsforge’i kaartide avalikust peegelserverist, satelliidiandmed BKG-lt ja ainult siis, kui selle sisse lülitad, ka Huaweilt.' }
    ],
    statusTitle: 'Kus asi on',
    statusText: 'Ükski veebiteenus pole veel ühendatud. Jagatud andmete lugemiseks on vaja OpenVitalsi versiooni 2.18.0 või uuemat, kaartide jaoks 2.22.3 või uuemat. Satelliidiandmed on katselised ja vajavad OpenBridge’i versiooni 0.3.0 ja OpenWatchi versiooni 0.12.0 või uuemat. Jälgi tööd GitHubis.'
  },
  websitePrivacy: {
    metaDescription: 'Mida hale.ngo külastamisel kogub: küpsisteta statistika, keeleküpsis ja majutuse logid.',
    title: 'Veebilehe privaatsus',
    intro: 'See teave käib veebilehe hale.ngo, mitte rakenduste kohta. Rakendustes pole analüütikat.',
    appsIntro: 'Igal rakendusel on oma privaatsuspoliitika:',
    sections: [
      {
        title: 'Kes vastutab',
        text: [
          'Mittetulundusühing Hale (Hale MTÜ), Eestis registreeritud mittetulundusühing, registrikood 80677610. Kontakt: hello@hale.ngo.'
        ]
      },
      {
        title: 'Veebilehe statistika',
        text: [
          'Külastuste mõõtmiseks kasutame teenust Plausible Analytics, mis töötleb neid andmeid meie nimel. See salvestab vaadatud lehe, veebilehe või kampaania, mille kaudu tulid, sinu brauseri, operatsioonisüsteemi ja seadme tüübi, ligikaudse asukoha (riik, piirkond ja linn), külastuse aja, kui kaugele sa kerid ja kui kauaks jääd. Samuti salvestab see klõpsud teistele veebilehtedele viivatel linkidel ja failide allalaadimised.',
          'Plausible ei kasuta küpsiseid ega salvesta sinu seadmesse midagi. Sinu IP-aadressi ja brauseri andmete (User-Agent) põhjal teeb see kindlaks asukoha ja seadme tüübi ning loob tunnuse, mis eristab külastusi. Tunnus põhineb juhuslikul väärtusel, mis kustutatakse iga 24 tunni järel. Plausible ei salvesta sinu IP-aadressi ega täielikku User-Agenti.',
          'Mõni aadress, näiteks hale.ngo/, suunab sind edasi veebilehe teisele lehele. Siis lisatakse lingile korraks selle lehe aadress, kust sa tulid, ilma otsinguparameetriteta, et saaksime mõõta, kust külastused tulevad. Uus leht eemaldab selle aadressiribalt.'
        ]
      },
      {
        title: 'Miks me statistikat kasutame',
        text: [
          'Kasutame seda, et mõista, kuidas inimesed veebilehe leiavad ja seda kasutavad, ning et seda paremaks muuta. Õiguslik alus on meie õigustatud huvi (isikuandmete kaitse üldmääruse artikli 6 lõike 1 punkt f).'
        ]
      },
      {
        title: 'Kus ja kui kaua statistikat hoitakse',
        text: [
          'Plausible hoiab külastajate andmeid ELis. Säilitame statistikat seni, kuni kasutame Plausible\'it, kui me seda varem ei kustuta.'
        ],
        link: { hrefKey: 'plausible', label: 'Plausible\'i andmepoliitika' }
      },
      {
        title: 'Keeleküpsis',
        text: [
          'Kui avad lehe, salvestab veebileht selle keele kuni üheks aastaks küpsisesse NEXT_LOCALE, et hale.ngo/ avaneks järgmisel korral samas keeles. Seda ei kasutata statistika jaoks ja saad selle brauseris kustutada.'
        ]
      },
      {
        title: 'Majutus ja annetusnupp',
        text: [
          'Veebileht on majutatud GitHub Pagesis. GitHub logib turvalisuse huvides külastajate IP-aadresse ja võib neid töödelda väljaspool ELi. Õiguslik alus on meie õigustatud huvi turvalise ja toimiva veebilehe vastu (isikuandmete kaitse üldmääruse artikli 6 lõike 1 punkt f).',
          'OpenVitalsi lehel olev annetusnupu pilt laaditakse aadressilt liberapay.com, seega saab Liberapay pildi laadimisel sinu IP-aadressi.'
        ],
        link: { hrefKey: 'github', label: 'GitHubi privaatsusteade' }
      },
      {
        title: 'Sinu õigused',
        text: [
          'Võid küsida meilt juurdepääsu oma isikuandmetele, nende parandamist, kustutamist või töötlemise piiramist. Samuti võid esitada nende töötlemisele vastuväite. Kirjuta aadressil hello@hale.ngo. Me ei pruugi suuta kindlaks teha, milline statistika on sinu oma, sest Plausible ei loo püsivat tunnust.',
          'Võid esitada kaebuse ka oma andmekaitseasutusele. Eestis on see Andmekaitse Inspektsioon.'
        ],
        link: { hrefKey: 'authority', label: 'Andmekaitse Inspektsioon' }
      }
    ],
    updated: 'Viimati uuendatud:'
  },
  banner: {
    text: 'Hale terviserakendused on kõigile tasuta.',
    link: 'Anneta tasuta terviserakenduste toetuseks.'
  },
  donate: {
    metaDescription: 'Miks Hale annetusi palub ja mida sinu annetus toetaks.',
    title: 'Miks me annetusi palume',
    why: [
      'Kui istuksime sinuga ühe laua taga, alustaksime sellest: Hale rakendused on tasuta ja soovime, et need jääksid kõigile tasuta. Neis pole reklaame ja me ei teeni sinu andmetega raha.',
      'Ühingu tegevus maksab siiski raha. Seni avaldatud raamatupidamise järgi on kogu tulu tulnud annetustest. 2026. aasta septembris ja oktoobris kulutasime rohkem, kui saime.',
      'Rakenduste kasutamiseks ei pea kunagi annetama. Aga kui neist on sulle abi ja saad 5 € loovutada, aitad meil tasuda järgmise arve. Aitäh!'
    ],
    button: 'Anneta Liberapay kaudu',
    supportTitle: 'Mida sinu annetus toetaks',
    supportText: 'Kõik annetused lähevad ühte kassasse, olenemata suurusest. Need aitavad tasuda Hale tegevuseks vajaliku eest, näiteks e-posti, failihoidla ja rakendusepoodide tasud.',
    plansIntro: 'Kui annetusi koguneb rohkem, soovime ka:',
    plans: [
      'luua oma CI-taristu ehk automaatse süsteemi, mis meie rakendusi koostab ja testib',
      'osta arenduseks ja testimiseks iOS-i seadmeid, et rakendus Apple\'i ökosüsteemis välja anda',
      'tasustada kaastöölisi',
      'maksta kaubamärgi eest'
    ],
    accountsText: 'Liberapays saad summa ise valida. Avaldame iga kuu oma avalikus raamatupidamises, kui palju saame ja kulutame.',
    reports: 'Vaata kuuaruandeid ja andmeid'
  },
  nav: {
    primary: 'Põhinavigatsioon',
    docs: 'Juhendid',
    blog: 'Blogi',
    donate: 'Annetajatele',
    menu: 'Menüü',
    closeMenu: 'Sulge menüü',
    install: 'Paigalda',
    home: 'Hale avaleht',
    language: 'Keel'
  },
  hero: {
    eyebrow: 'Seadmes töötavad tervisetööriistad Androidile',
    lede:
      'Privaatne Health Connecti kokkuvõte, millega saad oma terviseandmeid vaadata, logida, importida ja mõista ilma konto, reklaamide, analüütika ja OpenVitalsi pilveta.',
    install: 'Paigalda Androidile',
    docs: 'Loe juhendeid',
    actionsLabel: 'OpenVitalsi toimingud'
  },
  proof: {
    label: 'OpenVitalsi privaatsuslubadused',
    points: [
      'Pole OpenVitalsi pilvekontot',
      'Rakendusel pole internetiluba',
      'Pole reklaame ega sisseehitatud analüütikat',
      'Health Connect jääb peamiseks andmeallikaks'
    ]
  },
  intro: {
    eyebrow: 'Loodud inimestele, mitte profiilidele',
    title: 'Terviseandmed peavad olema sulle kasulikud, mitte jõudma kellegi teise andmebaasi.',
    text:
      'OpenVitals loeb toetatud Health Connecti kirjeid ja koondab need selgeteks päevavaadeteks ja üksikasjalikeks vaadeteks. Kontroll jääb sinu seadmesse: sina otsustad, milliseid lube annad ja millal midagi kirjutatakse.'
  },
  privacy: {
    eyebrow: 'Privaatsus',
    title: 'Pole kontot. Pole uudistevoogu. Pole varjatud andmeäri.',
    text:
      'Androidi rakendus tugineb selgetele kohalikele toimingutele. See loeb Health Connecti, salvestab rakenduse eelistused seadmesse ja kirjutab terviseandmeid alles siis, kui salvestad kirje, impordid faili, salvestad treeningu, muudad või kustutad midagi.',
    link: 'Vaata privaatsuse üksikasju',
    detailsLabel: 'Privaatsuse üksikasjad',
    items: [
      {
        title: 'Vaikimisi kohalik',
        text: 'Rakenduse kokkuvõte ei vaja OpenVitalsi serverit.'
      },
      {
        title: 'Ligipääs ainult sinu loal',
        text: 'Health Connecti load jäävad nähtavaks ja annad need teadlikult.'
      },
      {
        title: 'Avatud lähtekood',
        text: 'Androidi rakendus ja dokumentatsioon on saadaval GitHubis.'
      }
    ]
  },
  devices: {
    eyebrow: 'Kantavad nutiseadmed',
    title: 'Töötab sinu kellaga.',
    text:
      "Seo Garmini, Wear OS-i ja Huawei kellad ning Xiaomi kaal sama projekti OpenWatchiga või ühenda mis tahes muu kantav nutiseade Gadgetbridge'i või tootja ametliku rakenduse kaudu. Kõik jõuab Health Connecti ja OpenVitals koondab selle ühte privaatsesse kokkuvõttesse.",
    link: 'Kuidas Health Connecti sünkroonimine töötab',
    listLabel: 'Kellade ja andurite tugi',
    points: [
      {
        title: 'Iga kantav seade, mis kirjutab Health Connecti',
        text: 'Olgu see OpenWatch, Gadgetbridge või tootja ametlik rakendus: kui kaasrakendus sünkroonib andmed Health Connecti, näeb OpenVitals neid. Kui telefonis on OpenWatch, on mõlemal rakendusel üks kehaprofiil ja kokkuvõte näitab sinu kella koos aku ja sünkroonimisnupuga.'
      },
      {
        title: 'Uni, pulss, sammud ja treeningud',
        text: 'Kõik su kantava seadme näitajad jõuavad Health Connecti: unefaasid, pulss, HRV, sammud ja treeningud on koos ühes selges kokkuvõttes.'
      },
      {
        title: 'Reaalajas andurid OpenWatchi kaudu',
        text: 'Pulsivööd, ratta kiiruse-, kadentsi- ja võimsusandurid ning jooksu jalaandurid seotakse OpenWatchis ja need annavad OpenVitalsile treeningu salvestamise ajal reaalajas andmeid, nagu ka sinu kella pulss.'
      }
    ]
  },
  features: {
    eyebrow: 'Mida see teeb',
    title: 'Vaata, impordi, salvesta, logi ja mõista. Kõik telefonis.',
    cards: [
      {
        title: 'Kõik näitajad ühes kohas',
        text: 'Aktiivsus, uni, süda, keha, vedelikutarbimine, toitumine, tsükkel ja ravimid ühes päevakokkuvõttes. Trendid, statistika ja üksikasjalikud vaated on ühe puudutuse kaugusel, kui tahad teada, mis muutus. Iga paani suurust saab muuta väikesest suureni ning sammud, joogid ja uni joonistavad graafiku, kui ruumi on.',
        accent: '#0f766e'
      },
      {
        title: 'Too kaasa, mis sul juba olemas on',
        text: 'Impordi Apple Healthi ekspordid ning FIT-, GPX-, KML/KMZ-, TCX- ja CSV-failid ükshaaval või terve kausta korraga. CSV-fail võib sisaldada kaalu mõõtmisi, unerakenduse öid, vererõhu logi, toidukordade tabelit, toiduloendit või eksporditud treeninguid. Mujal kogunenud ajalugu tuleb sinuga kaasa.',
        accent: '#2f6f9f'
      },
      {
        title: 'Salvesta tegevusi ja treeninguid',
        text: 'GPS-marsruudid võrguühenduseta kaartidel, mis pöörlevad ja järgivad sind, CoMapsi reaalajas pöördejuhised koos kavandatud marsruudiga kaardil, BLE-pulsi-, sagedus- ja võimsusandurid, häälteated, ringid ja korduste lugemine. GPS-iga kõnd, jooks või rattasõit võib ise peatuda ja jätkuda. Salvestusel võib olla eesmärk: aeg, vahemaa, tempo, intervallid, pulsitsoon või energia. Treeningplaani koostad ühe korra ja läbid seda juhendatud treeninguna: igal harjutusel on oma seeriad, raskus ja puhkeaeg, telefon loeb kordusi ja puhkeajal jookseb pöördloendus. Imporditud ja salvestatud marsruutide kõrgust korrigeeritakse telefoni salvestatud kõrguspaanide abil. Iga treeningu saab ilma marsruudita eksportida TCX-, FIT- või CSV-failina. Health Connecti kirjutatakse alles siis, kui salvestad.',
        accent: '#d95c3f'
      },
      {
        title: 'Töötab sinu kellaga',
        text: "Garmini, Wear OS-i ja Huawei kellad ning Xiaomi kaal sünkroonivad sama projekti OpenWatchi kaudu, mis tahes muu kantav seade Gadgetbridge'i või tootja rakenduse kaudu. Kõik jõuab Health Connecti ja ühte ühisesse kokkuvõttesse. Kui telefonis on OpenWatch, on mõlemal rakendusel üks kehaprofiil ja päevane vee-eesmärk, kokkuvõte näitab kella akut koos sünkroonimisnupuga, salvestus saab kasutada kella pulssi ja Wear OS-i kellal salvestatud jooks näitab oma jooksudünaamikat.",
        accent: '#a07b00'
      },
      {
        title: 'Logi numbrid, mida tead ainult sina',
        text: 'Kehaanalüüsi kaalu kogu mõõtmine, kaalust ja keharasvast kehaveeni, pikkus, vererõhk koos mõõtmisolukorra, hommikute ja õhtute võrdluse ning sinu valitud juhise järgi määratud kategooriaga (ACC/AHA, ESH, ESC või ISH), HRV, veresuhkur, VO2 max, toidukorrad, joogid, toidud, mille toitained määrad ühe korra ja mida logid portsjonite kaupa, otse sisestatud mis tahes toitaine päevased kogused, öö uni või uinak ning teadveloleku minutid. Kiire käsitsi sisestus koos meeldetuletuste ja avakuva vidinatega.',
        accent: '#1f9d55'
      },
      {
        title: 'Tervisearuanne, mille saad arstile ulatada',
        text: 'Vali näitajad ja ajavahemik ning rakendus koostab sinu telefonis PDF-i: graafikud, statistika ja kliinilised osad vererõhu, veresuhkru, treeningute, une, tsükli jälgimise ja ravimite kohta. Iga toitaine, mida sa logid, kiudainetest seleenini, võib saada oma graafiku. Jaga või salvesta see. Midagi ei laadita üles.',
        accent: '#4f5d9e'
      },
      {
        title: 'Tsükli jälgimine, mis jääb sinu omaks',
        text: 'Päeva kirje veritsuse, valu, tuju, energia, sümptomite, märkuste ja testide jaoks, üks asi korraga. Järgmise menstruatsiooni hinnangulised vahemikud põhinevad sinu enda ajalool, rasestumisvastase tableti skeem tuletab sulle võtmispäevadel meelde ning Health Connect hoiab oma kirjeid, samal ajal kui päevik jääb sinu telefoni eraldi loa taha.',
        accent: '#b03a5b'
      },
      {
        title: 'Ravimid sinu ajakava järgi',
        text: 'Ajakava võib olla iga päev, kindlatel nädalapäevadel, iga paari päeva tagant või vajaduse korral. Iga annuse meeldetuletus laseb annuse võetuks märkida, vahele jätta või 10 minuti pärast uuesti meelde tuletada ning annuste logi näitab arve ja graafikut. Rakendus oskab lugeda, kui palju sul kodus alles on, ja meeldetuletus ütleb, millal on aeg juurde osta. Vitamiinile või toidulisandile saab märkida, mida üks tablett sisaldab, ja iga võetud annus lisab selle sinu toitumisse. Ravimite nimesid pakutakse kirjutamise ajal avalikest registritest ning Android 14 või uuemaga on ravim ka sinu meditsiinilistes andmetes.',
        accent: '#a3459a'
      },
      {
        title: 'Ülevaated, mis sünnivad sinu telefonis',
        text: 'Unehinded, kehaenergia ja igapäevane valmisolek arvutatakse seadmes sinu enda lähtetasemete põhjal. Kehaenergia arvestab, kui hästi sa magasid (efektiivsus, ärkvel oldud aeg, sügav uni ja REM-uni), mitte ainult seda, kui kaua. Ükski pilv ei loe sinu andmeid, et öelda, kuidas sa magasid.',
        accent: '#6b5dd3'
      },
      {
        title: 'Health Connecti kohalik koopia',
        text: 'OpenVitals hoiab koopiat Health Connecti kirjetest, mida tal on lubatud lugeda, ja ekraanid loevad seda koopiat Health Connecti ootamata, nii et need avanevad kiiresti ja piirmäär ei jäta neid enam tühjaks. Mida salvestad või impordid, jõuab kohe koopiasse ja sealt Health Connecti nii kiiresti, kui see vastu võtab, nii et ka suur Apple Healthi eksport jõuab lõpuni. Koopia jääb sinu telefoni ning jaotises Seaded, Varukoopia salvestad kõik ühte parooliga krüptitud faili, mille hoiad endale.',
        accent: '#52606d'
      }
    ]
  },
  screens: {
    label: 'OpenVitalsi ekraanipildid',
    eyebrow: 'Vaated rakendusest',
    title: 'Loodud päeva kiireks ülevaateks ja süvenemiseks siis, kui see on oluline.',
    items: [
      {
        src: '/images/screens/et/heart-rate-day.png',
        alt: 'OpenVitals: Pulss',
        label: 'Pulss'
      },
      {
        src: '/images/screens/et/log-metrics.png',
        alt: 'OpenVitals: Lisa kirje',
        label: 'Lisa kirje'
      },
      {
        src: '/images/screens/et/imports.png',
        alt: 'OpenVitals: Import ja eksport',
        label: 'Import ja eksport'
      },
      {
        src: '/images/screens/et/health-report.png',
        alt: 'OpenVitals: Tervisearuanne',
        label: 'Tervisearuanne'
      }
    ]
  },
  reviews: {
    label: 'Google Play arvustused',
    eyebrow: 'Google Playst',
    title: 'Mida inimesed ütlevad pärast pikemat kasutamist.',
    text: 'Tsiteeritud sõna-sõnalt Google Play avalikest arvustustest, algses keeles.',
    link: 'Loe kõiki arvustusi Google Plays',
    trackLabel: 'Arvustuste karussell, keri külgsuunas, et näha rohkem',
    ratingLabel: '{rating} tärni viiest',
    translatedNote: 'Tõlkinud Google',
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
    eyebrow: 'Hangi OpenVitals',
    title: 'Paigalda OpenVitals Androidile.',
    text: 'Vali kanal, mis sobib sellega, kuidas sa rakendusi uuendad. OpenVitals on saadaval ka allkirjastatud väljalasetena neile, kes eelistavad laadida otse projektist.',
    moreLabel: 'Veel paigaldusabi',
    guide: 'Paigaldusjuhend',
    haleFdroid: 'Hale F-Droidi hoidla',
    cards: [
      {
        title: 'Google Play',
        text: 'Androidi tavapärane viis rakendusi paigaldada ja uuendada.',
        hrefKey: 'playStore',
        badge: '/images/google-play-badge.png',
        alt: 'Laadi alla Google Play poest'
      },
      {
        title: 'F-Droid',
        text: 'Paigalda vaba ja avatud lähtekoodiga Androidi rakenduste poest.',
        hrefKey: 'fdroid',
        badge: '/images/fdroid-badge.svg',
        alt: 'Laadi alla F-Droidist'
      },
      {
        title: 'GitHubi väljalasked',
        text: 'Laadi allkirjastatud APK-failid otse projektist.',
        hrefKey: 'releases',
        badge: '/images/github-releases-badge.svg',
        alt: 'Laadi alla GitHubist'
      }
    ]
  },
  support: {
    eyebrow: 'Toeta projekti',
    title: 'Aita OpenVitalsil kasvada.',
    text: 'Jäta Google Plays positiivne arvustus, tõlgi Androidi rakendus rohkematele inimestele või rahasta selle vaba ja avatud lähtekoodiga projekti pidevat arendust, testimist, dokumentatsiooni, väljalaskeid ja hooldust.',
    actionsLabel: 'Toeta OpenVitalsit',
    review: 'Hinda Google Plays',
    translate: 'Tõlgi OpenVitals',
    liberapayAlt: 'Toeta OpenVitalsit Liberapays',
    more: 'Veel võimalusi toetada'
  },
  footer: {
    publisher: 'Välja andnud Hale MTÜ, mittetulundusühing.',
    nav: 'Jaluse navigatsioon',
    documentation: 'Dokumentatsioon',
    privacy: 'Privaatsus',
    source: 'Lähtekood',
    translate: 'Tõlgi',
    support: 'Toeta'
  }
}

export default et
