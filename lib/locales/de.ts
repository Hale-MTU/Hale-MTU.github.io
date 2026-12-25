import type { Messages } from '../messages'

const de: Messages = {
  meta: {
    title: 'OpenVitals - Gesundheitsübersicht für Android, lokal auf deinem Telefon',
    description:
      'OpenVitals ist eine Android-App, die lokal auf deinem Telefon arbeitet: Health-Connect-Daten ansehen, eintragen, importieren und verstehen, ohne Konto, Werbung oder Nutzungsanalyse.',
    ogDescription:
      'Eine Gesundheitsübersicht für Android, die lokal arbeitet und auf Health Connect aufbaut. Ohne Konto, Werbung oder Nutzungsanalyse.',
    twitterDescription:
      'Gesundheits-Tools für Android, die lokal mit deinen Health-Connect-Daten arbeiten. Ohne Konto, Werbung oder Nutzungsanalyse.'
  },
  hale: {
    eyebrow: 'Kostenlose Offline-Gesundheits-Apps für Android',
    title: 'Deine Gesundheitsdaten, auf deinem Telefon und nirgendwo sonst.',
    text: 'Hale MTÜ ist der gemeinnützige Verein hinter OpenVitals, OpenWatch und OpenBridge. Die Apps kommen ohne Konten, Werbung, Analytik und Cloud aus.',
    appsLabel: 'Die Apps',
    apps: {
      openvitals: { text: 'Das Dashboard. Liest deine Health-Connect-Einträge und macht daraus eine Tagesansicht; importiert, zeichnet auf und protokolliert, alles auf dem Telefon.', link: 'Über OpenVitals' },
      openwatch: { text: 'Die Geräte. Koppelt Garmin-, Wear-OS- und Huawei-Uhren, eine Xiaomi-Waage, Omron-Blutdruckmessgeräte und Gesundheitsgeräte mit Standard-Bluetooth-Profil und kopiert ihre Aufzeichnungen nach Health Connect.', link: 'Über OpenWatch' },
      openbridge: { text: 'Der Weg nach draußen. Eine optionale App, die von OpenVitals freigegebene Daten an Online-Dienste weitergibt. Sie lädt auch Offline-Karten für OpenVitals herunter. In früher Phase.', link: 'Über OpenBridge' }
    },
    metaTitle: 'Hale - Kostenlose Offline-Gesundheits-Apps für Android',
    metaDescription: 'Hale MTÜ ist der gemeinnützige Verein hinter OpenVitals, OpenWatch und OpenBridge: kostenlose Open-Source-Gesundheits-Apps für Android, ohne Konten, Werbung oder Cloud.',
    principlesTitle: 'Was die drei Apps gemeinsam haben',
    principles: [
      { title: 'Kein Konto, keine Hale-Cloud', text: 'Keine Anmeldung und kein Hale-Server. Deine Einträge bleiben in Androids Health Connect, außer du gibst sie selbst weiter.' },
      { title: 'Keine Werbung oder Analytik in den Apps', text: 'Keine Tracking-SDKs in irgendeiner App und kein Geschäft mit deinen Daten.' },
      { title: 'Frei und quelloffen', text: 'Jede App ist freie Software unter der AGPL-3.0-or-later, mit ihrem Quellcode auf GitHub.' },
      { title: 'Getragen von einem gemeinnützigen Verein', text: 'Hale MTÜ ist ein gemeinnütziger Verein. Seine Einnahmen dienen nur seinen Zwecken und werden nie ausgeschüttet.' }
    ],
    aboutTitle: 'Über Hale',
    aboutText: 'Hale ist das alte englische Wort für gesund, wie in „hale and hearty“. Der Verein veröffentlicht die Apps und kümmert sich um ihren Code und ihre Gemeinschaft. Schreib an hello@hale.ngo.'
  },
  openwatch: {
    metaTitle: 'OpenWatch - Uhren und eine Waage für Health Connect',
    metaDescription: 'OpenWatch koppelt Garmin-, Wear-OS- und Huawei-Uhren, eine Xiaomi-Waage und Omron-Blutdruckmessgeräte per Bluetooth und kopiert ihre Aufzeichnungen nach Health Connect. Ohne Konto, ohne Server, ohne Internetberechtigung.',
    eyebrow: 'Uhren und eine Waage für Health Connect',
    lede: 'OpenWatch koppelt deine Uhr und deine Waage per Bluetooth, kopiert ihre Aufzeichnungen nach Health Connect und verwaltet sie. Ohne Konto, ohne Server, ohne Internetberechtigung.',
    devicesTitle: 'Die unterstützten Geräte',
    devices: [
      { title: 'Garmin-Uhren', text: 'Aktivitäten, Schlaf und Wellness über Garmins eigenes Bluetooth-Protokoll synchronisiert, dazu Benachrichtigungen, Musiksteuerung, Wetter, Kalender, Wecker und Uhr finden.' },
      { title: 'Wear-OS-Uhren', text: 'Die OpenWatch-Uhren-App zeichnet Herzfrequenz, Schritte und Etagen auf, Trainings mit GPS, einem Ziel, Herzfrequenzzonen und einer Messung des Erholungspulses, Schwimmen im Becken und nachts die Herzfrequenzvariabilität, auf einer Samsung-Uhr auch SpO2 und Hauttemperatur. Aus den Bewegungssensoren berechnet sie die Laufdynamik, beim Schwimmen Bahnen und Züge und beim Krafttraining Sätze und Wiederholungen. Trag Wasser, Gewicht oder Blutdruck am Handgelenk ein, miss Herzfrequenz oder HRV als Einzelmessung und synchronisiere alles per Tipp oder nach Zeitplan, mit geschätztem Schlaf jede Nacht.' },
      { title: 'Huawei- und Honor-Armbänder', text: 'Über Huaweis eigenes Bluetooth-Protokoll, ohne Huawei-App oder -Konto: Schritte, Herzfrequenz, Blutsauerstoff, Schlaf mit Phasen, HRV und Trainings mit Route werden mit Health Connect synchronisiert, dazu Benachrichtigungen und Anrufe des Telefons, Musiksteuerung, Wetter, Kalender, Wecker, Zifferblätter, ein Kamera-Auslöser und das Telefon-GPS für Trainings. Getestet mit einem HUAWEI Band 11. Neu in OpenWatch 0.10.0.' },
      { title: 'Xiaomi-Waage S400', text: 'Jede Wägung landet sofort in Health Connect, ob die App offen ist oder nicht. Körperfett, Magermasse und Körperwasser schätzt das Telefon.' },
      { title: 'Omron-Blutdruckmessgeräte', text: 'X2+ Connect und M2+ Connect, über Omrons eigenes Protokoll gelesen. Jede Messung landet mit ihrem Puls kurz nach dem Messen in Health Connect, ob die App offen ist oder nicht. Neu in OpenWatch 0.9.0.' },
      { title: 'Standard-Bluetooth-Geräte', text: 'Herzfrequenzgurte, Waagen, Blutdruck- und Blutzuckermessgeräte, die die Standard-Gesundheitsprofile von Bluetooth beherrschen: ihre Messwerte landen in Health Connect. Seit OpenWatch 0.12.0 auch Geschwindigkeits-, Trittfrequenz- und Leistungssensoren am Fahrrad und Laufsensoren, für ein Training, das du in OpenVitals aufzeichnest.' },
      { title: 'AirPods und Beats über LibrePods', text: 'Die Herzfrequenz, die AirPods Pro 3 messen und LibrePods in Health Connect schreibt, wird als Live-Herzfrequenz für ein Training zurückgelesen, das du in OpenVitals aufzeichnest. OpenWatch verbindet sich nicht mit den Ohrhörern und schreibt nichts. Neu in OpenWatch 0.11.0.' }
    ],
    privacyTitle: 'Wohin deine Daten gehen',
    privacy: [
      { title: 'Keine Internetberechtigung', text: 'Die Telefon-App kann das Internet nicht erreichen. Alles läuft per Bluetooth zwischen Gerät und Telefon.' },
      { title: 'Nach Health Connect', text: 'Was ein Gerät aufzeichnet, landet in Androids Gesundheitsspeicher, wo OpenVitals und jede App, die du zulässt, es lesen kann.' },
      { title: 'Der Rest bleibt auf dem Telefon', text: 'Messwerte, die Health Connect nicht aufnehmen kann, etwa Stress oder Body Battery, bleiben in der eigenen Datenbank von OpenWatch.' }
    ],
    pairText: 'Mit OpenWatch kommen die Daten herein; mit OpenVitals schaust du sie dir an.'
  },
  openbridge: {
    metaTitle: 'OpenBridge - OpenVitals-Daten an Online-Dienste weitergeben',
    metaDescription: 'OpenBridge ist eine optionale Android-App, die von OpenVitals freigegebene Daten liest, sie an Online-Dienste weitergeben kann und Offline-Karten für OpenVitals herunterlädt. In früher Phase.',
    eyebrow: 'Optional, in früher Phase',
    lede: 'OpenVitals geht nie ins Internet. OpenBridge ist die separate App, die es kann: Sie liest nur, was du OpenVitals freigeben lässt, und kann es an Online-Dienste weitergeben. Sie lädt auch Offline-Karten für OpenVitals herunter.',
    maps: {
      title: 'Offline-Karten für OpenVitals',
      text: 'OpenVitals zeichnet deine Routen auf Offline-Karten, kann sie aber nicht herunterladen. OpenBridge lädt sie direkt auf dem Telefon herunter und übergibt sie an OpenVitals.',
      cards: [
        { title: 'Region wählen', text: 'Wähle einen Kontinent, dann ein Land oder einen Teil davon, und sieh, wie groß die Karte ist und wann sie erstellt wurde. Lade sie herunter und sende sie an OpenVitals, das sie im Hintergrund importiert.' },
        { title: 'Mit Höhenkacheln', text: 'Auf Wunsch kommen die Höhenkacheln der Region gleich mit. OpenVitals korrigiert damit die Höhenwerte deiner Routen. Für sehr große Regionen gibt es keine.' },
        { title: 'Große Karten und Updates', text: 'Große Länder sind auch in Regionen aufgeteilt, und bei einer großen Karte sagt OpenBridge, wie lange sie braucht. Der Download läuft im Hintergrund und macht nach einer Unterbrechung dort weiter, wo er aufgehört hat. Gibt es eine neuere Karte, bietet OpenBridge sie an.' }
      ]
    },
    satellites: {
      title: 'Satellitendaten für Huawei-Uhren',
      text: 'Eine Huawei-Uhr mit GPS findet ihre Position in Sekunden, wenn das Telefon ihr die Bahnen der Satelliten gibt. OpenWatch hat keinen Internetzugang und fragt deshalb OpenBridge. Das ist experimentell, ausgeschaltet, bis du es einschaltest, und braucht OpenBridge 0.3.0 und OpenWatch 0.12.0 oder neuer.',
      cards: [
        { title: 'Aktuelle Bahnen aus öffentlichen Daten', text: 'Aus dem, was die Satelliten von GPS, GLONASS, Galileo und BeiDou senden, veröffentlicht vom Bundesamt für Kartographie und Geodäsie (BKG). Heruntergeladen wird nur, wenn die Uhr danach fragt, höchstens alle 15 Minuten.' },
        { title: 'Vorhergesagte Bahnen von Huawei', text: 'Ein zweiter Schalter ergänzt die Bahnen für die nächsten Tage, nach denen die Uhr auch fragt und die nur Huawei erstellt. Sie kommen von Huaweis Servern, ohne Huawei-Konto.' },
        { title: 'Vor dem Senden geprüft', text: 'Falsche Satellitendaten haben schon Uhren beschädigt, deshalb wird jeder Satellit geprüft. Ist einer nicht am erwarteten Ort, wird er weggelassen, und im Zweifel bekommt die Uhr nichts.' }
      ]
    },
    stepsTitle: 'Wie sie an die Daten kommt',
    steps: [
      'Schalte in den Einstellungen von OpenVitals das Teilen mit anderen Apps ein. Es ist zunächst aus.',
      'Fordere in OpenBridge die Gruppen an, die du teilen willst. Android fragt einmal für jede der elf Gruppen, und du kannst die Antwort später in seinen Einstellungen ändern.',
      'Lies eine Gruppe oder alle: Tageswerte der letzten Woche, Messpunkte des letzten Tages, Einheiten und Routen des letzten Monats.'
    ],
    privacyTitle: 'Wohin deine Daten gehen',
    privacy: [
      { title: 'Nichts wird von allein gesendet', text: 'Gesundheitsdaten verlassen dein Telefon erst, wenn du einen Dienst verbindest und auf Senden tippst. Noch ist kein Dienst angebunden.' },
      { title: 'Downloads ohne Gesundheitsdaten', text: 'Die Server sehen, welche Datei dein Telefon herunterlädt, seine IP-Adresse und die App-Version. Gesundheitsdaten und Routen werden nicht an sie gesendet.' },
      { title: 'Kein Konto, kein Hale-Server', text: 'Karten kommen von einem öffentlichen Spiegelserver der Mapsforge-Karten, Satellitendaten vom BKG und, nur wenn du es einschaltest, von Huawei.' }
    ],
    statusTitle: 'Wo sie steht',
    statusText: 'Noch ist kein Online-Dienst angebunden. Zum Lesen freigegebener Daten brauchst du OpenVitals 2.18.0 oder neuer, für Karten 2.22.3 oder neuer. Satellitendaten sind experimentell und brauchen OpenBridge 0.3.0 und OpenWatch 0.12.0 oder neuer. Verfolge die Arbeit auf GitHub.'
  },
  websitePrivacy: {
    metaDescription: 'Was hale.ngo bei deinem Besuch erfasst: Statistiken ohne Cookies, ein Sprach-Cookie und Hosting-Protokolle.',
    title: 'Datenschutz auf der Website',
    intro: 'Diese Hinweise gelten für die Website hale.ngo, nicht für die Apps. Die Apps enthalten keine Analytik.',
    appsIntro: 'Jede App hat ihre eigene Datenschutzerklärung:',
    sections: [
      {
        title: 'Wer verantwortlich ist',
        text: [
          'Mittetulundusühing Hale (Hale MTÜ), ein in Estland eingetragener gemeinnütziger Verein, Registernummer 80677610. Kontakt: hello@hale.ngo.'
        ]
      },
      {
        title: 'Website-Statistiken',
        text: [
          'Wir messen Besuche mit Plausible Analytics, das diese Daten in unserem Auftrag verarbeitet. Erfasst werden die aufgerufene Seite, die Website oder Kampagne, über die du gekommen bist, dein Browser, Betriebssystem und Gerätetyp, dein ungefährer Standort (Land, Region und Stadt), der Zeitpunkt deines Besuchs, wie weit du scrollst und wie lange du bleibst. Auch Klicks auf Links zu anderen Websites und Datei-Downloads werden erfasst.',
          'Plausible setzt keine Cookies und speichert nichts auf deinem Gerät. Aus deiner IP-Adresse und deinen Browserangaben (User-Agent) ermittelt Plausible Standort und Gerätetyp und erstellt eine Kennung, um Besuche zu unterscheiden. Die Kennung beruht auf einem Zufallswert, der alle 24 Stunden gelöscht wird. Plausible speichert weder deine IP-Adresse noch den vollständigen User-Agent.',
          'Manche Adressen wie hale.ngo/ leiten dich auf eine andere Seite der Website weiter. Dabei wird dem Link kurz die Adresse der Seite, von der du kommst, ohne deren Suchparameter hinzugefügt. So können wir messen, woher Besuche kommen. Die neue Seite entfernt sie aus der Adressleiste.'
        ]
      },
      {
        title: 'Warum wir Statistiken nutzen',
        text: [
          'Wir möchten verstehen, wie Menschen die Website finden und nutzen, und sie verbessern. Rechtsgrundlage ist unser berechtigtes Interesse daran (Art. 6 Abs. 1 lit. f DSGVO).'
        ]
      },
      {
        title: 'Wo und wie lange Statistiken gespeichert werden',
        text: [
          'Plausible speichert Besucherdaten in der EU. Wir bewahren die Statistiken auf, solange wir Plausible nutzen, sofern wir sie nicht früher löschen.'
        ],
        link: { hrefKey: 'plausible', label: 'Datenrichtlinie von Plausible' }
      },
      {
        title: 'Sprach-Cookie',
        text: [
          'Wenn du eine Seite öffnest, speichert die Website deren Sprache bis zu ein Jahr lang im Cookie NEXT_LOCALE, damit hale.ngo/ beim nächsten Mal in dieser Sprache erscheint. Es wird nicht für Statistiken verwendet und du kannst es im Browser löschen.'
        ]
      },
      {
        title: 'Hosting und Spendenbutton',
        text: [
          'Die Website wird auf GitHub Pages gehostet. GitHub protokolliert die IP-Adressen der Besucher aus Sicherheitsgründen und kann sie außerhalb der EU verarbeiten. Rechtsgrundlage ist unser berechtigtes Interesse an einer sicheren, funktionierenden Website (Art. 6 Abs. 1 lit. f DSGVO).',
          'Das Bild des Spendenbuttons auf der OpenVitals-Seite wird von liberapay.com geladen. Dabei erhält Liberapay deine IP-Adresse.'
        ],
        link: { hrefKey: 'github', label: 'Datenschutzerklärung von GitHub' }
      },
      {
        title: 'Deine Rechte',
        text: [
          'Du kannst von uns Auskunft über deine personenbezogenen Daten sowie ihre Berichtigung, Löschung oder die Einschränkung ihrer Verarbeitung verlangen. Außerdem kannst du der Verarbeitung widersprechen. Schreib an hello@hale.ngo. Möglicherweise können wir nicht feststellen, welche Statistiken zu dir gehören, weil Plausible keine dauerhafte Kennung erstellt.',
          'Du kannst dich auch bei deiner Datenschutzbehörde beschweren. In Estland ist das die Datenschutzinspektion.'
        ],
        link: { hrefKey: 'authority', label: 'Estnische Datenschutzinspektion' }
      }
    ],
    updated: 'Zuletzt aktualisiert:'
  },
  banner: {
    text: 'Die Gesundheits-Apps von Hale sind für alle kostenlos.',
    link: 'Spende für kostenlose Gesundheits-Apps.'
  },
  donate: {
    metaDescription: 'Warum Hale um Spenden bittet und was deine Spende unterstützen würde.',
    title: 'Warum wir um Spenden bitten',
    why: [
      'Säßen wir dir am Tisch gegenüber, würden wir so anfangen: Die Apps von Hale sind kostenlos, und das sollen sie für alle bleiben. Sie enthalten keine Werbung, und wir verdienen kein Geld mit deinen Daten.',
      'Trotzdem kostet der Verein Geld. Laut unserer bisher veröffentlichten Buchführung stammen alle Einnahmen aus Spenden. Im September und Oktober 2026 haben wir mehr ausgegeben als eingenommen.',
      'Du musst nie spenden, um die Apps zu nutzen. Wenn sie dir aber helfen und du 5 € übrig hast, hilfst du uns, die nächste Rechnung zu bezahlen. Danke.'
    ],
    button: 'Mit Liberapay spenden',
    supportTitle: 'Was deine Spende unterstützen würde',
    supportText: 'Alle Spenden kommen in einen Topf, egal wie hoch sie sind. Sie helfen uns, das zu bezahlen, was wir für den Betrieb von Hale brauchen, etwa E-Mail, Dateispeicher und App-Store-Gebühren.',
    plansIntro: 'Wenn mehr Spenden eingehen, möchten wir außerdem:',
    plans: [
      'eine eigene Infrastruktur für CI aufbauen, das automatische System, das unsere Apps baut und testet',
      'iOS-Geräte für Entwicklung und Tests kaufen, um die App im Apple-Ökosystem zu veröffentlichen',
      'Mitwirkende belohnen',
      'eine Marke bezahlen'
    ],
    accountsText: 'Auf Liberapay kannst du den Betrag selbst wählen. Jeden Monat veröffentlichen wir in unserer öffentlichen Buchführung, was wir einnehmen und ausgeben.',
    reports: 'Monatsberichte und Daten ansehen'
  },
  nav: {
    primary: 'Hauptnavigation',
    docs: 'Doku',
    blog: 'Blog',
    donate: 'Für Spendende',
    menu: 'Menü',
    closeMenu: 'Menü schließen',
    install: 'Installieren',
    home: 'Hale Startseite',
    language: 'Sprache'
  },
  hero: {
    eyebrow: 'Gesundheits-Tools für Android, die lokal arbeiten',
    lede:
      'Eine private Übersicht für Health Connect, mit der du deine Gesundheitsdaten ansiehst, einträgst, importierst und verstehst. Ohne Konto, Werbung, Nutzungsanalyse und ohne OpenVitals-Cloud.',
    install: 'Auf Android installieren',
    docs: 'Dokumentation lesen',
    actionsLabel: 'OpenVitals-Aktionen'
  },
  proof: {
    label: 'Datenschutzzusagen von OpenVitals',
    points: [
      'Kein Cloud-Konto bei OpenVitals',
      'Keine Internetberechtigung in der App',
      'Keine Werbung, keine eingebaute Nutzungsanalyse',
      'Health Connect bleibt die maßgebliche Datenquelle'
    ]
  },
  intro: {
    eyebrow: 'Für Menschen gemacht, nicht für Profile',
    title: 'Gesundheitsdaten sollen dir nützen, ohne in fremden Datensammlungen zu landen.',
    text:
      'OpenVitals liest unterstützte Einträge aus Health Connect und macht daraus übersichtliche Tagesansichten und Detailseiten. Die Kontrolle bleibt bei dir auf dem Gerät: Du entscheidest, welche Berechtigungen du erteilst und wann etwas geschrieben wird.'
  },
  privacy: {
    eyebrow: 'Datenschutz',
    title: 'Kein Konto. Kein soziales Netzwerk. Kein Datenhandel im Hintergrund.',
    text:
      'Die Android-App setzt auf klare, lokale Abläufe. Sie liest Health Connect, speichert App-Einstellungen auf dem Gerät und schreibt Gesundheitsdaten nur, wenn du speicherst, importierst, aufzeichnest, bearbeitest oder löschst.',
    link: 'Details zum Datenschutz ansehen',
    detailsLabel: 'Datenschutzdetails',
    items: [
      {
        title: 'Standardmäßig lokal',
        text: 'Für die Übersicht in der App braucht es keinen OpenVitals-Server.'
      },
      {
        title: 'Zugriff nur mit deiner Erlaubnis',
        text: 'Health-Connect-Berechtigungen bleiben sichtbar und werden bewusst erteilt.'
      },
      {
        title: 'Open Source',
        text: 'Die Android-App und die Dokumentation findest du auf GitHub.'
      }
    ]
  },
  devices: {
    eyebrow: 'Wearables',
    title: 'Funktioniert mit deiner Uhr.',
    text:
      'Kopple Garmin-, Wear-OS- und Huawei-Uhren und die Xiaomi-Waage in OpenWatch aus demselben Projekt, oder verbinde jedes andere Wearable über Gadgetbridge oder die offizielle App des Herstellers. Alles fließt in Health Connect, und OpenVitals führt es in einer privaten Übersicht zusammen.',
    link: 'So funktioniert die Synchronisierung mit Health Connect',
    listLabel: 'Unterstützte Uhren und Sensoren',
    points: [
      {
        title: 'Jedes Wearable, das in Health Connect schreibt',
        text: 'Ob über OpenWatch, Gadgetbridge oder die offizielle App des Herstellers: Wenn die Begleit-App mit Health Connect synchronisiert, sieht OpenVitals die Daten. Mit OpenWatch auf dem Telefon teilen sich beide Apps ein Körperprofil, und die Übersicht zeigt deine Uhr mit Akku und einer Schaltfläche zum Synchronisieren.'
      },
      {
        title: 'Schlaf, Herzfrequenz, Schritte und Trainings',
        text: 'Alle Messwerte deines Wearables landen in Health Connect: Schlafphasen, Herzfrequenz, HRV, Schritte und Trainings erscheinen in einer klaren Übersicht.'
      },
      {
        title: 'Live-Sensoren über OpenWatch',
        text: 'Herzfrequenzgurte, Geschwindigkeits-, Trittfrequenz- und Leistungssensoren am Fahrrad sowie Laufsensoren koppelst du in OpenWatch. Sie liefern OpenVitals Live-Werte, während du ein Training aufzeichnest, ebenso wie die Herzfrequenz deiner Uhr.'
      }
    ]
  },
  features: {
    eyebrow: 'Was die App kann',
    title: 'Ansehen, importieren, aufzeichnen, eintragen und verstehen. Alles auf dem Telefon.',
    cards: [
      {
        title: 'Alle Messwerte an einem Ort',
        text: 'Aktivität, Schlaf, Herz, Körper, Hydrierung, Ernährung, Zyklus und Medikamente auf einer Tagesübersicht. Trends, Statistiken und Detailseiten sind nur einen Tipp entfernt, wenn du wissen willst, was sich verändert hat. Jede Kachel lässt sich von klein bis groß einstellen, und Schritte, Getränke und Schlaf zeigen ein Diagramm, wenn sie Platz haben.',
        accent: '#0f766e'
      },
      {
        title: 'Importiere, was du schon hast',
        text: 'Übernimm Exporte aus Apple Health sowie FIT-, GPX-, KML/KMZ-, TCX- und CSV-Dateien, einzeln oder als ganze Ordner. Eine CSV-Datei kann die Messungen einer Waage, die Nächte einer Schlaf-App, ein Blutdruckprotokoll, eine Tabelle deiner Mahlzeiten, eine Lebensmittelliste oder exportierte Trainings enthalten. Was du anderswo gesammelt hast, kommt mit.',
        accent: '#2f6f9f'
      },
      {
        title: 'Aktivitäten und Trainings aufzeichnen',
        text: 'GPS-Routen auf Offline-Karten, die sich mitdrehen und dir folgen, Live-Abbiegehinweise von CoMaps mit der geplanten Route auf der Karte, BLE-Sensoren für Herzfrequenz, Trittfrequenz und Leistung, Sprachansagen, Runden und Wiederholungszählung. Ein Spaziergang, Lauf oder eine Radfahrt mit GPS kann von selbst pausieren und weiterlaufen. Eine Aufzeichnung kann ein Ziel haben: eine Zeit, eine Strecke, ein Tempo, Intervalle, eine Herzfrequenzzone oder Energie. Trainingspläne legst du einmal an und absolvierst sie als geführte Einheiten: Sätze, Gewicht und Pause pro Übung, das Telefon zählt die Wiederholungen, und Pausen laufen als Countdown. Importierte und aufgezeichnete Routen erhalten korrigierte Höhenwerte aus Höhenkacheln, die auf dem Telefon gespeichert sind. Jedes Training lässt sich ohne Route als TCX, FIT oder CSV exportieren. In Health Connect wird erst geschrieben, wenn du speicherst.',
        accent: '#d95c3f'
      },
      {
        title: 'Funktioniert mit deiner Uhr',
        text: 'Garmin-, Wear-OS- und Huawei-Uhren und die Xiaomi-Waage synchronisieren über OpenWatch aus demselben Projekt, jedes andere Wearable über Gadgetbridge oder die App des Herstellers. Alles landet in Health Connect und in einer gemeinsamen Übersicht. Mit OpenWatch auf dem Telefon teilen sich beide Apps ein Körperprofil und das tägliche Trinkziel, die Übersicht zeigt den Akku deiner Uhr mit einer Schaltfläche zum Synchronisieren, eine Aufzeichnung kann die Herzfrequenz der Uhr nutzen, und ein auf einer Wear-OS-Uhr aufgezeichneter Lauf zeigt seine Laufdynamik.',
        accent: '#a07b00'
      },
      {
        title: 'Trag die Werte ein, die nur du kennst',
        text: 'Die ganze Messung einer Körperanalysewaage, von Gewicht und Körperfett bis Körperwasser, Größe, Blutdruck mit Messumständen, einem Vergleich von morgens und abends und Kategorien nach der Leitlinie deiner Wahl (ACC/AHA, ESH, ESC oder ISH), HRV, Blutzucker, VO2 max, Mahlzeiten, Getränke, Lebensmittel, die du einmal mit ihren Nährstoffen anlegst und dann portionsweise einträgst, Tagessummen beliebiger Nährstoffe direkt eingegeben, eine Nacht Schlaf oder ein Nickerchen, und Achtsamkeitsminuten. Schnell von Hand eingetragen, mit Erinnerungen und Widgets für den Startbildschirm.',
        accent: '#1f9d55'
      },
      {
        title: 'Ein Gesundheitsbericht für deinen Arzt',
        text: 'Wähle Messwerte und einen Zeitraum, und die App erstellt auf deinem Telefon ein PDF: Diagramme, Statistiken und klinische Abschnitte zu Blutdruck, Blutzucker, Trainings, Schlaf, Zyklusverfolgung und Medikamenten. Jeder Nährstoff, den du erfasst, von Ballaststoffen bis Selen, kann ein eigenes Diagramm bekommen. Teile oder speichere es. Hochgeladen wird nichts.',
        accent: '#4f5d9e'
      },
      {
        title: 'Zyklusverfolgung, die dir gehört',
        text: 'Ein Tagesprotokoll für Blutung, Schmerz, Stimmung, Energie, Symptome, Notizen und Tests, eins nach dem anderen eingetragen. Die geschätzten Zeiträume für die nächste Periode beruhen auf deiner eigenen Historie, ein Pillenschema erinnert dich an den Einnahmetagen, und Health Connect behält seine Einträge, während das Tagebuch mit eigener Berechtigung geschützt auf deinem Telefon bleibt.',
        accent: '#b03a5b'
      },
      {
        title: 'Medikamente nach deinem Zeitplan',
        text: 'Zeitpläne für jeden Tag, bestimmte Wochentage, alle paar Tage oder bei Bedarf. Bei der Erinnerung zu jeder Dosis markierst du sie als genommen, lässt sie aus oder wirst in 10 Minuten erneut erinnert, und das Dosisprotokoll zeigt Zahlen und ein Diagramm. Auf Wunsch zählt die App, wie viel du noch zu Hause hast, und die Erinnerung sagt, wann es Zeit für Nachschub ist. Bei einem Vitamin oder Nahrungsergänzungsmittel kannst du angeben, was eine Tablette enthält, und jede genommene Dosis fügt es deiner Ernährung hinzu. Medikamentennamen kommen beim Tippen aus öffentlichen Registern, und ab Android 14 steht ein Medikament auch in deinen medizinischen Unterlagen.',
        accent: '#a3459a'
      },
      {
        title: 'Einblicke, auf deinem Telefon berechnet',
        text: 'Schlafwerte, Körperenergie und tägliche Bereitschaft werden auf dem Gerät berechnet, gemessen an deinen eigenen Basiswerten. Körperenergie berücksichtigt, wie gut du geschlafen hast (Effizienz, Wachzeit, Tief- und REM-Schlaf), nicht nur wie lange. Keine Cloud liest deine Daten, um dir zu sagen, wie du geschlafen hast.',
        accent: '#6b5dd3'
      },
      {
        title: 'Eine lokale Kopie von Health Connect',
        text: 'OpenVitals behält eine Kopie der Health-Connect-Einträge, die es lesen darf, und die Bildschirme lesen diese Kopie, statt auf Health Connect zu warten. So öffnen sie sich schnell, und das Ratenlimit lässt sie nicht mehr leer. Was du speicherst oder importierst, landet sofort in der Kopie und erreicht Health Connect so schnell, wie es das annimmt, sodass auch ein großer Export aus Apple Health durchläuft. Die Kopie bleibt auf deinem Telefon, und unter Einstellungen, Sicherung speicherst du alles in einer einzigen, mit Passwort verschlüsselten Datei, die du behältst.',
        accent: '#52606d'
      }
    ]
  },
  screens: {
    label: 'Screenshots von OpenVitals',
    eyebrow: 'Ansichten der App',
    title: 'Gemacht, um den Tag schnell zu überblicken und tiefer einzusteigen, wenn es darauf ankommt.',
    items: [
      {
        src: '/images/screens/de/heart-rate-day.png',
        alt: 'OpenVitals: Herzfrequenz',
        label: 'Herzfrequenz'
      },
      {
        src: '/images/screens/de/log-metrics.png',
        alt: 'OpenVitals: Eintrag hinzufügen',
        label: 'Eintrag hinzufügen'
      },
      {
        src: '/images/screens/de/imports.png',
        alt: 'OpenVitals: Import & Export',
        label: 'Import & Export'
      },
      {
        src: '/images/screens/de/health-report.png',
        alt: 'OpenVitals: Gesundheitsbericht',
        label: 'Gesundheitsbericht'
      }
    ]
  },
  reviews: {
    label: 'Bewertungen auf Google Play',
    eyebrow: 'Von Google Play',
    title: 'Was Leute sagen, nachdem sie die App eine Weile genutzt haben.',
    text: 'Wörtlich zitiert aus öffentlichen Bewertungen auf Google Play, in der Originalsprache.',
    link: 'Alle Bewertungen auf Google Play lesen',
    trackLabel: 'Bewertungskarussell, seitlich scrollen für mehr',
    ratingLabel: '{rating} von 5 Sternen',
    translatedNote: 'Von Google übersetzt',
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
    eyebrow: 'OpenVitals holen',
    title: 'OpenVitals auf Android installieren.',
    text: 'Wähle den Android-Kanal, der dazu passt, wie du Apps aktualisierst. OpenVitals gibt es auch als signierte Versionen für alle, die lieber direkt beim Projekt herunterladen.',
    moreLabel: 'Weitere Hilfen zur Installation',
    guide: 'Installationsanleitung',
    haleFdroid: 'F-Droid-Repository von Hale',
    cards: [
      {
        title: 'Google Play',
        text: 'Der übliche Weg, Android-Apps zu installieren und zu aktualisieren.',
        hrefKey: 'playStore',
        badge: '/images/google-play-badge.png',
        alt: 'Jetzt bei Google Play'
      },
      {
        title: 'F-Droid',
        text: 'Installiere über den App-Store für freie und quelloffene Android-Apps.',
        hrefKey: 'fdroid',
        badge: '/images/fdroid-badge.svg',
        alt: 'Jetzt bei F-Droid'
      },
      {
        title: 'Versionen auf GitHub',
        text: 'Signierte APK-Dateien direkt vom Projekt herunterladen.',
        hrefKey: 'releases',
        badge: '/images/github-releases-badge.svg',
        alt: 'Jetzt bei GitHub'
      }
    ]
  },
  support: {
    eyebrow: 'Unterstütze das Projekt',
    title: 'Hilf OpenVitals beim Wachsen.',
    text: 'Hinterlasse eine positive Bewertung auf Google Play, übersetze die Android-App für mehr Menschen oder finanziere die laufende Entwicklung, Tests, Dokumentation, Veröffentlichungen und Pflege dieses freien Open-Source-Projekts.',
    actionsLabel: 'OpenVitals unterstützen',
    review: 'Auf Google Play bewerten',
    translate: 'OpenVitals übersetzen',
    liberapayAlt: 'OpenVitals auf Liberapay unterstützen',
    more: 'Weitere Wege zu helfen'
  },
  footer: {
    publisher: 'Herausgegeben von Hale MTÜ, einem gemeinnützigen Verein.',
    nav: 'Fußzeilennavigation',
    documentation: 'Dokumentation',
    privacy: 'Datenschutz',
    source: 'Quellcode',
    translate: 'Übersetzen',
    support: 'Unterstützen'
  }
}

export default de
