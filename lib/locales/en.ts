import type { Messages } from '../messages'

const en: Messages = {
  meta: {
    title: 'OpenVitals - Local-first Android health dashboard',
    description:
      'OpenVitals is a local-first Android app for viewing, logging, importing, and understanding Health Connect data without accounts, ads, or analytics.',
    ogDescription:
      'A local-first Android health dashboard powered by Health Connect, built without accounts, ads, or analytics.',
    twitterDescription:
      'Local-first Android health tools for Health Connect data, without accounts, ads, or analytics.'
  },
  hale: {
    eyebrow: 'Free, offline health apps for Android',
    title: 'Your health data, on your phone and nowhere else.',
    text: 'Hale MTÜ is the non-profit association behind OpenVitals, OpenWatch and OpenBridge. The apps have no accounts, no ads, no analytics and no cloud.',
    appsLabel: 'The apps',
    apps: {
      openvitals: { text: 'The dashboard. Reads your Health Connect records and turns them into a daily view; imports, records and logs, all on the phone.', link: 'About OpenVitals' },
      openwatch: { text: 'The devices. Pairs Garmin, Wear OS and Huawei watches, a Xiaomi scale, Omron blood pressure monitors and standard Bluetooth health devices and copies what they record into Health Connect.', link: 'About OpenWatch' },
      openbridge: { text: 'The way out. An optional app that passes the data OpenVitals shares on to online services. It also downloads offline maps for OpenVitals. Early stage.', link: 'About OpenBridge' }
    },
    metaTitle: 'Hale - Free, offline health apps for Android',
    metaDescription: 'Hale MTÜ is the non-profit association behind OpenVitals, OpenWatch and OpenBridge: free, open-source health apps for Android with no accounts, no ads and no cloud.',
    principlesTitle: 'What the three apps share',
    principles: [
      { title: 'No account, no Hale cloud', text: 'Nothing to sign up for and no Hale server. Your records stay in Android\'s Health Connect unless you choose to pass them on.' },
      { title: 'No ads or analytics in the apps', text: 'No tracking SDKs in any app, and no business built on your data.' },
      { title: 'Free and open source', text: 'Every app is free software under the AGPL-3.0-or-later, with its source on GitHub.' },
      { title: 'Run by a non-profit', text: 'Hale MTÜ is a non-profit association. Its income goes only to its aims and is never shared out.' }
    ],
    aboutTitle: 'About Hale',
    aboutText: 'Hale is the old English word for healthy, as in “hale and hearty”. The association publishes the apps and looks after their code and community. Write to hello@hale.ngo.'
  },
  openwatch: {
    metaTitle: 'OpenWatch - Watches and a scale for Health Connect',
    metaDescription: 'OpenWatch pairs Garmin, Wear OS and Huawei watches, a Xiaomi scale and Omron blood pressure monitors over Bluetooth and copies what they record into Health Connect. No account, no server, no internet permission.',
    eyebrow: 'Watches and a scale for Health Connect',
    lede: 'OpenWatch pairs your watch and your scale over Bluetooth, copies what they record into Health Connect, and manages them. No account, no server, no internet permission.',
    devicesTitle: 'The devices it works with',
    devices: [
      { title: 'Garmin watches', text: 'Activities, sleep and wellness synced over Garmin\'s own Bluetooth protocol, plus notifications, music controls, weather, calendar, alarms and find my watch.' },
      { title: 'Wear OS watches', text: 'The OpenWatch watch app records heart rate, steps and floors, workouts with GPS, a goal, heart rate zones and a recovery measurement, pool swims, and at night heart rate variability and, on a Samsung watch, SpO2 and skin temperature. It works out a run\'s dynamics, a swim\'s lengths and strokes, and a strength workout\'s sets and repetitions from its motion sensors. Log water, weight or blood pressure on the wrist, measure heart rate or HRV on the spot, and sync it all on a tap or a schedule, with an estimated sleep session each night.' },
      { title: 'Huawei and Honor bands', text: 'Over Huawei\'s own Bluetooth protocol, with no Huawei app or account: steps, heart rate, blood oxygen, sleep with its stages, HRV and workouts with their route synced to Health Connect, plus the phone\'s notifications and calls, music controls, weather, calendar, alarms, watch faces, a camera shutter and the phone\'s GPS for workouts. Tried on a HUAWEI Band 11. New in OpenWatch 0.10.0.' },
      { title: 'Xiaomi S400 scale', text: 'Every weigh-in saved to Health Connect as it happens, with the app open or closed. Body fat, lean mass and body water are estimated on the phone.' },
      { title: 'Omron blood pressure monitors', text: 'The X2+ Connect and M2+ Connect, read over Omron\'s own protocol. Each reading is saved to Health Connect with its pulse soon after you take it, with the app open or closed. New in OpenWatch 0.9.0.' },
      { title: 'Standard Bluetooth devices', text: 'Heart rate straps, scales, blood pressure monitors and glucose meters that speak the Bluetooth standard health profiles: their readings go to Health Connect. Since OpenWatch 0.12.0 also a bike\'s speed, cadence and power sensors and running foot pods, for a workout you record in OpenVitals.' },
      { title: 'AirPods and Beats, through LibrePods', text: 'The heart rate AirPods Pro 3 measure, which LibrePods writes to Health Connect, read back as a live heart rate for a workout you record in OpenVitals. OpenWatch opens no link to the earbuds and writes nothing. New in OpenWatch 0.11.0.' }
    ],
    privacyTitle: 'Where your data goes',
    privacy: [
      { title: 'No internet permission', text: 'The phone app cannot reach the internet. Everything travels over Bluetooth between the device and the phone.' },
      { title: 'Into Health Connect', text: 'What a device records lands in Android\'s health store, where OpenVitals and any app you allow can read it.' },
      { title: 'The rest stays on the phone', text: 'Measurements Health Connect cannot hold, such as stress or Body Battery, stay in OpenWatch\'s own database.' }
    ],
    pairText: 'OpenWatch is where the data comes from; OpenVitals is where you look at it.'
  },
  openbridge: {
    metaTitle: 'OpenBridge - Pass OpenVitals data on to online services',
    metaDescription: 'OpenBridge is an optional Android app that reads the data OpenVitals shares, can pass it on to online services, and downloads offline maps for OpenVitals. Early stage.',
    eyebrow: 'Optional, early stage',
    lede: 'OpenVitals never reaches the internet. OpenBridge is the separate app that can: it reads only what you let OpenVitals share and can pass it on to online services. It also downloads offline maps for OpenVitals.',
    maps: {
      title: 'Offline maps for OpenVitals',
      text: 'OpenVitals draws your routes on offline maps but cannot download them. OpenBridge downloads them on the phone and hands them to OpenVitals.',
      cards: [
        { title: 'Pick a region', text: 'Choose a continent, then a country or a part of one, and see how big the map is and when it was made. Download it and send it to OpenVitals, which imports it in the background.' },
        { title: 'Elevation tiles included', text: 'The region\'s elevation tiles can come with the map. OpenVitals uses them to correct the altitude of your routes. Very large regions come without them.' },
        { title: 'Large maps and updates', text: 'Large countries are also split into regions, and OpenBridge says how long a large map takes. The download runs in the background and picks up where it stopped. When there is a newer map, OpenBridge offers it.' }
      ]
    },
    satellites: {
      title: 'Satellite data for Huawei watches',
      text: 'A Huawei watch with GPS finds its position in seconds when the phone gives it the satellites\' orbits. OpenWatch has no internet access, so it asks OpenBridge. This is experimental, off until you turn it on, and needs OpenBridge 0.3.0 and OpenWatch 0.12.0 or newer.',
      cards: [
        { title: 'Current orbits from public data', text: 'Made from what the GPS, GLONASS, Galileo and BeiDou satellites broadcast, as published by BKG, Germany\'s federal agency for cartography and geodesy. Downloaded only when the watch asks, at most every 15 minutes.' },
        { title: 'Predicted orbits from Huawei', text: 'A second switch adds the orbits for the coming days, which the watch also asks for and only Huawei makes. They come from Huawei\'s servers, with no Huawei account.' },
        { title: 'Checked before it is sent', text: 'Wrong satellite data has damaged watches, so every satellite is checked. One that is out of place is left out, and when in doubt the watch gets nothing.' }
      ]
    },
    stepsTitle: 'How it gets data',
    steps: [
      'In OpenVitals, turn on sharing with other apps in the settings. It starts off.',
      'In OpenBridge, ask for the groups you want. Android asks once for each of the eleven groups, and you can change your answer later in its settings.',
      'Read one group or all of them: daily totals for the last week, samples for the last day, sessions and routes for the last month.'
    ],
    privacyTitle: 'Where your data goes',
    privacy: [
      { title: 'Nothing is sent on its own', text: 'Health data leaves your phone only when you connect a service and tap Send. No service is connected yet.' },
      { title: 'Downloads carry no health data', text: 'The servers see which file your phone downloads, its IP address and the app\'s version. No health data and no routes are sent to them.' },
      { title: 'No account, no Hale server', text: 'Maps come from a public mirror of the Mapsforge maps, and satellite data from BKG and, only if you turn it on, Huawei.' }
    ],
    statusTitle: 'Where it stands',
    statusText: 'No online service is connected yet. Reading shared data needs OpenVitals 2.18.0 or newer, and maps need 2.22.3 or newer. Satellite data is experimental and needs OpenBridge 0.3.0 and OpenWatch 0.12.0 or newer. Follow the work on GitHub.'
  },
  websitePrivacy: {
    metaDescription: 'What hale.ngo collects when you visit: cookie-free statistics, a language cookie and hosting logs.',
    title: 'Website privacy',
    intro: 'This notice covers the website hale.ngo, not the apps. The apps contain no analytics.',
    appsIntro: 'Each app has its own privacy policy:',
    sections: [
      {
        title: 'Who is responsible',
        text: [
          'Mittetulundusühing Hale (Hale MTÜ), a non-profit association registered in Estonia, registry code 80677610. Contact: hello@hale.ngo.'
        ]
      },
      {
        title: 'Website statistics',
        text: [
          'We use Plausible Analytics, which processes this data on our behalf, to measure visits. It records the page you view, the site or campaign you came from, your browser, operating system and device type, your approximate location (country, region and city), the time of your visit, how far you scroll and how long you stay. It also records clicks on links to other sites and file downloads.',
          'Plausible sets no cookies and stores nothing on your device. It uses your IP address and browser details (User-Agent) to work out your location and device type, and to create an identifier that tells visits apart. The identifier relies on a random value that is deleted every 24 hours. Plausible does not store your IP address or full User-Agent.',
          'Some addresses, such as hale.ngo/, send you on to another page of the site. The address of the page you came from, without its search parameters, is then briefly added to the link so that we can measure where visits come from. The new page removes it from the address bar.'
        ]
      },
      {
        title: 'Why we use statistics',
        text: [
          'We use them to understand how people find and use the website, and to improve it. The legal basis is our legitimate interest in doing so (Article 6(1)(f) GDPR).'
        ]
      },
      {
        title: 'Where statistics are kept, and for how long',
        text: [
          'Plausible stores visitor data in the EU. We keep the statistics for as long as we use Plausible, unless we delete them sooner.'
        ],
        link: { hrefKey: 'plausible', label: 'Plausible\'s data policy' }
      },
      {
        title: 'Language cookie',
        text: [
          'When you open a page, the website saves its language in the NEXT_LOCALE cookie for up to one year, so that hale.ngo/ can open in that language next time. It is not used for statistics, and you can delete it in your browser.'
        ]
      },
      {
        title: 'Hosting and the donation button',
        text: [
          'The website is hosted on GitHub Pages. GitHub logs visitors\' IP addresses for security purposes and may process them outside the EU. The legal basis is our legitimate interest in a secure, working website (Article 6(1)(f) GDPR).',
          'The donation button image on the OpenVitals page is loaded from liberapay.com, so Liberapay receives your IP address when the image loads.'
        ],
        link: { hrefKey: 'github', label: 'GitHub\'s privacy statement' }
      },
      {
        title: 'Your rights',
        text: [
          'You can ask us for access to your personal data, or to correct, delete or restrict the use of it. You can also object to its use. Write to hello@hale.ngo. We may not be able to tell which statistics are yours, because Plausible creates no lasting identifier.',
          'You can also complain to your data protection authority. In Estonia, this is the Data Protection Inspectorate.'
        ],
        link: { hrefKey: 'authority', label: 'Estonian Data Protection Inspectorate' }
      }
    ],
    updated: 'Last updated:'
  },
  banner: {
    text: 'Hale health apps are free to use for everyone.',
    link: 'Donate to support free health apps.'
  },
  donate: {
    metaDescription: 'Why Hale asks for donations and what your donation would support.',
    title: 'Why we ask for donations',
    why: [
      'If we were sitting across the table from you, we\'d start with this: Hale\'s apps are free, and we want them to stay free for everyone. They have no ads, and we don\'t make money from your data.',
      'Running the association still costs money. In our public accounts so far, all the income comes from donations. In September and October 2026, we spent more than we received.',
      'You never have to donate to use the apps. But if they help you and you can spare €5, you\'ll help us pay the next bill. Thank you.'
    ],
    button: 'Donate with Liberapay',
    supportTitle: 'What your donation would support',
    supportText: 'All donations go into one pot, whatever their size. They help pay for what we need to run Hale, such as email, file storage and app store fees.',
    plansIntro: 'As donations grow, we also want to:',
    plans: [
      'set up our own infrastructure for CI, the automated system that builds and tests our apps',
      'buy iOS devices for development and testing, so we can release the app on Apple\'s ecosystem',
      'reward contributors whose work has been fuelled by love for open-source software and digital privacy…',
      'pay for a trademark so no greedy corpo can make business out of what we do non-profit'
    ],
    mission: {
      emphasis: 'We are on an important mission',
      text: 'to stop tech companies from using your health data as a commodity.',
      encouragement: 'By supporting us, even if you can’t contribute financially, you make the internet a bit safer and do something good for the next generation. And of course, it shows that you put yourself and your personal data first. Well done you!'
    },
    accountsText: 'You can choose your own amount on Liberapay. Each month, we publish what we receive and spend in our public accounts.',
    reports: 'See the monthly reports and data'
  },
  missionPage: {
    navLabel: 'Mission',
    metaDescription: 'Why Hale builds free, private health apps and why health data should stay on your phone.',
    title: 'Our mission',
    lead: 'We are on an important mission',
    leadContinuation: 'to stop tech companies from using your health data as a commodity.',
    introduction: [
      'We say commodity, because everyone sells data. Be it a health tracker, period tracker, even dating and therapy apps were caught red-handed at some point.',
      'Hale’s health app started free and will always be free. Because we believe in the fundamental right to collect and manage your own data.',
      'We believe that health data must be private, offline, and stored on your phone instead of cloud. You are the first and last person to give and withdraw all permissions.'
    ],
    whyTitle: 'Why it matters',
    why: [
      'Tech platforms have been using data for targeted advertising for at least 20 years. Data protection laws are still catching up.',
      'Women health data leaks in the US put millions of women in danger in the states with strict abortion laws. Leaked data from dating apps and therapy apps was used in real-time bidding auctions for advertisers to show targeted ads. In some cases, fitness apps GPS data was used to track and harass victims who shared their location.',
      'We are dealing with something that is still early in the making. But the scale of it is frightening.'
    ],
    timeTitle: 'The time to act is now',
    time: [
      'We are reaching a critical juncture where things could get slightly better or far, far worse. Think of Aldous Huxley kind of worse. Or, if you are into movies, then maybe Black Mirror is a better analogy.',
      'Running a non-profit still costs money. All our income comes from donations and in September and October 2026, we spent more than we received.',
      'You never have to donate to use our apps. But if they help you and you can spare €5, you’ll help us pay the next bill.'
    ],
    donateButton: 'Donate with Liberapay'
  },
  nav: {
    primary: 'Primary navigation',
    docs: 'Docs',
    blog: 'Blog',
    donate: 'For donors',
    menu: 'Menu',
    closeMenu: 'Close menu',
    install: 'Install',
    home: 'Hale home',
    language: 'Language'
  },
  hero: {
    eyebrow: 'Local-first health tools for Android',
    lede:
      'A private Health Connect dashboard for viewing, logging, importing, and understanding your health data without accounts, ads, analytics, or an OpenVitals cloud.',
    install: 'Install on Android',
    docs: 'Read the docs',
    actionsLabel: 'OpenVitals actions'
  },
  proof: {
    label: 'OpenVitals privacy guarantees',
    points: [
      'No OpenVitals cloud account',
      'No app-level internet permission',
      'No ads or analytics SDK',
      'Health Connect stays the source of truth'
    ]
  },
  intro: {
    eyebrow: 'Built for people, not profiles',
    title: "Health data should be useful without becoming someone else's dataset.",
    text:
      'OpenVitals reads supported Health Connect records, turns them into clear daily views and detail screens, and keeps control close to the device. You decide which permissions to grant and when anything gets written.'
  },
  privacy: {
    eyebrow: 'Privacy stance',
    title: 'No account. No feed. No background data business.',
    text:
      'The Android app is designed around explicit local flows. It reads Health Connect, stores app preferences on device, and writes health records only after a save, import, record, edit, or delete action.',
    link: 'Review the privacy details',
    detailsLabel: 'Privacy details',
    items: [
      {
        title: 'Local by default',
        text: 'No OpenVitals server is needed for the app dashboard.'
      },
      {
        title: 'User-granted access',
        text: 'Health Connect permissions stay visible and deliberate.'
      },
      {
        title: 'Open source',
        text: 'The Android app and documentation are available on GitHub.'
      }
    ]
  },
  devices: {
    eyebrow: 'Wearables',
    title: 'Works with your watch.',
    text:
      "Pair Garmin, Wear OS and Huawei watches and the Xiaomi scale in OpenWatch, from the same project, or connect any other wearable through Gadgetbridge or your vendor's official app. Everything flows into Health Connect, and OpenVitals brings it all together into one private dashboard.",
    link: 'How Health Connect syncing works',
    listLabel: 'Watch and sensor support',
    points: [
      {
        title: 'Any wearable that writes to Health Connect',
        text: 'Whether it uses OpenWatch, Gadgetbridge or your vendor\'s official app, if the companion app syncs to Health Connect, OpenVitals sees it. With OpenWatch on the phone, both apps keep one body profile and the dashboard shows your watch with its battery and a sync button.'
      },
      {
        title: 'Sleep, heart rate, steps, and workouts',
        text: 'All your wearable metrics land in Health Connect: sleep stages, heart rate, HRV, steps, and workouts appear in one clear dashboard.'
      },
      {
        title: 'Live sensors through OpenWatch',
        text: 'Heart rate straps, a bike\'s speed, cadence and power sensors and running foot pods pair in OpenWatch and give OpenVitals live data while you record a workout, and so does your watch\'s heart rate.'
      }
    ]
  },
  features: {
    eyebrow: 'What it does',
    title: 'See it, import it, record it, log it, and understand it. All on the phone.',
    cards: [
      {
        title: 'Every metric in one place',
        text: 'Activity, sleep, heart, body, hydration, nutrition, cycle, and medications on one daily dashboard. Trends, statistics, and detail screens are one tap deeper when you want to know what changed. Each tile can be sized from small to large, and steps, beverages, and sleep draw a chart when they have room.',
        accent: '#0f766e'
      },
      {
        title: 'Import what you already have',
        text: 'Bring in Apple Health exports, FIT, GPX, KML/KMZ, TCX, and CSV files, one at a time or whole folders. A CSV can hold a scale\'s weigh-ins, a sleep app\'s nights, a blood pressure log, a spreadsheet of meals, a list of foods or the workouts you exported. The history you built elsewhere comes with you.',
        accent: '#2f6f9f'
      },
      {
        title: 'Record activities and workouts',
        text: 'GPS routes drawn on offline maps that rotate and follow you, live CoMaps turn-by-turn guidance with the planned route on the map, BLE heart-rate, cadence, and power sensors, voice announcements, laps, and rep counting. A GPS walk, run or ride can pause and resume by itself. A recording can run toward a goal: a time, a distance, a pace, intervals, a heart rate zone or energy. Workout plans built once and run as guided sessions, with sets, weight and rest per exercise, reps counted by the phone and rests that count down. Imported and recorded routes get their altitude corrected from elevation tiles stored on the phone. Any workout exports without its route as TCX, FIT, or CSV. Written to Health Connect only when you save.',
        accent: '#d95c3f'
      },
      {
        title: 'Works with your watch',
        text: "Garmin, Wear OS and Huawei watches and the Xiaomi scale sync through OpenWatch, from the same project; any other wearable through Gadgetbridge or your vendor's app. Everything lands in Health Connect and in one unified dashboard. With OpenWatch on the phone, the two apps keep one body profile and the daily water goal, the dashboard shows your watch's battery with a sync button, a recording can use the watch's heart rate, and a run recorded on a Wear OS watch shows its running dynamics.",
        accent: '#a07b00'
      },
      {
        title: 'Log the numbers only you know',
        text: 'A body analysis scale\'s whole weigh-in, from weight and body fat to body water, height, blood pressure with its measurement context, mornings compared against evenings, and categories from the guideline you choose (ACC/AHA, ESH, ESC, or ISH), HRV, glucose, VO2 max, meals, drinks, foods you define once with their nutrients and log by portion, daily totals of any nutrient typed in directly, a night of sleep or a nap, and mindfulness minutes. Quick manual entry, with reminders and home-screen widgets.',
        accent: '#1f9d55'
      },
      {
        title: 'A report your doctor can hold',
        text: 'Pick metrics and a time range, and the app builds a PDF on your phone: charts, statistics, and clinical sections for blood pressure, glucose, workouts, sleep, cycle tracking, and medications. Every nutrient you log, from fibre to selenium, can get a chart of its own. Share it or save it; nothing is uploaded.',
        accent: '#4f5d9e'
      },
      {
        title: 'Cycle tracking that stays yours',
        text: 'A day log for bleeding, pain, mood, energy, symptoms, notes, and tests, logged one thing at a time. Next-period ranges come from your own history, a contraceptive pill scheme reminds you on taking days, and Health Connect keeps its records while the journal stays on your phone behind its own permission.',
        accent: '#b03a5b'
      },
      {
        title: 'Medications on your schedule',
        text: 'Schedules for every day, chosen weekdays, every few days, or as needed. A reminder at each dose lets you mark it taken, skip it, or be reminded in 10 minutes, and the dose log shows counts and a chart. It can count what you have left at home, and the reminder says when to buy more. A vitamin or supplement can say what one tablet holds, and each dose taken adds it to your nutrition. Medicine names come from public registers as you type, and on Android 14 and later a medication is kept in medical records too.',
        accent: '#a3459a'
      },
      {
        title: 'Insights made on your phone',
        text: 'Sleep scores, Body Energy, and daily readiness are computed on-device against your own baselines. Body Energy reads how well you slept - efficiency, time awake, deep and REM - not just how long. No cloud reads your data to tell you how you slept.',
        accent: '#6b5dd3'
      },
      {
        title: 'A local copy of Health Connect',
        text: 'OpenVitals keeps a copy of the Health Connect records it may read, and its screens read that copy instead of waiting on Health Connect, so they open quickly and a rate limit no longer empties them. What you save or import lands in the copy at once and reaches Health Connect as fast as it takes it, so a large Apple Health export finishes. The copy stays on your phone, and Settings, Backup saves everything to one password-encrypted file you keep.',
        accent: '#52606d'
      }
    ]
  },
  screens: {
    label: 'OpenVitals screenshots',
    eyebrow: 'Product views',
    title: 'Designed for scanning today, then going deeper when it matters.',
    items: [
      {
        src: '/images/screens/en/heart-rate-day.png',
        alt: 'OpenVitals: Heart rate',
        label: 'Heart rate'
      },
      {
        src: '/images/screens/en/log-metrics.png',
        alt: 'OpenVitals: Add entry',
        label: 'Add entry'
      },
      {
        src: '/images/screens/en/imports.png',
        alt: 'OpenVitals: Import & export',
        label: 'Import & export'
      },
      {
        src: '/images/screens/en/health-report.png',
        alt: 'OpenVitals: Health report',
        label: 'Health report'
      }
    ]
  },
  reviews: {
    label: 'Google Play reviews',
    eyebrow: 'From Google Play',
    title: 'What people say after living with it.',
    text: 'Quoted verbatim from public reviews on the Google Play listing.',
    link: 'Read all reviews on Google Play',
    trackLabel: 'Reviews carousel, scroll sideways to see more',
    ratingLabel: '{rating} out of 5 stars',
    translatedNote: 'Translated by Google',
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
    eyebrow: 'Get OpenVitals',
    title: 'Install OpenVitals on Android.',
    text: 'Choose the Android channel that fits how you update apps. OpenVitals is also available as signed releases for people who prefer direct project downloads.',
    moreLabel: 'More install resources',
    guide: 'Install guide',
    haleFdroid: 'Hale\'s F-Droid repository',
    cards: [
      {
        title: 'Google Play',
        text: 'Use the standard Android install and update path.',
        hrefKey: 'playStore',
        badge: '/images/google-play-badge.png',
        alt: 'Get it on Google Play'
      },
      {
        title: 'F-Droid',
        text: 'Install through the free and open-source Android app store.',
        hrefKey: 'fdroid',
        badge: '/images/fdroid-badge.svg',
        alt: 'Get it on F-Droid'
      },
      {
        title: 'GitHub releases',
        text: 'Download signed APK releases directly from the project.',
        hrefKey: 'releases',
        badge: '/images/github-releases-badge.svg',
        alt: 'Get it on GitHub'
      }
    ]
  },
  support: {
    eyebrow: 'Support the project',
    title: 'Help OpenVitals grow.',
    text: 'Leave a positive review on Google Play, translate the Android app for more people, or fund the ongoing development, testing, documentation, releases, and maintenance behind this free and open-source project.',
    actionsLabel: 'Support OpenVitals',
    review: 'Review on Google Play',
    translate: 'Translate OpenVitals',
    liberapayAlt: 'Support OpenVitals on Liberapay',
    more: 'More ways to support'
  },
  footer: {
    publisher: 'Published by Hale MTÜ, a non-profit association.',
    nav: 'Footer navigation',
    documentation: 'Documentation',
    privacy: 'Privacy',
    source: 'Source',
    translate: 'Translate',
    support: 'Support'
  }
}

export default en
