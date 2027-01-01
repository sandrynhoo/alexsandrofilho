/* =========================================================
   TUDO o que aparece no site é editado AQUI.
   - Nos perfis, pode colocar só o @ (ex.: '@alexsandrofilho')
     ou o link completo. Deixou vazio = aparece "em breve".
   - Para trocar a foto, coloque o arquivo em img/ e escreva
     o caminho em "foto".
   - Depois de mudar, rode:  node scripts/build.mjs
     (deixa o texto pronto no index.html para o Google e para
     o site abrir mais rápido; sem isso, o site mostra a
     mudança do mesmo jeito, só que montada no navegador)
   ========================================================= */
window.SITE = {
  nome: 'Alexsandro Filho',
  titulo: 'digital creator',
  rodape: 'Powered by ASTROTURFING',   // texto depois do nome no rodapé (vazio = não aparece)
  // Foto de perfil (círculo do topo), em WebP com 3 tamanhos
  foto: {
    src: 'img/alexsandro-filho-perfil-2026-480.webp',
    srcset: 'img/alexsandro-filho-perfil-2026-160.webp 160w, img/alexsandro-filho-perfil-2026-320.webp 320w, img/alexsandro-filho-perfil-2026-480.webp 480w',
    largura: 480, altura: 480,
    alt: 'Foto de perfil de Alexsandro Filho',
  },

  // Os perfis, na ordem em que aparecem
  canais: [
    {
      nome: 'Esportes',
      cor: '#2f6bff',
      instagram: '@oalexsandrofilho', tiktok: '@alexsandro_filho', youtube: '@alexsandrofilho',
    },
    {
      nome: 'IRL',
      cor: '#4d8dff',
      instagram: '@alexsandrofilho.irl', tiktok: '@alexsandrofilho.irl', youtube: '@alexsandro-filho',
    },
    {
      nome: 'Tech',
      cor: '#6fb1ff',
      instagram: '@alexwemby', tiktok: '@alexsandrofilho.ia', youtube: '@oalexsandrofilho',
    },
  ],

  // Seção "Sobre" no fim da página. Cada item da lista é um parágrafo.
  // Posts do X mostrados na seção "No X". Lista vazia = seção some.
  // "url" é obrigatório; "texto" e "data" aparecem enquanto o X carrega
  // (ou se ele falhar). Também dá para colocar só o link, entre aspas.
  postsX: [
    {
      url: 'https://x.com/alexsandrofilh/status/2139050439433671047',
      texto: 'galera do https://t.co/gkJeJr6XqL\n\nsegue aí ✌🏻',
      data: 'January 1, 2027',
    },
  ],

  sobre: [
    'Natural de Manaus, Alexsandro Malheiros Coutinho Filho nasceu em 2003. É técnico em Informática pelo Instituto Federal do Amazonas (IFAM), formação concluída em 2020, e graduado em Jornalismo pela Faculdade Metropolitana de Manaus (Fametro), em 2024.',
    'Sua trajetória na produção de conteúdo digital começou em 2022, com foco no universo esportivo. Desde então, passou a desenvolver projetos voltados ao jornalismo, à comunicação e à criação de conteúdo para plataformas digitais.',
    'Além do esporte, seus interesses abrangem áreas como tecnologia, inteligência artificial e lifestyle, ampliando suas possibilidades de atuação e produção de conteúdo.',
    'Seu trabalho é orientado pela busca por novas formas de comunicar, produzir informação e desenvolver projetos que conectem diferentes áreas de interesse.',
  ],

  // Ficha técnica ao lado do texto da "Biografia"
  ficha: {
    nome: 'Alexsandro Filho',
    bandeira: true,   // bandeira do Brasil ao lado do nome
    itens: [
      { rotulo: 'Formação', valor: 'TI e Jornalismo' },
      { rotulo: 'Ensino', valor: 'IFAM | Fametro' },
      { rotulo: 'Nascimento', valor: '16/03/2003' },
      { rotulo: 'Local', valor: 'Manaus, AM' },
    ],
  },

  // Google e redes sociais. Depois de mudar este arquivo, rode:
  //   node scripts/build.mjs
  seo: {
    url: 'https://alexsandrofilho.com/',
    titulo: 'Alexsandro Filho | Jornalista e digital creator de Manaus',
    descricao: 'Alexsandro Filho é jornalista e digital creator de Manaus (AM). Conteúdo de esportes, IRL e tecnologia: todos os canais no Instagram, TikTok, YouTube e X.',
    descricaoCurta: 'Esportes, IRL e Tech: todos os meus canais em um só lugar.',
    nomeCompleto: 'Alexsandro Malheiros Coutinho Filho',
    cargo: ['Jornalista', 'Digital creator'],
    descricaoPessoa: 'Jornalista e criador de conteúdo digital de Manaus (AM), com canais de esportes, IRL e tecnologia.',
    // Ajuda o Google a não confundir você com pessoas de nome parecido
    diferenciar: 'Jornalista e criador de conteúdo brasileiro, nascido em Manaus (AM) em 2003. Não é o jogador de futebol homônimo.',
    // Outros perfis seus que não estão nos botões (entram só para o Google)
    outrosPerfis: ['https://x.com/alexsandrofilh'],
    local: 'Manaus, Amazonas, Brasil',
    nascimento: '2003-03-16',   // ano-mês-dia, para o Google
    formacao: ['Instituto Federal do Amazonas (IFAM)', 'Faculdade Metropolitana de Manaus (Fametro)'],
    assuntos: ['Esportes', 'Futebol', 'Jornalismo', 'Tecnologia', 'Inteligência artificial', 'Lifestyle'],
    // Imagem destacada 16:9 (Google, Discover, WhatsApp, Instagram...)
    imagem: {
      jpg: 'img/alexsandro-filho-digital-creator-2026.jpg',
      webp: 'img/alexsandro-filho-digital-creator-2026.webp',
      webpSrcset: 'img/alexsandro-filho-digital-creator-2026-800.webp 800w, img/alexsandro-filho-digital-creator-2026.webp 1200w',
      largura: 1200, altura: 675,
      mostrarNoSite: false,   // true = aparece também no começo da Biografia
      alt: 'Alexsandro Filho, digital creator de Manaus, de moletom preto em frente a um fundo branco',
    },
  },
};
