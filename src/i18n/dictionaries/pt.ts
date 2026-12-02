export const pt = {
  meta: {
    title: "Gabriel Costa | Sites e sistemas para pequenos negócios",
    description:
      "Desenvolvedor em Porto Alegre. Sites, catálogo com pedido online, agendamento e sistemas para pequenos negócios. Trabalho sozinho, do rascunho ao site no ar.",
  },
  nav: {
    projects: "Projetos",
    services: "Serviços",
    process: "Processo",
    about: "Sobre",
    contact: "Contato",
    cta: "Orçamento",
    available: "Disponível para freelance",
    menuOpen: "Abrir menu",
    menuClose: "Fechar menu",
    language: "Idioma",
    skip: "Pular para o conteúdo",
    home: "Início",
  },
  hero: {
    greet: "Olá, eu sou",
    firstName: "Gabriel",
    lastName: "Costa",
    role: "Desenvolvedor full stack",
    intro:
      "Sites, catálogos e sistemas para pequenos negócios. Trabalho sozinho, do primeiro rascunho até o site no ar, com escopo e prazo combinados antes de começar.",
    cta: "Me conta o que você precisa",
    secondary: "Ver projetos",
    available: "Disponível para freelance",
    wordmark: "Portfólio",
  },
  projects: {
    heading: "Projetos selecionados",
    intro: "Problema, solução e o que está no ar.",
    cta: {
      label: "Próximo projeto",
      title: "Seu projeto pode ser o próximo.",
      text: "Me conta o que o seu negócio precisa.",
      button: "Falar no WhatsApp",
    },
    labels: {
      problem: "O problema",
      did: "O que eu fiz",
      demo: "Ver demo",
      code: "Ver código",
      stack: "Feito com",
      study: "Ver estudo",
      concept: "Conceito",
    },
    note: "Bonfa e Maraska são estudos conceituais de portfólio, sem vínculo oficial com as marcas e sem contratação ou publicação por clientes.",
    items: [
      {
        title: ".Partida",
        tag: "Produto próprio · PWA",
        summary:
          "Organize partidas casuais de futebol, vôlei, basquete, tênis e mais.",
        problem:
          "Marcar uma partida casual dependia de grupo de WhatsApp, mensagens soltas e confirmação no grito.",
        did: "App PWA com cadastro, criação de partidas por esporte, vagas, aprovação de jogadores, chat em tempo real e notificações. Supabase para autenticação, Postgres e Realtime.",
        tech: ["Vite", "React", "TypeScript", "Tailwind CSS", "Supabase", "PWA"],
        github: "https://github.com/gabrielcsdias/PontoPartida",
        demo: "https://pontopartida.com/",
        concept: false,
      },
      {
        title: "PoaBus",
        tag: "Mobile · tempo real",
        summary: "Ônibus de Porto Alegre em tempo real.",
        problem:
          "Apps de transporte com login, anúncio e previsão de chegada pouco clara.",
        did: "App Android nativo com mapa vetorial, GPS a cada 15 s, previsão calculada localmente, favoritos e 26 testes automatizados.",
        tech: ["Kotlin", "Jetpack Compose", "MapLibre"],
        github: "https://github.com/gabrielcsdias/PoaBus",
        demo: "",
        concept: false,
      },
      {
        title: "Bonfa",
        tag: "Landing page · conceito",
        summary: "Landing page para o cachorro-quente Bonfa, tradição de Porto Alegre.",
        problem:
          "Marca de 1993 sem site próprio e com a história espalhada em redes sociais.",
        did: "Landing page com história, cardápio, endereços e pedido no WhatsApp.",
        tech: ["HTML", "CSS", "JavaScript", "GSAP"],
        github: "",
        demo: "https://bonfa-landing.vercel.app/",
        concept: true,
      },
      {
        title: "Maraska Lanches",
        tag: "Landing page · conceito",
        summary: "Landing page para a lanchonete Maraska, especializada em Xis.",
        problem:
          "Cardápio extenso e pedidos espalhados no WhatsApp, sem uma página que apresente a marca.",
        did: "Página com cardápio por categoria, como pedir, entrega e pagamento.",
        tech: ["HTML", "CSS", "JavaScript"],
        github: "",
        demo: "https://maraska-lanches.vercel.app/",
        concept: true,
      },
      {
        title: "Infinite Tic Tac Toe",
        tag: "Tempo real",
        summary: "Jogo multiplayer com estado sincronizado.",
        problem: "Sincronizar partidas em tempo real sem travar.",
        did: "Frontend em React e Next, backend em Node com Express e lógica de partida compartilhada.",
        tech: ["React", "Next.js", "TypeScript", "Node.js", "Express"],
        github: "https://github.com/gabrielcsdias/infinite-tic-tac-toe-front",
        demo: "https://infinite-ttt-online.vercel.app/",
        concept: false,
      },
    ],
  },
  services: {
    heading: "O que eu faço",
    items: [
      {
        title: "Site institucional",
        description:
          "Para quem precisa aparecer no Google, passar confiança e transformar visita em contato.",
      },
      {
        title: "Catálogo e pedidos",
        description:
          "Para padarias, restaurantes e lojas que recebem pedido no WhatsApp.",
      },
      {
        title: "Agendamento",
        description:
          "Para clínicas, consultórios e estúdios que marcam tudo por telefone.",
      },
      {
        title: "Sistema sob medida",
        description:
          "Para operações que dependem de planilha, ERP ou processo manual.",
      },
    ],
  },
  process: {
    heading: "Como funciona",
    steps: [
      {
        title: "Conversa",
        text: "Uma conversa para entender o problema, o que você precisa e o orçamento.",
      },
      {
        title: "Proposta",
        text: "Escopo, prazo e investimento combinados por escrito.",
      },
      {
        title: "Conteúdo e design",
        text: "Estrutura, textos e layout aprovados por você antes de virar código.",
      },
      {
        title: "Desenvolvimento",
        text: "Entregas contínuas e ambiente de teste para acompanhar.",
      },
      {
        title: "Entrega e suporte",
        text: "Site no ar, treinamento para atualizar e manutenção opcional.",
      },
    ],
  },
  panel: {
    label: "Como eu penso",
    phrase: "Não entrego só um site. Entrego um problema resolvido.",
    sign: "Gabriel",
  },
  about: {
    heading: "Sobre",
    paragraphs: [
      "Sou Gabriel Costa, desenvolvedor full stack em Porto Alegre. Trabalho com React, Next.js, C# e .NET, construindo sites, sistemas e integrações que rodam em produção.",
      "Atuei como PJ na D9 Future entre 2024 e 2026, em produtos para hotéis, educação, logística e ERP. Antes disso passei por atendimento e rotinas administrativas, o que me ensinou que tecnologia só resolve quando resolve um problema de gente.",
      "Eu apresento a proposta, escrevo o código e respondo o suporte. Você sabe sempre com quem está falando.",
    ],
    labels: {
      profile: "Sobre",
      experience: "Experiência",
      ai: "IA & Automação",
      education: "Formação",
      stack: "Tecnologias",
    },
    experience: [
      {
        company: "D9 Future",
        role: "Desenvolvedor Full Stack (PJ)",
        period: "2024 - 2026",
        description:
          "Aplicações web em React, Angular e C#, com integrações, manutenção e evolução de sistemas em produção.",
      },
      {
        company: "Master Hotéis Porto Alegre",
        role: "Jovem Aprendiz",
        period: "2021 - 2023",
        description:
          "Apoio à recepção, ao financeiro e ao recursos humanos, no atendimento e na organização das rotinas internas.",
      },
    ],
    education: [
      {
        name: "Alcides Maya",
        period: "2023 - 2025",
        course: "Ensino Técnico em Tecnologia da Informação",
      },
      {
        name: "UniRitter",
        period: "2025 - Atual",
        course: "Análise e Desenvolvimento de Sistemas",
      },
    ],
  },
  companies: {
    heading: "Empresas com quem já trabalhei",
    note: "via D9 Future, 2024–2026",
    items: [
      { name: "B2B Plataforma de Hotéis", image: "/images/business/b2bhotel-logo.png" },
      { name: "Motorah", image: "/images/business/motorah-logo.png" },
      { name: "Rede Maristas", image: "/images/business/maristas-logo.png" },
      { name: "Nous Group", image: "/images/business/nous-logo.webp" },
      { name: "Senac Rio Grande do Sul", image: "/images/business/senacrs-logo.png" },
      { name: "Sinos Tecnologia", image: "/images/business/sinos-logo.png" },
    ],
  },
  faq: {
    heading: "Perguntas frequentes",
    items: [
      {
        question: "Quanto custa um site?",
        answer:
          "Depende do escopo. Depois de uma conversa eu envio uma proposta com escopo, prazo e valor fechados.",
      },
      {
        question: "Em quanto tempo fica pronto?",
        answer:
          "Depende do escopo. Cada tipo de projeto tem um ritmo próprio e o prazo exato entra na proposta.",
      },
      {
        question: "Preciso ter logo, fotos e textos?",
        answer:
          "Não. Se você já tem, uso o que existe. Se não, a gente monta o conteúdo junto e você aprova antes de publicar.",
      },
      {
        question: "O site é meu?",
        answer: "É. Domínio, hospedagem e código ficam no seu nome.",
      },
      {
        question: "Quem cuida da manutenção?",
        answer:
          "Você pode atualizar sozinho depois do treinamento, ou contratar um plano de manutenção. O combinado fica por escrito.",
      },
      {
        question: "Você atende fora de Porto Alegre?",
        answer: "Atendo remoto em todo o Brasil, com reuniões por vídeo e WhatsApp.",
      },
      {
        question: "E a LGPD?",
        answer:
          "Seus dados são usados só para responder ao contato. O site pode incluir política de privacidade e consentimento.",
      },
    ],
  },
  contact: {
    heading: "Vamos trabalhar juntos",
    lead: "Uma mensagem no WhatsApp basta. Me diz o que o seu negócio faz e o que você quer resolver.",
    whatsapp: "Abrir WhatsApp",
    available: "Disponível para freelas",
    whatsappMessage:
      "Olá, Gabriel! Vi seu portfólio e quero um orçamento para o site do meu negócio.",
    channels: {
      whatsapp: { label: "WhatsApp", value: "(51) 98639-8745" },
      email: { label: "E-mail", value: "gc7601700@gmail.com" },
      linkedin: { label: "LinkedIn", value: "gabrielcsdias" },
      github: { label: "GitHub", value: "gabrielcsdias" },
    },
    note: "Quem responde é o Gabriel. Seus dados são usados apenas para responder ao contato.",
    privacyLink: "Política de privacidade",
  },
  footer: {
    credit: "Gabriel Costa",
    location: "Porto Alegre · RS · atendimento remoto",
    tagline: "Sites e sistemas para pequenos negócios.",
    privacy: "Política de privacidade",
    rights: "Todos os direitos reservados.",
  },
  privacy: {
    heading: "Política de privacidade",
    intro:
      "Esta página explica como seus dados são tratados quando você entra em contato comigo por este site.",
    updated: "Última atualização: dezembro de 2026.",
    back: "Voltar para o site",
    sections: [
      {
        title: "Responsável pelo site",
        body: "Gabriel Costa, desenvolvedor full stack em Porto Alegre (RS). Contato: gc7601700@gmail.com.",
      },
      {
        title: "Dados que são coletados",
        body: "Nome, e-mail, telefone e a mensagem que você envia voluntariamente por WhatsApp ou e-mail. O site não tem formulário próprio: o contato acontece pelos canais que você escolher.",
      },
      {
        title: "Finalidade",
        body: "Usar esses dados apenas para responder ao seu contato e elaborar uma proposta de projeto.",
      },
      {
        title: "Compartilhamento",
        body: "Não vendo nem compartilho seus dados com terceiros. Uso apenas serviços de hospedagem e e-mail necessários para responder ao contato.",
      },
      {
        title: "Retenção",
        body: "Seus dados ficam guardados enquanto durar a conversa ou o projeto. A qualquer momento você pode pedir a exclusão.",
      },
      {
        title: "Seus direitos",
        body: "Você pode solicitar acesso, correção ou exclusão dos seus dados pelo e-mail gc7601700@gmail.com.",
      },
      {
        title: "Cookies",
        body: "Este site usa apenas o cookie de preferência de idioma (locale). Não há medição de audiência nem rastreamento de terceiros.",
      },
    ],
  },
};

export type Dictionary = typeof pt;
