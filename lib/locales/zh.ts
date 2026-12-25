import type { Messages } from '../messages'

const zh: Messages = {
  meta: {
    title: 'OpenVitals - 数据留在本机的 Android 健康概览',
    description:
      'OpenVitals 是一款数据留在本机的 Android 应用，用来查看、记录、导入和读懂 Health Connect 数据。无需账号，没有广告，也不做使用统计。',
    ogDescription:
      '基于 Health Connect 的 Android 健康概览，数据留在本机。无需账号，没有广告，也不做使用统计。',
    twitterDescription:
      '在本机处理 Health Connect 数据的 Android 健康工具。无需账号，没有广告，也不做使用统计。'
  },
  hale: {
    eyebrow: '面向 Android 的免费离线健康应用',
    title: '你的健康数据只在你的手机里，不在别处。',
    text: 'Hale MTÜ 是 OpenVitals、OpenWatch 和 OpenBridge 背后的非营利协会。这些应用没有账户、没有广告、没有分析、没有云端。',
    appsLabel: '应用',
    apps: {
      openvitals: { text: '仪表板。读取你的 Health Connect 记录并整理成每日视图；导入、记录和手动录入，全部在手机上完成。', link: '关于 OpenVitals' },
      openwatch: { text: '设备。配对 Garmin、Wear OS 和华为手表、小米体重秤、Omron 血压计以及标准蓝牙健康设备，并把它们的记录写入 Health Connect。', link: '关于 OpenWatch' },
      openbridge: { text: '对外的桥。一个可选应用，把 OpenVitals 共享的数据传给在线服务。它还能为 OpenVitals 下载离线地图。尚处早期。', link: '关于 OpenBridge' }
    },
    metaTitle: 'Hale - 面向 Android 的免费离线健康应用',
    metaDescription: 'Hale MTÜ 是 OpenVitals、OpenWatch 和 OpenBridge 背后的非营利协会：免费开源的 Android 健康应用，没有账户、没有广告、没有云端。',
    principlesTitle: '三款应用的共同点',
    principles: [
      { title: '没有账户，没有 Hale 云', text: '无需注册，也没有 Hale 服务器。除非你自己选择转出，你的记录一直留在 Android 的 Health Connect 中。' },
      { title: '应用内没有广告和分析', text: '所有应用都不含追踪 SDK，也没有任何基于你数据的生意。' },
      { title: '自由开源', text: '每款应用都是采用 AGPL-3.0-or-later 许可的自由软件，源代码在 GitHub 上。' },
      { title: '由非营利协会运营', text: 'Hale MTÜ 是一家非营利协会。它的收入只用于章程目标，从不分配。' }
    ],
    aboutTitle: '关于 Hale',
    aboutText: 'Hale 是一个古老的英语单词，意思是健康，如 “hale and hearty”。协会发布这些应用，并维护它们的代码和社区。联系邮箱 hello@hale.ngo。'
  },
  openwatch: {
    metaTitle: 'OpenWatch - 为 Health Connect 连接手表和体重秤',
    metaDescription: 'OpenWatch 通过蓝牙配对 Garmin、Wear OS 和华为手表、小米体重秤以及 Omron 血压计，并把它们的记录写入 Health Connect。无需账户、无需服务器、没有联网权限。',
    eyebrow: '为 Health Connect 连接手表和体重秤',
    lede: 'OpenWatch 通过蓝牙配对你的手表和体重秤，把它们的记录写入 Health Connect，并管理这些设备。无需账户、无需服务器、没有联网权限。',
    devicesTitle: '支持的设备',
    devices: [
      { title: 'Garmin 手表', text: '通过 Garmin 自己的蓝牙协议同步活动、睡眠和健康数据，还支持通知、音乐控制、天气、日历、闹钟和查找手表。' },
      { title: 'Wear OS 手表', text: 'OpenWatch 手表应用记录心率、步数和爬楼层数，以及带 GPS、目标、心率区间和心率恢复测量的锻炼，还有泳池游泳，夜间记录心率变异性，在三星手表上还记录 SpO2 和皮肤温度。它通过运动传感器计算跑步动态、游泳的趟数和划水次数，以及力量训练的组数和每组次数。可在手腕上记录饮水、体重或血压，立即测量心率或 HRV，并一键或按计划同步所有数据，每晚估算睡眠。' },
      { title: '华为和荣耀手环', text: '通过华为自己的蓝牙协议连接，无需华为应用或账号：步数、心率、血氧、含分期的睡眠、心率变异性以及带路线的锻炼同步到 Health Connect，另有手机通知和来电、音乐控制、天气、日历、闹钟、表盘、相机快门以及锻炼用的手机 GPS。已在 HUAWEI Band 11 上测试。OpenWatch 0.10.0 新增。' },
      { title: '小米 S400 体重秤', text: '每次称重都会立即写入 Health Connect，无论应用是否打开。体脂、去脂体重和身体水分由手机估算。' },
      { title: 'Omron 血压计', text: '支持 X2+ Connect 和 M2+ Connect，通过 Omron 自有协议读取。测量后不久，每次读数会连同脉搏写入 Health Connect，无论应用是否打开。OpenWatch 0.9.0 新增支持。' },
      { title: '标准蓝牙设备', text: '支持蓝牙标准健康配置文件的心率带、体重秤、血压计和血糖仪：读数会写入 Health Connect。从 OpenWatch 0.12.0 起，还支持自行车速度、踏频和功率传感器以及跑步足部传感器，用于在 OpenVitals 中记录的锻炼。' },
      { title: '通过 LibrePods 连接 AirPods 和 Beats', text: 'AirPods Pro 3 测得、由 LibrePods 写入 Health Connect 的心率，会读回作为你在 OpenVitals 中记录锻炼时的实时心率。OpenWatch 不连接耳机，也不写入任何数据。OpenWatch 0.11.0 新增支持。' }
    ],
    privacyTitle: '你的数据去向',
    privacy: [
      { title: '没有联网权限', text: '手机应用无法访问互联网。所有数据都通过蓝牙在设备和手机之间传输。' },
      { title: '写入 Health Connect', text: '设备记录的数据进入 Android 的健康数据存储，OpenVitals 和你授权的任何应用都可以读取。' },
      { title: '其余留在手机上', text: 'Health Connect 无法保存的数据，例如压力或 Body Battery，保存在 OpenWatch 自己的数据库中。' }
    ],
    pairText: 'OpenWatch 负责把数据带进来，OpenVitals 负责让你查看。'
  },
  openbridge: {
    metaTitle: 'OpenBridge - 把 OpenVitals 的数据传给在线服务',
    metaDescription: 'OpenBridge 是一款可选的 Android 应用，读取 OpenVitals 共享的数据，可以把它传给在线服务，还能为 OpenVitals 下载离线地图。尚处早期。',
    eyebrow: '可选，尚处早期',
    lede: 'OpenVitals 从不联网。OpenBridge 是能够联网的独立应用：它只读取你允许 OpenVitals 共享的数据，并可以把它传给在线服务。它还能为 OpenVitals 下载离线地图。',
    maps: {
      title: '为 OpenVitals 下载离线地图',
      text: 'OpenVitals 把你的路线绘制在离线地图上，但它自己无法下载地图。OpenBridge 直接在手机上下载，再交给 OpenVitals。',
      cards: [
        { title: '选择地区', text: '先选大洲，再选国家或其中一部分，就能看到地图有多大、是哪天制作的。下载后发送给 OpenVitals，它会在后台导入。' },
        { title: '附带海拔瓦片', text: '可以连同地图一起下载该地区的海拔瓦片，OpenVitals 用它们校正路线的海拔。面积非常大的地区不提供海拔瓦片。' },
        { title: '大地图与更新', text: '较大的国家也按地区拆分，下载大地图时 OpenBridge 会告诉你大约需要多久。下载在后台进行，中断后会从断点继续。有更新的地图时，OpenBridge 会提示你更新。' }
      ]
    },
    satellites: {
      title: '为华为手表提供卫星数据',
      text: '带 GPS 的华为手表从手机获得卫星轨道后，几秒内就能定位。OpenWatch 不能联网，因此会向 OpenBridge 请求这些数据。这是实验性功能，默认关闭，需要 OpenBridge 0.3.0 和 OpenWatch 0.12.0 或更高版本。',
      cards: [
        { title: '来自公开数据的当前轨道', text: '根据 GPS、GLONASS、Galileo 和北斗卫星播发、由德国联邦测绘局（BKG）公布的数据生成。只有手表请求时才下载，最多每 15 分钟一次。' },
        { title: '来自华为的预测轨道', text: '第二个开关会加入未来几天的轨道，手表同样会请求它们，而且只有华为制作。数据来自华为的服务器，无需华为账号。' },
        { title: '发送前先检查', text: '错误的卫星数据曾损坏过手表，因此每颗卫星都会检查。位置不符的卫星会被剔除，如有疑问，手表不会收到任何数据。' }
      ]
    },
    stepsTitle: '它如何获取数据',
    steps: [
      '在 OpenVitals 的设置中开启与其他应用共享。默认是关闭的。',
      '在 OpenBridge 中请求你想共享的数据组。Android 会对十一个数据组逐一询问一次，之后可以在系统设置中更改。',
      '读取一个或全部数据组：最近一周的每日汇总、最近一天的采样、最近一个月的运动和路线。'
    ],
    privacyTitle: '你的数据去向',
    privacy: [
      { title: '不会自动发送任何数据', text: '只有当你连接某项服务并点按发送时，健康数据才会离开手机。目前还没有连接任何服务。' },
      { title: '下载不涉及健康数据', text: '服务器能看到你的手机下载了哪个文件、手机的 IP 地址和应用版本。不会向它们发送健康数据或路线。' },
      { title: '无需账户，没有 Hale 服务器', text: '地图来自 Mapsforge 地图的公共镜像，卫星数据来自 BKG；只有在你开启后，才会从华为获取。' }
    ],
    statusTitle: '目前进展',
    statusText: '目前还没有连接任何在线服务。读取共享数据需要 OpenVitals 2.18.0 或更高版本，地图需要 2.22.3 或更高版本。卫星数据是实验性功能，需要 OpenBridge 0.3.0 和 OpenWatch 0.12.0 或更高版本。可以在 GitHub 上关注进展。'
  },
  websitePrivacy: {
    metaDescription: '访问 hale.ngo 时会收集哪些信息：不使用 Cookie 的统计、语言 Cookie 和托管日志。',
    title: '网站隐私',
    intro: '本说明适用于 hale.ngo 网站，不适用于应用。应用中没有分析功能。',
    appsIntro: '每款应用都有各自的隐私政策：',
    sections: [
      {
        title: '谁负责处理数据',
        text: [
          'Mittetulundusühing Hale（Hale MTÜ），在爱沙尼亚注册的非营利协会，注册号 80677610。联系方式：hello@hale.ngo。'
        ]
      },
      {
        title: '网站统计',
        text: [
          '我们使用 Plausible Analytics 统计访问情况，它代表我们处理这些数据。它会记录你查看的页面、来源网站或推广活动、浏览器、操作系统和设备类型、大致位置（国家、地区和城市）、访问时间、页面滚动深度和停留时间，也会记录你点击的外部网站链接和下载的文件。',
          'Plausible 不使用 Cookie，也不会在你的设备上存储任何内容。它根据你的 IP 地址和浏览器信息（User-Agent）判断位置和设备类型，并生成用于区分访问的标识符。生成标识符所用的随机值每 24 小时删除一次。Plausible 不会存储你的 IP 地址或完整的 User-Agent。',
          'hale.ngo/ 等部分网址会将你转到网站的其他页面。此时，你来源页面的网址（不含搜索参数）会短暂添加到链接中，以便我们统计访问来源。新页面会将它从地址栏中移除。'
        ]
      },
      {
        title: '为什么使用统计',
        text: [
          '我们用这些统计了解人们如何找到和使用网站，并加以改进。法律依据是我们为此目的所拥有的正当利益（GDPR 第 6(1)(f) 条）。'
        ]
      },
      {
        title: '统计数据的存储位置和期限',
        text: [
          'Plausible 将访客数据存储在欧盟境内。除非我们提前删除，否则统计数据会在我们使用 Plausible 期间一直保留。'
        ],
        link: { hrefKey: 'plausible', label: 'Plausible 数据政策' }
      },
      {
        title: '语言 Cookie',
        text: [
          '当你打开页面时，网站会将页面语言保存在名为 NEXT_LOCALE 的 Cookie 中，最长保存一年，以便下次用该语言打开 hale.ngo/。它不用于统计，你可以在浏览器中将其删除。'
        ]
      },
      {
        title: '托管和捐赠按钮',
        text: [
          '本网站托管在 GitHub Pages 上。GitHub 出于安全目的记录访客的 IP 地址，并可能在欧盟境外处理这些地址。法律依据是我们在维护网站安全和正常运行方面的正当利益（GDPR 第 6(1)(f) 条）。',
          'OpenVitals 页面上的捐赠按钮图片从 liberapay.com 加载，因此 Liberapay 会在加载图片时收到你的 IP 地址。'
        ],
        link: { hrefKey: 'github', label: 'GitHub 隐私声明' }
      },
      {
        title: '你的权利',
        text: [
          '你可以要求访问、更正或删除你的个人数据，或限制对这些数据的处理，也可以反对处理这些数据。请发送邮件至 hello@hale.ngo。由于 Plausible 不会生成永久标识符，我们可能无法确定哪些统计数据属于你。',
          '你也可以向当地的数据保护机构投诉。在爱沙尼亚，该机构是数据保护监察局。'
        ],
        link: { hrefKey: 'authority', label: '爱沙尼亚数据保护监察局' }
      }
    ],
    updated: '最后更新：'
  },
  banner: {
    text: 'Hale 健康应用对所有人免费。',
    link: '捐赠支持免费健康应用。'
  },
  donate: {
    metaDescription: '了解 Hale 为什么需要捐赠，以及你的捐款能支持什么。',
    title: '我们为什么需要捐赠',
    why: [
      '如果能和你面对面坐下来聊聊，我们会先说：Hale 的应用是免费的，我们希望它们一直对所有人免费。应用里没有广告，我们也不靠你的数据赚钱。',
      '但协会的运营仍然需要资金。在目前已公开的账目中，所有收入都来自捐赠。2026 年 9 月和 10 月，我们的支出超过了收入。',
      '使用这些应用从来不需要捐款。但如果它们对你有帮助，而你也愿意捐出 5 欧元，就能帮我们支付下一笔账单。谢谢你。'
    ],
    button: '通过 Liberapay 捐赠',
    supportTitle: '你的捐款能支持什么',
    supportText: '无论金额多少，所有捐款都进入同一笔资金，用于支付 Hale 运营所需的费用，例如电子邮件、文件存储和应用商店费用。',
    plansIntro: '随着捐款增加，我们还希望：',
    plans: [
      '搭建自己的 CI 基础设施，用来自动构建和测试我们的应用',
      '购买用于开发和测试的 iOS 设备，以便在 Apple 生态系统中发布应用',
      '奖励贡献者',
      '支付商标费用'
    ],
    accountsText: '你可以在 Liberapay 上自行选择金额。我们每月都会在公开账目中公布收入和支出。',
    reports: '查看月度报告和数据'
  },
  nav: {
    primary: '主导航',
    docs: '文档',
    blog: '博客',
    donate: '致捐赠者',
    menu: '菜单',
    closeMenu: '关闭菜单',
    install: '安装',
    home: 'Hale 首页',
    language: '语言'
  },
  hero: {
    eyebrow: '数据留在本机的 Android 健康工具',
    lede:
      '一个私密的 Health Connect 健康概览，帮你查看、记录、导入并读懂自己的健康数据。无需账号，没有广告和使用统计，也没有 OpenVitals 云端。',
    install: '在 Android 上安装',
    docs: '阅读文档',
    actionsLabel: 'OpenVitals 操作'
  },
  proof: {
    label: 'OpenVitals 隐私承诺',
    points: [
      '没有 OpenVitals 云端账号',
      '应用本身没有联网权限',
      '没有广告或统计 SDK',
      'Health Connect 始终是数据的权威来源'
    ]
  },
  intro: {
    eyebrow: '为人服务，而非用户画像',
    title: '健康数据应当为你所用，而不是成为别人手里的数据。',
    text:
      'OpenVitals 读取受支持的 Health Connect 记录，整理成清晰的每日视图和详情页面，并把掌控权留在设备上。授予哪些权限、何时写入任何内容，都由你决定。'
  },
  privacy: {
    eyebrow: '隐私立场',
    title: '无需账号。没有信息流。没有暗中的数据生意。',
    text:
      '这款 Android 应用围绕本机上、由你明确发起的操作来设计。它读取 Health Connect，把应用设置保存在设备上，并且只在你保存、导入、记录、编辑或删除之后才写入健康记录。',
    link: '查看隐私详情',
    detailsLabel: '隐私详情',
    items: [
      {
        title: '默认在本机',
        text: '使用应用概览无需 OpenVitals 服务器。'
      },
      {
        title: '由你授权',
        text: '每项 Health Connect 权限都清楚可见，由你主动决定是否授予。'
      },
      {
        title: '开源',
        text: 'Android 应用和文档都在 GitHub 上公开。'
      }
    ]
  },
  devices: {
    eyebrow: '可穿戴设备',
    title: '与你的手表配合使用。',
    text:
      '在同一项目的 OpenWatch 中配对 Garmin、Wear OS 和华为手表以及小米体重秤，或通过 Gadgetbridge 或厂商官方应用连接任何其他可穿戴设备。所有数据汇入 Health Connect，再由 OpenVitals 汇总到一个私密的概览中。',
    link: '了解 Health Connect 同步的原理',
    listLabel: '手表和传感器支持',
    points: [
      {
        title: '任何写入 Health Connect 的可穿戴设备',
        text: '无论使用 OpenWatch、Gadgetbridge 还是厂商官方应用，只要配套应用能同步到 Health Connect，OpenVitals 就能看到这些数据。手机上装有 OpenWatch 时，两个应用共用一份身体档案，概览会显示你的手表及其电量和同步按钮。'
      },
      {
        title: '睡眠、心率、步数和锻炼',
        text: '可穿戴设备的各项指标都会进入 Health Connect：睡眠分期、心率、HRV、步数和锻炼，都显示在一个清晰的概览中。'
      },
      {
        title: '实时传感器通过 OpenWatch 连接',
        text: '心率带、自行车速度、踏频和功率传感器以及跑步足部传感器在 OpenWatch 中配对，在你记录锻炼时向 OpenVitals 提供实时数据，手表的心率也是如此。'
      }
    ]
  },
  features: {
    eyebrow: '主要功能',
    title: '查看、导入、记录运动、手动录入，并读懂数据。一切都在手机上完成。',
    cards: [
      {
        title: '所有指标，集中一处',
        text: '活动、睡眠、心脏、身体、饮水、营养、周期和用药，都在同一个每日概览中。想知道哪里有变化时，轻点一下即可查看趋势、统计和详情页面。每张卡片的大小可从小到大调整，空间足够时，步数、饮品和睡眠会显示图表。',
        accent: '#0f766e'
      },
      {
        title: '带上你已有的数据',
        text: '可导入 Apple Health 导出数据，以及 FIT、GPX、KML/KMZ、TCX 和 CSV 文件，既能逐个导入，也能整个文件夹导入。CSV 可以是体重秤的称重记录、睡眠应用的每晚记录、血压记录、餐食表格、食物清单，或你导出的锻炼记录。你在别处积累的历史记录，都能一起带过来。',
        accent: '#2f6f9f'
      },
      {
        title: '记录活动与锻炼',
        text: 'GPS 路线绘制在离线地图上，地图会随你转向并跟随你移动；CoMaps 实时提供转弯导航，并在地图上显示规划路线；支持 BLE 心率、踏频和功率传感器，还有语音播报、计圈和次数计数。使用 GPS 的步行、跑步或骑行可以自动暂停和恢复。记录时可以设定目标：时间、距离、配速、间歇、心率区间或消耗热量。训练计划只需创建一次，之后即可按引导逐步完成：每个动作可设置组数、重量和休息时间，次数由手机计数，休息时自动倒计时。导入和记录的路线，会用手机上存储的海拔瓦片校正海拔。任何锻炼都可以导出为 TCX、FIT 或 CSV（不含路线）。只有在你保存时，才会写入 Health Connect。',
        accent: '#d95c3f'
      },
      {
        title: '与你的手表配合使用',
        text: 'Garmin、Wear OS 和华为手表以及小米体重秤通过同一项目的 OpenWatch 同步；其他可穿戴设备则通过 Gadgetbridge 或厂商应用同步。所有数据都汇入 Health Connect 和同一个概览。手机上装有 OpenWatch 时，两个应用共用一份身体档案和每日饮水目标，概览显示手表电量和同步按钮，记录时还能使用手表的心率，在 Wear OS 手表上记录的跑步还会显示跑步动态。',
        accent: '#a07b00'
      },
      {
        title: '记录只有你知道的数据',
        text: '体脂秤的全部读数（从体重、体脂到身体水分）、身高、血压（附带测量时的情况和早晨与晚间的对比，并按你选择的指南分类：ACC/AHA、ESH、ESC 或 ISH）、HRV、血糖、最大摄氧量、餐食、饮品、自定义食物（只需设定一次营养素，之后按份量记录）、直接输入的任意营养素每日总量、一晚睡眠或小睡，以及正念分钟数。手动录入快速方便，还有提醒和主屏幕小组件。',
        accent: '#1f9d55'
      },
      {
        title: '一份能交给医生的健康报告',
        text: '选择指标和时间范围，应用就会在手机上生成 PDF：包括图表、统计数据，以及供医生查看的血压、血糖、锻炼、睡眠、周期追踪和用药章节。你记录的每种营养素，从膳食纤维到硒，都能拥有自己的图表。可以分享，也可以保存；不会上传任何内容。',
        accent: '#4f5d9e'
      },
      {
        title: '只属于你的周期追踪',
        text: '每日记录出血、疼痛、心情、精力、症状、备注和测试，一次记录一项。下次经期的预估范围来自你自己的历史记录；设置避孕药服用方案后，会在服药日提醒你。Health Connect 保存它自己的记录，而周期日志留在你的手机上，并受单独的权限保护。',
        accent: '#b03a5b'
      },
      {
        title: '按你的计划用药',
        text: '服药计划可以是每天、按星期几、每隔几天或按需。每次服药都会提醒你，可以标记为已服用、跳过，或 10 分钟后再提醒；服药记录会显示次数和图表。还可以统计家中余量，提醒会告诉你何时该补购。维生素或补充剂可以填写每片的含量，每次服用都会计入你的营养。输入药名时，会从公开的登记册中给出建议；在 Android 14 及更高版本上，药物也会保存在你的医疗记录中。',
        accent: '#a3459a'
      },
      {
        title: '分析都在手机上完成',
        text: '睡眠评分、身体电量和每日就绪状态，都在设备上对照你自己的平时水平计算。身体电量不只看睡了多久，还会看你睡得好不好：睡眠效率、清醒时间、深睡和 REM 睡眠。没有任何云端会读取你的数据来告诉你睡得怎样。',
        accent: '#6b5dd3'
      },
      {
        title: 'Health Connect 本地副本',
        text: 'OpenVitals 会保留一份它有权读取的 Health Connect 记录副本，各个页面直接读取这份副本，无需等待 Health Connect，因此打开很快，也不会再因速率限制而显示为空。你保存或导入的内容会立即进入副本，再以 Health Connect 能接受的速度写入，因此大型 Apple Health 导出也能完整导入。副本只保留在你的手机上，你还可以在“设置 > 备份”中将所有内容保存到一个由你保管、用密码加密的文件。',
        accent: '#52606d'
      }
    ]
  },
  screens: {
    label: 'OpenVitals 截图',
    eyebrow: '产品界面',
    title: '今天的情况一眼看清，需要时再深入了解。',
    items: [
      {
        src: '/images/screens/zh/heart-rate-day.png',
        alt: 'OpenVitals: 心率',
        label: '心率'
      },
      {
        src: '/images/screens/zh/log-metrics.png',
        alt: 'OpenVitals: 添加记录',
        label: '添加记录'
      },
      {
        src: '/images/screens/zh/imports.png',
        alt: 'OpenVitals: 导入与导出',
        label: '导入与导出'
      },
      {
        src: '/images/screens/zh/health-report.png',
        alt: 'OpenVitals: 健康报告',
        label: '健康报告'
      }
    ]
  },
  reviews: {
    label: 'Google Play 评价',
    eyebrow: '来自 Google Play',
    title: '用过一段时间后，大家怎么说。',
    text: '引自 Google Play 上的公开评价，保留评价原本的语言。',
    link: '在 Google Play 上查看全部评价',
    trackLabel: '评价轮播，左右滑动查看更多',
    ratingLabel: '{rating} 星，满分 5 星',
    translatedNote: '由 Google 翻译',
    // Verbatim from the Google Play listing, newest first. Kept in English.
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
    eyebrow: '获取 OpenVitals',
    title: '在 Android 上安装 OpenVitals。',
    text: '按你更新应用的习惯，选择合适的 Android 渠道。喜欢直接从项目下载的用户，也可以使用已签名的发布版本。',
    moreLabel: '更多安装资源',
    guide: '安装指南',
    haleFdroid: 'Hale 的 F-Droid 软件源',
    cards: [
      {
        title: 'Google Play',
        text: '使用 Android 标准的安装和更新方式。',
        hrefKey: 'playStore',
        badge: '/images/google-play-badge.png',
        alt: '下载应用，请到 Google Play'
      },
      {
        title: 'F-Droid',
        text: '通过自由开源的 Android 应用商店安装。',
        hrefKey: 'fdroid',
        badge: '/images/fdroid-badge.svg',
        alt: '在 F-Droid 上获取'
      },
      {
        title: 'GitHub 发布版本',
        text: '直接从项目下载已签名的 APK 发布版本。',
        hrefKey: 'releases',
        badge: '/images/github-releases-badge.svg',
        alt: '在 GitHub 上获取'
      }
    ]
  },
  support: {
    eyebrow: '支持项目',
    title: '帮助 OpenVitals 成长。',
    text: '你可以在 Google Play 上留下好评，把 Android 应用翻译给更多人使用，或者资助这个自由开源项目背后持续的开发、测试、文档、发布和维护工作。',
    actionsLabel: '支持 OpenVitals',
    review: '在 Google Play 上评价',
    translate: '翻译 OpenVitals',
    liberapayAlt: '在 Liberapay 上支持 OpenVitals',
    more: '更多支持方式'
  },
  footer: {
    publisher: '由非营利协会 Hale MTÜ 发布。',
    nav: '页脚导航',
    documentation: '文档',
    privacy: '隐私',
    source: '源代码',
    translate: '翻译',
    support: '支持'
  }
}

export default zh
