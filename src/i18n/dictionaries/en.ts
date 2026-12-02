import type { Dictionary } from "./pt";

export const en: Dictionary = {
  meta: {
    title: "Gabriel Costa | Websites and systems for small businesses",
    description:
      "Developer in Porto Alegre. Websites, online ordering catalogs, scheduling and systems for small businesses. One person, from first sketch to launch.",
  },
  nav: {
    projects: "Projects",
    services: "Services",
    process: "Process",
    about: "About",
    contact: "Contact",
    cta: "Quote",
    available: "Available for freelance",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    language: "Language",
    skip: "Skip to content",
    home: "Home",
  },
  hero: {
    greet: "Hi, I'm",
    firstName: "Gabriel",
    lastName: "Costa",
    role: "Full stack developer",
    intro:
      "Websites, catalogs and systems for small businesses. I work alone, from the first sketch to the site going live, with scope and timeline agreed before we start.",
    cta: "Tell me what you need",
    secondary: "See projects",
    available: "Available for freelance",
    wordmark: "Portfolio",
  },
  projects: {
    heading: "Selected projects",
    intro: "The problem, the solution and what is live.",
    cta: {
      label: "Next project",
      title: "Your project could be next.",
      text: "Tell me what your business needs.",
      button: "Chat on WhatsApp",
    },
    labels: {
      problem: "The problem",
      did: "What I did",
      demo: "View demo",
      code: "View code",
      stack: "Built with",
      study: "View case",
      concept: "Concept",
    },
    note: "Bonfa and Maraska are conceptual portfolio studies, with no official affiliation with the brands and no client commission or publication.",
    items: [
      {
        title: ".Partida",
        tag: "Own product · PWA",
        summary:
          "Organize casual football, volleyball, basketball, tennis and other matches.",
        problem:
          "Setting up a casual match depended on a WhatsApp group, scattered messages and last-minute confirmation.",
        did: "PWA with sign-up, match creation by sport, spots, player approval, real-time chat and notifications. Supabase for auth, Postgres and Realtime.",
        tech: ["Vite", "React", "TypeScript", "Tailwind CSS", "Supabase", "PWA"],
        github: "https://github.com/gabrielcsdias/PontoPartida",
        demo: "https://pontopartida.com/",
        concept: false,
      },
      {
        title: "PoaBus",
        tag: "Mobile · real time",
        summary: "Porto Alegre buses in real time.",
        problem:
          "Transport apps with sign-ups, ads and unclear arrival times.",
        did: "Native Android app with a vector map, GPS every 15 s, arrival times calculated locally, favorites and 26 automated tests.",
        tech: ["Kotlin", "Jetpack Compose", "MapLibre"],
        github: "https://github.com/gabrielcsdias/PoaBus",
        demo: "",
        concept: false,
      },
      {
        title: "Bonfa",
        tag: "Landing page · concept",
        summary: "Landing page for Bonfa hot dogs, a Porto Alegre tradition.",
        problem:
          "A brand from 1993 with no website of its own and its story spread across social media.",
        did: "Landing page with the story, menu, addresses and ordering on WhatsApp.",
        tech: ["HTML", "CSS", "JavaScript", "GSAP"],
        github: "",
        demo: "https://bonfa-landing.vercel.app/",
        concept: true,
      },
      {
        title: "Maraska Lanches",
        tag: "Landing page · concept",
        summary: "Landing page for Maraska, a burger joint specialized in Xis.",
        problem:
          "A long menu and orders scattered across WhatsApp, with no page presenting the brand.",
        did: "Page with menu by category, how to order, delivery and payment.",
        tech: ["HTML", "CSS", "JavaScript"],
        github: "",
        demo: "https://maraska-lanches.vercel.app/",
        concept: true,
      },
      {
        title: "Infinite Tic Tac Toe",
        tag: "Real time",
        summary: "Multiplayer game with synchronized state.",
        problem: "Synchronizing matches in real time without freezing.",
        did: "React and Next frontend, Node backend with Express and shared match logic.",
        tech: ["React", "Next.js", "TypeScript", "Node.js", "Express"],
        github: "https://github.com/gabrielcsdias/infinite-tic-tac-toe-front",
        demo: "https://infinite-ttt-online.vercel.app/",
        concept: false,
      },
    ],
  },
  services: {
    heading: "What I do",
    items: [
      {
        title: "Business website",
        description:
          "For anyone who needs to show up on Google, build trust and turn visits into contact.",
      },
      {
        title: "Catalog and orders",
        description:
          "For bakeries, restaurants and shops taking orders on WhatsApp.",
      },
      {
        title: "Scheduling",
        description:
          "For clinics, offices and studios that book everything by phone.",
      },
      {
        title: "Custom system",
        description:
          "For operations that depend on spreadsheets, ERPs or manual work.",
      },
    ],
  },
  process: {
    heading: "How it works",
    steps: [
      {
        title: "Conversation",
        text: "A conversation to understand the problem, what you need and the budget.",
      },
      {
        title: "Proposal",
        text: "Scope, timeline and investment agreed in writing.",
      },
      {
        title: "Content and design",
        text: "Structure, copy and layout approved by you before it becomes code.",
      },
      {
        title: "Development",
        text: "Continuous deliveries and a test environment to follow along.",
      },
      {
        title: "Delivery and support",
        text: "Site live, training to update it yourself and optional maintenance.",
      },
    ],
  },
  panel: {
    label: "How I think",
    phrase: "I don't just deliver a website. I deliver a problem solved.",
    sign: "Gabriel",
  },
  about: {
    heading: "About",
    paragraphs: [
      "I'm Gabriel Costa, a full stack developer in Porto Alegre. I work with React, Next.js, C# and .NET, building websites, systems and integrations that run in production.",
      "I worked as a contractor at D9 Future between 2024 and 2026, on products for hotels, education, logistics and ERP. Before that I worked in customer service and administrative routines, which taught me that technology only works when it solves a problem for people.",
      "I write the proposal, write the code and answer support. You always know who you are talking to.",
    ],
    labels: {
      profile: "About",
      experience: "Experience",
      ai: "AI & Automation",
      education: "Education",
      stack: "Technologies",
    },
    experience: [
      {
        company: "D9 Future",
        role: "Full Stack Developer (Contractor)",
        period: "2024 - 2026",
        description:
          "Web applications with React, Angular and C#, covering integrations, maintenance and evolution of systems in production.",
      },
      {
        company: "Master Hotéis Porto Alegre",
        role: "Apprentice",
        period: "2021 - 2023",
        description:
          "Support to reception, finance and human resources, assisting customers and organizing internal routines.",
      },
    ],
    education: [
      {
        name: "Alcides Maya",
        period: "2023 - 2025",
        course: "Technical Degree in Information Technology",
      },
      {
        name: "UniRitter",
        period: "2025 - Present",
        course: "Analysis and Systems Development",
      },
    ],
  },
  companies: {
    heading: "Companies I've worked with",
    note: "via D9 Future, 2024–2026",
    items: [
      { name: "B2B Hotel Platform", image: "/images/business/b2bhotel-logo.png" },
      { name: "Motorah", image: "/images/business/motorah-logo.png" },
      { name: "Rede Maristas", image: "/images/business/maristas-logo.png" },
      { name: "Nous Group", image: "/images/business/nous-logo.webp" },
      { name: "Senac Rio Grande do Sul", image: "/images/business/senacrs-logo.png" },
      { name: "Sinos Tecnologia", image: "/images/business/sinos-logo.png" },
    ],
  },
  faq: {
    heading: "Frequently asked questions",
    items: [
      {
        question: "How much does a website cost?",
        answer:
          "It depends on the scope. After an initial conversation I send a proposal with scope, timeline and price settled.",
      },
      {
        question: "How long does it take?",
        answer:
          "It depends on the scope. Each kind of project has its own pace, and the exact timeline goes into the proposal.",
      },
      {
        question: "Do I need a logo, photos and copy?",
        answer:
          "No. If you already have them, I use what exists. If not, we build the content together and you approve it before publishing.",
      },
      {
        question: "Do I own the website?",
        answer: "Yes. Domain, hosting and code stay under your name.",
      },
      {
        question: "Who takes care of maintenance?",
        answer:
          "You can update it yourself after the training, or hire a maintenance plan. Whatever we agree on is put in writing.",
      },
      {
        question: "Do you work outside Porto Alegre?",
        answer: "I work remotely across Brazil, with video calls and WhatsApp.",
      },
      {
        question: "What about LGPD?",
        answer:
          "Your data is only used to reply to your contact. The site can include a privacy policy and consent.",
      },
    ],
  },
  contact: {
    heading: "Let's work together",
    lead: "One message on WhatsApp is enough. Tell me what your business does and what you want to fix.",
    whatsapp: "Open WhatsApp",
    available: "Available for freelance work",
    whatsappMessage:
      "Hi, Gabriel! I saw your portfolio and I'd like a quote for my business website.",
    channels: {
      whatsapp: { label: "WhatsApp", value: "(51) 98639-8745" },
      email: { label: "Email", value: "gc7601700@gmail.com" },
      linkedin: { label: "LinkedIn", value: "gabrielcsdias" },
      github: { label: "GitHub", value: "gabrielcsdias" },
    },
    note: "Gabriel is the one who replies. Your data is only used to reply to your message.",
    privacyLink: "Privacy policy",
  },
  footer: {
    credit: "Gabriel Costa",
    location: "Porto Alegre · RS · remote service",
    tagline: "Websites and systems for small businesses.",
    privacy: "Privacy policy",
    rights: "All rights reserved.",
  },
  privacy: {
    heading: "Privacy policy",
    intro:
      "This page explains how your data is handled when you contact me through this website.",
    updated: "Last updated: December 2026.",
    back: "Back to the website",
    sections: [
      {
        title: "Site owner",
        body: "Gabriel Costa, full stack developer in Porto Alegre (RS). Contact: gc7601700@gmail.com.",
      },
      {
        title: "Data collected",
        body: "Name, email, phone and the message you voluntarily send via WhatsApp or email. The site has no contact form of its own: you reach me through the channels you choose.",
      },
      {
        title: "Purpose",
        body: "Using this data only to reply to your message and prepare a project proposal.",
      },
      {
        title: "Sharing",
        body: "I do not sell or share your data with third parties. I only use the hosting and email services required to reply to your message.",
      },
      {
        title: "Retention",
        body: "Your data is kept for as long as the conversation or the project lasts. You can request deletion at any time.",
      },
      {
        title: "Your rights",
        body: "You can request access, correction or deletion of your data by email at gc7601700@gmail.com.",
      },
      {
        title: "Cookies",
        body: "This site only uses the language preference cookie (locale). There is no audience measurement or third-party tracking.",
      },
    ],
  },
};
