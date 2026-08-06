export const pt = {
  meta: {
    title: "Gabriel Costa | Desenvolvedor Full Stack",
    description:
      "Portfólio de Gabriel Costa, desenvolvedor Full Stack com experiência em React, Next.js, Angular, C# e .NET.",
  },
  nav: {
    home: "Home",
    about: "Sobre",
    projects: "Projetos",
    experience: "Experiência",
    contact: "Contato",
    cta: "Contato",
  },
  hero: {
    eyebrow: "Olá, meu nome é",
    title: "Gabriel Costa",
    role: "Desenvolvedor Full Stack",
    intro:
      "Desenvolvedor Full Stack com experiência em React, Next.js e C#, desenvolvendo aplicações web, integrações e sistemas utilizados em produção.",
    viewProjects: "Ver Projetos",
    getInTouch: "Entrar em Contato",
    terminal: {
      title: "gabriel@dev: ~",
      command: "systemctl status gabriel.service",
      lines: [
        "● gabriel.service - Gabriel Costa Developer Profile",
        "   Loaded: loaded (/etc/dev/gabriel.service)",
        "   Active: active (running)",
        "   Main PID: 1337 (dev)",
        "   Tasks: React, Next.js, Node.js, C#",
        "   Memory: 1024M",
        '   Status: "Desenvolvendo aplicações web escaláveis"',
      ],
      command2: "deploy --production",
      output2: "✓ Deploy successful",
    },
  },
  about: {
    heading: "Sobre Mim",
    paragraphs: [
      "Desenvolvedor Full Stack com experiência no desenvolvimento de aplicações web, atuando tanto no frontend quanto no backend.",
      "Foco em construção de interfaces funcionais, integração com APIs, manutenção e evolução de sistemas.",
      "Boa capacidade de adaptação, aprendizado contínuo e trabalho em equipe — buscando sempre entregar soluções eficientes, escaláveis e alinhadas às necessidades do negócio.",
    ],
    education: {
      heading: "Formação",
      schools: [
        {
          name: "Alcides Maya",
          period: "2023 - 2025",
          course: "Ensino Técnico em Tecnologia da Informação",
          description:
            "Formação técnica focada em infraestrutura e fundamentos de desenvolvimento.",
        },
        {
          name: "UniRitter",
          period: "2025 - Atual",
          course: "Análise e Desenvolvimento de Sistemas",
          description:
            "Graduação com ênfase em engenharia de software e arquitetura de sistemas.",
        },
      ],
    },
    skills: {
      heading: "Arsenal Técnico",
    },
  },
  experience: {
    heading: "Experiência",
    roles: [
      {
        company: "OB9",
        role: "Desenvolvedor Full Stack (PJ)",
        period: "2024 - 2026",
        description:
          "Desenvolvimento de aplicações web utilizando React, Angular e C#, atuando na implementação de novas funcionalidades, integrações, manutenção e evolução de sistemas em produção.",
        tech: ["React", "Angular", "C#", ".NET"],
      },
      {
        company: "Master Hotéis Porto Alegre",
        role: "Jovem Aprendiz",
        period: "2021 - 2023",
        description:
          "Apoio às áreas de recepção, financeiro e recursos humanos, auxiliando no atendimento, organização administrativa e suporte às rotinas internas da empresa.",
        tech: [],
      },
    ],
  },
  projects: {
    heading: "Projetos",
    items: [
      {
        title: "Infinite Tic Tac Toe",
        description:
          "Jogo multiplayer inspirado no Tic Tac Toe, com mecânica dinâmica onde cada jogador mantém apenas 3 peças ativas no tabuleiro. Frontend em React e Next.js com backend responsável pela lógica da partida e sincronização do estado entre jogadores.",
        tech: ["React", "Next.js", "TypeScript", "Node.js", "Express"],
        github: "https://github.com/gabrielcsdias/infinite-tic-tac-toe-front",
        demo: "https://infinite-ttt-online.vercel.app/",
      },
      {
        title: "TrackPath",
        description:
          "Aplicação web para gerenciamento de consumo de mídia (animes, séries, filmes e livros). Integra dados da Jikan API com uma API interna de normalização e busca otimizada com debounce.",
        tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        github: "https://github.com/gabrielcsdias/TrackPath",
        demo: "",
      },
      {
        title: "SchedFlow",
        description:
          "Sistema de agendamentos online para pequenas empresas. Autenticação, painel administrativo, templates de email customizáveis e integração com Google Calendar.",
        tech: ["Next.js", "Supabase", "PostgreSQL", "Tailwind CSS", "JWT", "Nodemailer"],
        github: "",
        demo: "https://sched-flow.vercel.app/",
      },
    ],
    integrations: {
      heading: "Enterprise Integrations",
      intro:
        "Alguns clientes e produtos para os quais desenvolvi funcionalidades, integrações e melhorias durante minha atuação na OB9.",
      items: [
        {
          name: "B2B Plataforma de Hotéis",
          description:
            "Plataforma que conecta hotéis a profissionais operacionais para serviços terceirizados.",
          image: "/images/business/b2bhotel-logo.png",
        },
        {
          name: "Motorah",
          description:
            "App para administração de transportadoras do Mercado Livre.",
          image: "/images/business/motorah-logo.png",
        },
        {
          name: "Rede Maristas",
          description:
            "Rede de educação, saúde e ação social com atuação em todo o Brasil.",
          image: "/images/business/maristas-logo.png",
        },
        {
          name: "Nous Group",
          description:
            "Conglomerado de criação de startups em Agronegócio, Energia e Inovação.",
          image: "/images/business/nous-logo.webp",
        },
        {
          name: "Senac Rio Grande do Sul",
          description:
            "Instituição de educação profissional voltada ao comércio e serviços.",
          image: "/images/business/senacrs-logo.png",
        },
        {
          name: "Sinos Tecnologia",
          description:
            "ERP para gestão de oficinas mecânicas e auto centers.",
          image: "/images/business/sinos-logo.png",
        },
      ],
    },
  },
  contact: {
    heading: "Contato",
    intro:
      "Estou disponível para oportunidades de trabalho e colaborações. Entre em contato!",
    cta: "Fale Comigo",
    email: "gc7601700@gmail.com",
    phone: "(51) 98639-8745",
    links: {
      email: "Email",
      phone: "Telefone",
      linkedin: "LinkedIn",
      github: "GitHub",
    },
  },
  footer: {
    credit: "Gabriel Costa",
    tagline: "Built for performance.",
  },
};

export type Dictionary = typeof pt;
