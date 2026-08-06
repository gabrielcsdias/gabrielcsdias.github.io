import type { Dictionary } from "./pt";

export const en: Dictionary = {
  meta: {
    title: "Gabriel Costa | Full Stack Developer",
    description:
      "Portfolio of Gabriel Costa, Full Stack developer with experience in React, Next.js, Angular, C# and .NET.",
  },
  nav: {
    home: "Home",
    about: "About",
    projects: "Projects",
    experience: "Experience",
    contact: "Contact",
    cta: "Contact",
  },
  hero: {
    eyebrow: "Hi, my name is",
    title: "Gabriel Costa",
    role: "Full Stack Developer",
    intro:
      "Full Stack developer experienced in React, Next.js and C#, building web applications, integrations and systems used in production.",
    viewProjects: "View Projects",
    getInTouch: "Get in Touch",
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
        '   Status: "Building scalable web applications"',
      ],
      command2: "deploy --production",
      output2: "✓ Deploy successful",
    },
  },
  about: {
    heading: "About Me",
    paragraphs: [
      "Full Stack developer experienced in building web applications, working on both frontend and backend.",
      "Focused on building functional interfaces, API integrations, and maintaining and evolving systems.",
      "Strong adaptability, continuous learning and teamwork — always aiming to deliver efficient, scalable solutions aligned with business needs.",
    ],
    education: {
      heading: "Education",
      schools: [
        {
          name: "Alcides Maya",
          period: "2023 - 2025",
          course: "Technical Degree in Information Technology",
          description:
            "Technical education focused on infrastructure and development fundamentals.",
        },
        {
          name: "UniRitter",
          period: "2025 - Present",
          course: "Analysis and Systems Development",
          description:
            "Bachelor's degree with emphasis on software engineering and systems architecture.",
        },
      ],
    },
    skills: {
      heading: "Tech Arsenal",
    },
  },
  experience: {
    heading: "Experience",
    roles: [
      {
        company: "OB9",
        role: "Full Stack Developer (Contract)",
        period: "2024 - 2026",
        description:
          "Developing web applications with React, Angular and C#, implementing new features, integrations, maintenance and evolution of systems in production.",
        tech: ["React", "Angular", "C#", ".NET"],
      },
      {
        company: "Master Hotéis Porto Alegre",
        role: "Apprentice",
        period: "2021 - 2023",
        description:
          "Supported the reception, finance and human resources areas, assisting with customer service, administrative organization and internal routines.",
        tech: [],
      },
    ],
  },
  projects: {
    heading: "Projects",
    items: [
      {
        title: "Infinite Tic Tac Toe",
        description:
          "Multiplayer game inspired by Tic Tac Toe with a dynamic mechanic where each player keeps only 3 active pieces on the board. React and Next.js frontend with a backend handling match logic and state synchronization.",
        tech: ["React", "Next.js", "TypeScript", "Node.js", "Express"],
        github: "https://github.com/gabrielcsdias/infinite-tic-tac-toe-front",
        demo: "https://infinite-ttt-online.vercel.app/",
      },
      {
        title: "TrackPath",
        description:
          "Web app for tracking media consumption (anime, series, movies and books). Integrates the Jikan API with an internal normalization API and debounced search.",
        tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        github: "https://github.com/gabrielcsdias/TrackPath",
        demo: "",
      },
      {
        title: "SchedFlow",
        description:
          "Online scheduling system for small businesses. Authentication, admin dashboard, customizable email templates and Google Calendar integration.",
        tech: ["Next.js", "Supabase", "PostgreSQL", "Tailwind CSS", "JWT", "Nodemailer"],
        github: "",
        demo: "https://sched-flow.vercel.app/",
      },
    ],
    integrations: {
      heading: "Enterprise Integrations",
      intro:
        "Some clients and products for which I developed features, integrations and improvements during my time at OB9.",
      items: [
        {
          name: "B2B Hotel Platform",
          description:
            "Platform connecting hotels to operational professionals for outsourced services.",
          image: "/images/business/b2bhotel-logo.png",
        },
        {
          name: "Motorah",
          description:
            "App for managing transport companies in the Mercado Livre ecosystem.",
          image: "/images/business/motorah-logo.png",
        },
        {
          name: "Rede Maristas",
          description:
            "Education, health and social action network operating across Brazil.",
          image: "/images/business/maristas-logo.png",
        },
        {
          name: "Nous Group",
          description:
            "Startup creation conglomerate in Agribusiness, Energy and Innovation.",
          image: "/images/business/nous-logo.webp",
        },
        {
          name: "Senac Rio Grande do Sul",
          description:
            "Professional education institution focused on commerce and services.",
          image: "/images/business/senacrs-logo.png",
        },
        {
          name: "Sinos Tecnologia",
          description:
            "ERP for managing auto repair shops and service centers.",
          image: "/images/business/sinos-logo.png",
        },
      ],
    },
  },
  contact: {
    heading: "Contact",
    intro:
      "I'm available for job opportunities and collaborations. Get in touch!",
    cta: "Say Hello",
    email: "gc7601700@gmail.com",
    phone: "(51) 98639-8745",
    links: {
      email: "Email",
      phone: "Phone",
      linkedin: "LinkedIn",
      github: "GitHub",
    },
  },
  footer: {
    credit: "Gabriel Costa",
    tagline: "Built for performance.",
  },
};
