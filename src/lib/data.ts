export const projectImages: Record<string, string> = {
  "Infinite Tic Tac Toe": "/images/projects/infinite-ttt.png",
  ".Partida": "/images/projects/pontopartida.webp",
  PoaBus: "/images/projects/poabus.webp",
  Bonfa: "/images/projects/bonfa.webp",
  "Maraska Lanches": "/images/projects/maraska.webp",
};

export const devSkills = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "C#",
  ".NET",
  "PostgreSQL",
  "Tailwind CSS",
  "Git",
] as const;

export const aiSkills = [
  "MCP",
  "Agentes de IA",
  "Tool calling",
  "RAG",
  "Orquestração de agentes",
  "Automação de workflows",
  "Integrações via API",
  "LLMs",
] as const;

/** Número de WhatsApp em formato internacional, sem "+" e sem espaços. */
export const whatsappNumber = "5551986398745";

/** Monta o link do WhatsApp com a mensagem pronta no idioma atual. */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const socials = {
  github: "https://github.com/gabrielcsdias",
  linkedin: "https://www.linkedin.com/in/gabrielcsdias/",
  email: "mailto:gc7601700@gmail.com",
  phone: "tel:+5551986398745",
  whatsapp: `https://wa.me/${whatsappNumber}`,
} as const;

/** Produção confirmada: GitHub Pages. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://gabrielcsdias.github.io";
