import type { Messages } from '../messages'

const pt: Messages = {
  meta: {
    title: 'OpenVitals - Painel de saúde para Android, com os dados no seu telemóvel',
    description:
      'O OpenVitals é uma aplicação Android que funciona localmente para ver, registar, importar e compreender dados do Health Connect, sem contas, anúncios nem telemetria.',
    ogDescription:
      'Um painel de saúde para Android que funciona localmente com base no Health Connect, sem contas, anúncios nem telemetria.',
    twitterDescription:
      'Ferramentas de saúde para Android que funcionam localmente com os dados do Health Connect, sem contas, anúncios nem telemetria.'
  },
  hale: {
    eyebrow: 'Apps de saúde gratuitas e offline para Android',
    title: 'Os seus dados de saúde, no seu telemóvel e em mais lado nenhum.',
    text: 'A Hale MTÜ é a associação sem fins lucrativos por trás do OpenVitals, do OpenWatch e do OpenBridge. As apps não têm contas, anúncios, análises nem nuvem.',
    appsLabel: 'As apps',
    apps: {
      openvitals: { text: 'O painel. Lê os seus registos do Health Connect e transforma-os numa vista diária; importa, grava e regista, tudo no telemóvel.', link: 'Sobre o OpenVitals' },
      openwatch: { text: 'Os dispositivos. Emparelha relógios Garmin, Wear OS e Huawei, uma balança Xiaomi, medidores de tensão arterial Omron e dispositivos de saúde com Bluetooth padrão e copia o que registam para o Health Connect.', link: 'Sobre o OpenWatch' },
      openbridge: { text: 'A saída. Uma app opcional que passa os dados partilhados pelo OpenVitals a serviços online. Também descarrega mapas offline para o OpenVitals. Em fase inicial.', link: 'Sobre o OpenBridge' }
    },
    metaTitle: 'Hale - Apps de saúde gratuitas e offline para Android',
    metaDescription: 'A Hale MTÜ é a associação sem fins lucrativos por trás do OpenVitals, do OpenWatch e do OpenBridge: apps de saúde livres e gratuitas para Android, sem contas, sem anúncios e sem nuvem.',
    principlesTitle: 'O que as três apps têm em comum',
    principles: [
      { title: 'Sem conta, sem nuvem da Hale', text: 'Nada para registar e nenhum servidor da Hale. Os seus registos ficam no Health Connect do Android, a menos que decida enviá-los para outro lado.' },
      { title: 'Sem anúncios nem análises nas apps', text: 'Nenhum SDK de rastreio em nenhuma app, e nenhum negócio construído sobre os seus dados.' },
      { title: 'Livres e de código aberto', text: 'Todas as apps são software livre sob a AGPL-3.0-or-later, com o código no GitHub.' },
      { title: 'Geridas por uma associação sem fins lucrativos', text: 'A Hale MTÜ é uma associação sem fins lucrativos. As suas receitas destinam-se apenas aos seus fins e nunca são distribuídas.' }
    ],
    aboutTitle: 'Sobre a Hale',
    aboutText: 'Hale é a antiga palavra inglesa para saudável, como em «hale and hearty». A associação publica as apps e cuida do seu código e da sua comunidade. Escreva para hello@hale.ngo.'
  },
  openwatch: {
    metaTitle: 'OpenWatch - Relógios e uma balança para o Health Connect',
    metaDescription: 'O OpenWatch emparelha relógios Garmin, Wear OS e Huawei, uma balança Xiaomi e medidores de tensão arterial Omron por Bluetooth e copia o que registam para o Health Connect. Sem conta, sem servidor, sem permissão de internet.',
    eyebrow: 'Relógios e uma balança para o Health Connect',
    lede: 'O OpenWatch emparelha o seu relógio e a sua balança por Bluetooth, copia o que registam para o Health Connect e gere-os. Sem conta, sem servidor, sem permissão de internet.',
    devicesTitle: 'Os dispositivos compatíveis',
    devices: [
      { title: 'Relógios Garmin', text: 'Atividades, sono e bem-estar sincronizados com o próprio protocolo Bluetooth da Garmin, além de notificações, controlo de música, meteorologia, calendário, alarmes e encontrar o relógio.' },
      { title: 'Relógios Wear OS', text: 'A app OpenWatch para o relógio regista a frequência cardíaca, os passos e os pisos, treinos com GPS, um objetivo, zonas de frequência cardíaca e uma medição da recuperação cardíaca, natação em piscina e, à noite, a variabilidade da frequência cardíaca e, num relógio Samsung, SpO2 e temperatura da pele. Com os sensores de movimento calcula a dinâmica de uma corrida, os comprimentos e as braçadas de uma sessão de natação, e as séries e repetições de um treino de força. Registe no pulso água, peso ou tensão arterial, meça na hora a frequência cardíaca ou a VFC e sincronize tudo com um toque ou de forma agendada, com uma estimativa do sono todas as noites.' },
      { title: 'Pulseiras Huawei e Honor', text: 'Com o protocolo Bluetooth próprio da Huawei, sem app nem conta Huawei: passos, frequência cardíaca, oxigénio no sangue, sono com as fases, VFC e treinos com a rota sincronizados com o Health Connect, além das notificações e chamadas do telemóvel, controlos de música, o tempo, o calendário, alarmes, mostradores, um disparador da câmara e o GPS do telemóvel para os treinos. Testado com uma HUAWEI Band 11. Novo no OpenWatch 0.10.0.' },
      { title: 'Balança Xiaomi S400', text: 'Cada pesagem é guardada no Health Connect de imediato, com a app aberta ou fechada. A gordura corporal, a massa magra e a água corporal são estimadas no telemóvel.' },
      { title: 'Medidores de tensão arterial Omron', text: 'O X2+ Connect e o M2+ Connect, lidos pelo protocolo próprio da Omron. Cada leitura é guardada no Health Connect com a pulsação pouco depois de a fazer, com a app aberta ou fechada. Novidade no OpenWatch 0.9.0.' },
      { title: 'Dispositivos Bluetooth padrão', text: 'Cintas de frequência cardíaca, balanças, medidores de tensão arterial e glucómetros compatíveis com os perfis de saúde padrão do Bluetooth: as suas leituras vão para o Health Connect. Desde o OpenWatch 0.12.0 também os sensores de velocidade, cadência e potência de uma bicicleta e os sensores de pé para corrida, para um treino que grava no OpenVitals.' },
      { title: 'AirPods e Beats, através do LibrePods', text: 'A frequência cardíaca que uns AirPods Pro 3 medem e que o LibrePods escreve no Health Connect, lida de volta como frequência cardíaca em direto para um treino que grave no OpenVitals. O OpenWatch não se liga aos auriculares nem escreve nada. Novidade no OpenWatch 0.11.0.' }
    ],
    privacyTitle: 'Para onde vão os seus dados',
    privacy: [
      { title: 'Sem permissão de internet', text: 'A app do telemóvel não consegue aceder à internet. Tudo viaja por Bluetooth entre o dispositivo e o telemóvel.' },
      { title: 'Para o Health Connect', text: 'O que um dispositivo regista vai para o armazenamento de saúde do Android, onde o OpenVitals e qualquer app que autorize o podem ler.' },
      { title: 'O resto fica no telemóvel', text: 'As medições que o Health Connect não guarda, como o stress ou a Body Battery, ficam na base de dados própria do OpenWatch.' }
    ],
    pairText: 'O OpenWatch é de onde vêm os dados; o OpenVitals é onde os vê.'
  },
  openbridge: {
    metaTitle: 'OpenBridge - Enviar os dados do OpenVitals para serviços online',
    metaDescription: 'O OpenBridge é uma app opcional para Android que lê os dados partilhados pelo OpenVitals, os pode enviar para serviços online e descarrega mapas offline para o OpenVitals. Em fase inicial.',
    eyebrow: 'Opcional, em fase inicial',
    lede: 'O OpenVitals nunca se liga à internet. O OpenBridge é a app à parte que pode: lê apenas o que deixa o OpenVitals partilhar e pode enviá-lo para serviços online. Também descarrega mapas offline para o OpenVitals.',
    maps: {
      title: 'Mapas offline para o OpenVitals',
      text: 'O OpenVitals desenha as suas rotas em mapas offline, mas não os pode descarregar. O OpenBridge descarrega-os no telemóvel e entrega-os ao OpenVitals.',
      cards: [
        { title: 'Escolha uma região', text: 'Escolha um continente e depois um país ou uma parte dele, e veja o tamanho do mapa e quando foi feito. Descarregue-o e envie-o para o OpenVitals, que o importa em segundo plano.' },
        { title: 'Com mosaicos de elevação', text: 'Os mosaicos de elevação da região podem vir com o mapa. O OpenVitals usa-os para corrigir a altitude das suas rotas. As regiões muito grandes vêm sem eles.' },
        { title: 'Mapas grandes e atualizações', text: 'Os países grandes também estão divididos em regiões, e o OpenBridge diz quanto tempo demora um mapa grande. A transferência decorre em segundo plano e, se for interrompida, continua onde parou. Quando há um mapa mais recente, o OpenBridge sugere-o.' }
      ]
    },
    satellites: {
      title: 'Dados de satélites para relógios Huawei',
      text: 'Um relógio Huawei com GPS encontra a sua posição em segundos quando o telemóvel lhe dá as órbitas dos satélites. O OpenWatch não tem acesso à internet, por isso pede-as ao OpenBridge. É experimental, está desligado até o ligar e requer o OpenBridge 0.3.0 e o OpenWatch 0.12.0 ou mais recentes.',
      cards: [
        { title: 'Órbitas atuais de dados públicos', text: 'Obtidas do que os satélites GPS, GLONASS, Galileo e BeiDou emitem, publicado pelo BKG, a agência federal alemã de cartografia e geodesia. São descarregadas só quando o relógio as pede, no máximo a cada 15 minutos.' },
        { title: 'Órbitas previstas da Huawei', text: 'Um segundo interruptor acrescenta as órbitas dos próximos dias, que o relógio também pede e que só a Huawei faz. Vêm dos servidores da Huawei, sem conta Huawei.' },
        { title: 'Verificados antes do envio', text: 'Dados de satélites errados já danificaram relógios, por isso cada satélite é verificado. O que estiver fora do sítio é deixado de fora e, em caso de dúvida, o relógio não recebe nada.' }
      ]
    },
    stepsTitle: 'Como obtém os dados',
    steps: [
      'Nas definições do OpenVitals, ative a partilha com outras apps. Vem desativada.',
      'No OpenBridge, peça os grupos que quer partilhar. O Android pergunta uma vez por cada um dos onze grupos e pode alterar a resposta mais tarde nas definições.',
      'Leia um grupo ou todos: totais diários da última semana, amostras do último dia, sessões e percursos do último mês.'
    ],
    privacyTitle: 'Para onde vão os seus dados',
    privacy: [
      { title: 'Nada é enviado sozinho', text: 'Os dados de saúde só saem do telemóvel quando liga um serviço e toca em Enviar. Ainda não há nenhum serviço ligado.' },
      { title: 'Transferências sem dados de saúde', text: 'Os servidores veem que ficheiro o seu telemóvel descarrega, o endereço IP e a versão da app. Não lhes são enviados dados de saúde nem rotas.' },
      { title: 'Sem conta, sem servidor da Hale', text: 'Os mapas vêm de um espelho público dos mapas Mapsforge, e os dados de satélites do BKG e, só se o ligar, da Huawei.' }
    ],
    statusTitle: 'Em que ponto está',
    statusText: 'Ainda não há nenhum serviço online ligado. Ler os dados partilhados requer o OpenVitals 2.18.0 ou mais recente, e os mapas requerem a versão 2.22.3 ou mais recente. Os dados de satélites são experimentais e requerem o OpenBridge 0.3.0 e o OpenWatch 0.12.0 ou mais recentes. Acompanhe o trabalho no GitHub.'
  },
  websitePrivacy: {
    metaDescription: 'O que o hale.ngo recolhe quando o visita: estatísticas sem cookies, um cookie de idioma e registos do alojamento.',
    title: 'Privacidade do site',
    intro: 'Este aviso refere-se ao site hale.ngo, não às apps. As apps não contêm ferramentas de análise.',
    appsIntro: 'Cada app tem a sua própria política de privacidade:',
    sections: [
      {
        title: 'Quem é o responsável',
        text: [
          'Mittetulundusühing Hale (Hale MTÜ), associação sem fins lucrativos registada na Estónia, número de registo 80677610. Contacto: hello@hale.ngo.'
        ]
      },
      {
        title: 'Estatísticas do site',
        text: [
          'Para medir as visitas, usamos o Plausible Analytics, que trata estes dados em nosso nome. Regista a página que vê, o site ou a campanha de onde vem, o seu navegador, sistema operativo e tipo de dispositivo, a sua localização aproximada (país, região e cidade), a hora da visita, até onde percorre a página e quanto tempo permanece. Também regista os cliques em ligações para outros sites e as transferências de ficheiros.',
          'O Plausible não usa cookies nem guarda nada no seu dispositivo. Usa o seu endereço IP e os dados do navegador (User-Agent) para determinar a localização e o tipo de dispositivo, e para criar um identificador que distingue as visitas. O identificador depende de um valor aleatório que é eliminado a cada 24 horas. O Plausible não guarda o seu endereço IP nem o User-Agent completo.',
          'Alguns endereços, como hale.ngo/, reencaminham para outra página do site. Nesse momento, o endereço da página de onde vem, sem os parâmetros de pesquisa, é adicionado brevemente à ligação para medirmos a origem das visitas. A nova página remove-o da barra de endereço.'
        ]
      },
      {
        title: 'Porque usamos estatísticas',
        text: [
          'Usamo-las para compreender como as pessoas encontram e utilizam o site, e para o melhorar. O fundamento jurídico é o nosso interesse legítimo em fazê-lo (artigo 6.º, n.º 1, alínea f), do RGPD).'
        ]
      },
      {
        title: 'Onde e durante quanto tempo guardamos as estatísticas',
        text: [
          'O Plausible guarda os dados dos visitantes na UE. Conservamos as estatísticas enquanto usarmos o Plausible, salvo se as eliminarmos antes.'
        ],
        link: { hrefKey: 'plausible', label: 'Política de dados do Plausible' }
      },
      {
        title: 'Cookie de idioma',
        text: [
          'Quando abre uma página, o site guarda o respetivo idioma no cookie NEXT_LOCALE durante um ano, no máximo, para que hale.ngo/ abra nesse idioma da próxima vez. Não é usado para estatísticas e pode eliminá-lo no navegador.'
        ]
      },
      {
        title: 'Alojamento e botão de donativo',
        text: [
          'O site está alojado no GitHub Pages. O GitHub regista os endereços IP dos visitantes por motivos de segurança e pode tratá-los fora da UE. O fundamento jurídico é o nosso interesse legítimo em ter um site seguro e funcional (artigo 6.º, n.º 1, alínea f), do RGPD).',
          'A imagem do botão de donativo na página do OpenVitals é carregada a partir de liberapay.com, pelo que o Liberapay recebe o seu endereço IP nesse momento.'
        ],
        link: { hrefKey: 'github', label: 'Declaração de privacidade do GitHub' }
      },
      {
        title: 'Os seus direitos',
        text: [
          'Pode pedir-nos o acesso aos seus dados pessoais, a sua retificação, o seu apagamento ou a limitação do seu tratamento. Também pode opor-se ao seu tratamento. Escreva para hello@hale.ngo. Podemos não conseguir saber quais as estatísticas que lhe dizem respeito, porque o Plausible não cria nenhum identificador permanente.',
          'Também pode apresentar uma reclamação à sua autoridade de proteção de dados. Na Estónia, é a Inspeção de Proteção de Dados.'
        ],
        link: { hrefKey: 'authority', label: 'Inspeção de Proteção de Dados da Estónia' }
      }
    ],
    updated: 'Última atualização:'
  },
  banner: {
    text: 'As apps de saúde da Hale são gratuitas para todos.',
    link: 'Doe para apoiar apps de saúde gratuitas.'
  },
  donate: {
    metaDescription: 'Porque a Hale pede donativos e o que o seu apoiaria.',
    title: 'Porque pedimos donativos',
    why: [
      'Se estivéssemos consigo à mesma mesa, começaríamos por isto: as apps da Hale são gratuitas e queremos que continuem a sê-lo para todos. Não têm anúncios e não ganhamos dinheiro com os seus dados.',
      'Ainda assim, manter a associação custa dinheiro. Nas contas publicadas até agora, todas as receitas vêm de donativos. Em setembro e outubro de 2026, gastámos mais do que recebemos.',
      'Nunca terá de fazer um donativo para usar as apps. Mas, se lhe são úteis e pode dar 5 €, ajuda-nos a pagar a próxima fatura. Obrigado.'
    ],
    button: 'Doar com o Liberapay',
    supportTitle: 'O que o seu donativo apoiaria',
    supportText: 'Todos os donativos vão para um fundo comum, seja qual for o valor. Ajudam a pagar o que precisamos para manter a Hale, como o e-mail, o armazenamento de ficheiros e as taxas das lojas de apps.',
    plansIntro: 'À medida que os donativos aumentarem, também queremos:',
    plans: [
      'criar a nossa própria infraestrutura de CI, o sistema automático que compila e testa as nossas apps',
      'comprar dispositivos iOS para desenvolvimento e testes, para lançar a app no ecossistema da Apple',
      'recompensar quem contribui para o projeto',
      'pagar o registo de uma marca'
    ],
    accountsText: 'No Liberapay, pode escolher o valor. Todos os meses, publicamos nas nossas contas públicas o que recebemos e gastamos.',
    reports: 'Ver os relatórios mensais e os dados'
  },
  nav: {
    primary: 'Navegação principal',
    docs: 'Documentação',
    blog: 'Blog',
    donate: 'Para doadores',
    menu: 'Menu',
    closeMenu: 'Fechar menu',
    install: 'Instalar',
    home: 'Início da Hale',
    language: 'Idioma'
  },
  hero: {
    eyebrow: 'Ferramentas de saúde para Android que funcionam localmente',
    lede:
      'Um painel privado do Health Connect para ver, registar, importar e compreender os seus dados de saúde, sem contas, anúncios, telemetria nem uma nuvem do OpenVitals.',
    install: 'Instalar no Android',
    docs: 'Ler a documentação',
    actionsLabel: 'Ações do OpenVitals'
  },
  proof: {
    label: 'Garantias de privacidade do OpenVitals',
    points: [
      'Sem conta na nuvem do OpenVitals',
      'A aplicação não tem permissão de internet',
      'Sem anúncios nem SDK de telemetria',
      'O Health Connect continua a ser a fonte de referência'
    ]
  },
  intro: {
    eyebrow: 'Feito para pessoas, não para perfis',
    title: 'Os dados de saúde devem ser úteis sem irem parar à base de dados de outra pessoa.',
    text:
      'O OpenVitals lê os registos compatíveis do Health Connect, transforma-os em vistas diárias claras e ecrãs de detalhe, e mantém o controlo no dispositivo. A decisão é sua: que permissões concede e quando é que algo é escrito.'
  },
  privacy: {
    eyebrow: 'A nossa posição sobre privacidade',
    title: 'Sem conta. Sem feed. Sem negócio de dados nos bastidores.',
    text:
      'A aplicação Android foi pensada em torno de ações locais e explícitas. Lê o Health Connect, guarda as preferências no dispositivo e só escreve registos de saúde depois de uma ação sua: guardar, importar, gravar, editar ou eliminar.',
    link: 'Ver os detalhes de privacidade',
    detailsLabel: 'Detalhes de privacidade',
    items: [
      {
        title: 'Local por predefinição',
        text: 'O painel da aplicação não precisa de nenhum servidor do OpenVitals.'
      },
      {
        title: 'Acesso concedido por si',
        text: 'As permissões do Health Connect continuam visíveis e são dadas de forma consciente.'
      },
      {
        title: 'Código aberto',
        text: 'A aplicação Android e a documentação estão disponíveis no GitHub.'
      }
    ]
  },
  devices: {
    eyebrow: 'Wearables',
    title: 'Funciona com o seu relógio.',
    text:
      'Emparelhe relógios Garmin, Wear OS e Huawei e a balança Xiaomi no OpenWatch, do mesmo projeto, ou ligue qualquer outro wearable através do Gadgetbridge ou da aplicação oficial do fabricante. Tudo vai parar ao Health Connect, e o OpenVitals reúne tudo num único painel privado.',
    link: 'Como funciona a sincronização com o Health Connect',
    listLabel: 'Relógios e sensores compatíveis',
    points: [
      {
        title: 'Qualquer wearable que escreva no Health Connect',
        text: 'Seja através do OpenWatch, do Gadgetbridge ou da aplicação oficial do fabricante, se a aplicação complementar sincronizar com o Health Connect, o OpenVitals vê os dados. Com o OpenWatch no telemóvel, as duas aplicações partilham um perfil corporal e o painel mostra o seu relógio com a bateria e um botão para sincronizar.'
      },
      {
        title: 'Sono, frequência cardíaca, passos e treinos',
        text: 'Todas as métricas do seu wearable chegam ao Health Connect: fases do sono, frequência cardíaca, VFC, passos e treinos aparecem num painel claro.'
      },
      {
        title: 'Sensores em tempo real através do OpenWatch',
        text: 'As bandas de frequência cardíaca, os sensores de velocidade, cadência e potência de uma bicicleta e os sensores de pé para corrida emparelham-se no OpenWatch e dão dados em tempo real ao OpenVitals enquanto grava um treino, tal como a frequência cardíaca do seu relógio.'
      }
    ]
  },
  features: {
    eyebrow: 'O que faz',
    title: 'Ver, importar, gravar, registar e compreender. Tudo no telemóvel.',
    cards: [
      {
        title: 'Todas as métricas num só lugar',
        text: 'Atividade, sono, coração, corpo, hidratação, nutrição, ciclo e medicamentos num painel diário. As tendências, as estatísticas e os ecrãs de detalhe estão a um toque de distância quando quiser saber o que mudou. Cada mosaico pode ir de pequeno a grande, e os passos, as bebidas e o sono desenham um gráfico quando têm espaço.',
        accent: '#0f766e'
      },
      {
        title: 'Importe o que já tem',
        text: 'Traga exportações do Apple Health e ficheiros FIT, GPX, KML/KMZ, TCX e CSV, um de cada vez ou pastas inteiras. Um CSV pode trazer as pesagens de uma balança, as noites de uma app de sono, um registo de pressão arterial, uma folha de refeições, uma lista de alimentos ou os treinos que exportou. O histórico que construiu noutro lado vem consigo.',
        accent: '#2f6f9f'
      },
      {
        title: 'Grave atividades e treinos',
        text: 'Rotas GPS em mapas offline que rodam e acompanham o seu movimento, indicações curva a curva do CoMaps em tempo real com a rota planeada no mapa, sensores BLE de frequência cardíaca, cadência e potência, anúncios de voz, voltas e contagem de repetições. Uma caminhada, corrida ou volta de bicicleta com GPS pode pausar e retomar sozinha. Uma gravação pode ter um objetivo: um tempo, uma distância, um ritmo, intervalos, uma zona de frequência cardíaca ou energia. Planos de treino criados uma vez e feitos como sessões guiadas, com séries, peso e descanso por exercício, repetições contadas pelo telemóvel e descansos em contagem decrescente. As rotas importadas e gravadas têm a altitude corrigida com mosaicos de elevação guardados no telemóvel. Qualquer treino pode ser exportado sem a rota em TCX, FIT ou CSV. Só é escrito no Health Connect quando guarda.',
        accent: '#d95c3f'
      },
      {
        title: 'Funciona com o seu relógio',
        text: 'Os relógios Garmin, Wear OS e Huawei e a balança Xiaomi sincronizam através do OpenWatch, do mesmo projeto; qualquer outro wearable através do Gadgetbridge ou da aplicação do fabricante. Tudo chega ao Health Connect e a um único painel. Com o OpenWatch no telemóvel, as duas aplicações partilham um perfil corporal e o objetivo diário de água, o painel mostra a bateria do seu relógio com um botão para sincronizar, uma gravação pode usar a frequência cardíaca do relógio e uma corrida gravada num relógio Wear OS mostra a sua dinâmica de corrida.',
        accent: '#a07b00'
      },
      {
        title: 'Registe os números que mais ninguém conhece',
        text: 'A pesagem completa de uma balança de composição corporal, do peso e gordura à água corporal, altura, tensão arterial com o contexto da medição, as manhãs comparadas com as noites e categorias segundo a diretriz que escolher (ACC/AHA, ESH, ESC ou ISH), VFC, glicemia, VO2 máx., refeições, bebidas, alimentos que define uma vez com os respetivos nutrientes e regista por porção, totais diários de qualquer nutriente escritos diretamente, uma noite de sono ou uma sesta, e minutos de atenção plena. Registo manual rápido, com lembretes e widgets no ecrã inicial.',
        accent: '#1f9d55'
      },
      {
        title: 'Um relatório que o seu médico pode ter na mão',
        text: 'Escolha as métricas e um intervalo de tempo, e a aplicação cria um PDF no seu telemóvel: gráficos, estatísticas e secções clínicas de tensão arterial, glicemia, treinos, sono, registo do ciclo e medicamentos. Cada nutriente que regista, da fibra ao selénio, pode ter o seu próprio gráfico. Partilhe-o ou guarde-o; nada é enviado para a internet.',
        accent: '#4f5d9e'
      },
      {
        title: 'Um registo do ciclo que continua a ser seu',
        text: 'Um registo do dia para sangramento, dor, humor, energia, sintomas, notas e testes, uma coisa de cada vez. O intervalo previsto para a próxima menstruação vem do seu próprio histórico, um esquema de pílula contracetiva lembra-lhe os dias de toma, e o Health Connect guarda os respetivos registos enquanto o diário fica no seu telemóvel, protegido por uma permissão própria.',
        accent: '#b03a5b'
      },
      {
        title: 'Medicamentos segundo o seu esquema',
        text: 'Esquemas para todos os dias, certos dias da semana, de tantos em tantos dias ou quando necessário. Com o lembrete de cada toma, marca-a como tomada, ignora-a ou pede novo lembrete daqui a 10 minutos, e o registo de tomas mostra contagens e um gráfico. Pode contar o que lhe resta em casa, e o lembrete diz quando está na altura de comprar mais. Uma vitamina ou um suplemento pode indicar o que contém um comprimido, e cada toma marcada como tomada soma-o à sua nutrição. Os nomes dos medicamentos são sugeridos a partir de registos públicos enquanto escreve e, a partir do Android 14, o medicamento fica também nos seus registos médicos.',
        accent: '#a3459a'
      },
      {
        title: 'Indicadores calculados no seu telemóvel',
        text: 'As pontuações do sono, a Energia corporal e a Prontidão diária são calculadas no dispositivo com base nas suas próprias linhas de base. A Energia corporal avalia a qualidade do seu sono (eficiência, tempo acordado, sono profundo e REM) e não apenas a duração. Nenhuma nuvem lê os seus dados para lhe dizer como dormiu.',
        accent: '#6b5dd3'
      },
      {
        title: 'Uma cópia local do Health Connect',
        text: 'O OpenVitals guarda uma cópia dos registos do Health Connect que pode ler, e os ecrãs leem essa cópia em vez de esperar pelo Health Connect, por isso abrem depressa e o limite de pedidos já não os deixa vazios. O que guarda ou importa entra logo na cópia e chega ao Health Connect tão depressa quanto ele aceita, por isso uma exportação grande do Apple Health chega ao fim. A cópia fica no seu telemóvel, e em Definições, Cópia de segurança guarda tudo num único ficheiro encriptado com palavra-passe que fica consigo.',
        accent: '#52606d'
      }
    ]
  },
  screens: {
    label: 'Capturas de ecrã do OpenVitals',
    eyebrow: 'A aplicação por dentro',
    title: 'Pensado para ver o dia num relance e aprofundar quando importa.',
    items: [
      {
        src: '/images/screens/pt/heart-rate-day.png',
        alt: 'OpenVitals: Frequência cardíaca',
        label: 'Frequência cardíaca'
      },
      {
        src: '/images/screens/pt/log-metrics.png',
        alt: 'OpenVitals: Adicionar registo',
        label: 'Adicionar registo'
      },
      {
        src: '/images/screens/pt/imports.png',
        alt: 'OpenVitals: Importar e exportar',
        label: 'Importar e exportar'
      },
      {
        src: '/images/screens/pt/health-report.png',
        alt: 'OpenVitals: Relatório de saúde',
        label: 'Relatório de saúde'
      }
    ]
  },
  reviews: {
    label: 'Críticas no Google Play',
    eyebrow: 'Do Google Play',
    title: 'O que dizem as pessoas depois de o usarem no dia a dia.',
    text: 'Citações literais de críticas públicas na página do Google Play, no idioma original.',
    link: 'Ler todas as críticas no Google Play',
    trackLabel: 'Carrossel de críticas, deslize para o lado para ver mais',
    ratingLabel: '{rating} de 5 estrelas',
    translatedNote: 'Traduzido pelo Google',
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
    eyebrow: 'Obter o OpenVitals',
    title: 'Instale o OpenVitals no Android.',
    text: 'Escolha o canal Android que melhor se adapta à forma como atualiza as aplicações. O OpenVitals também está disponível em versões assinadas para quem prefere transferir diretamente do projeto.',
    moreLabel: 'Mais recursos de instalação',
    guide: 'Guia de instalação',
    haleFdroid: 'Repositório F-Droid da Hale',
    cards: [
      {
        title: 'Google Play',
        text: 'Use a via habitual de instalação e atualização do Android.',
        hrefKey: 'playStore',
        badge: '/images/google-play-badge.png',
        alt: 'Disponível no Google Play'
      },
      {
        title: 'F-Droid',
        text: 'Instale através da loja de aplicações Android livres e de código aberto.',
        hrefKey: 'fdroid',
        badge: '/images/fdroid-badge.svg',
        alt: 'Disponível no F-Droid'
      },
      {
        title: 'Versões no GitHub',
        text: 'Transfira os APK assinados diretamente do projeto.',
        hrefKey: 'releases',
        badge: '/images/github-releases-badge.svg',
        alt: 'Disponível no GitHub'
      }
    ]
  },
  support: {
    eyebrow: 'Apoie o projeto',
    title: 'Ajude o OpenVitals a crescer.',
    text: 'Deixe uma crítica positiva no Google Play, traduza a aplicação Android para chegar a mais pessoas ou financie o desenvolvimento, os testes, a documentação, as versões e a manutenção contínuos deste projeto livre e de código aberto.',
    actionsLabel: 'Apoiar o OpenVitals',
    review: 'Avaliar no Google Play',
    translate: 'Traduzir o OpenVitals',
    liberapayAlt: 'Apoiar o OpenVitals no Liberapay',
    more: 'Mais formas de apoiar'
  },
  footer: {
    publisher: 'Publicado pela Hale MTÜ, uma associação sem fins lucrativos.',
    nav: 'Navegação do rodapé',
    documentation: 'Documentação',
    privacy: 'Privacidade',
    source: 'Código-fonte',
    translate: 'Traduzir',
    support: 'Apoiar'
  }
}

export default pt
