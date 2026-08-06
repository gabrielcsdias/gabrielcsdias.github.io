export const projectImages: Record<string, string> = {
  "Infinite Tic Tac Toe": "/images/projects/infinite-ttt.png",
  SchedFlow: "/images/projects/schedflow.png",
};

export const skills = [
  { name: "React", icon: "react" },
  { name: "Next.js", icon: "nextjs" },
  { name: "TypeScript", icon: "typescript" },
  { name: "Node.js", icon: "node" },
  { name: "C#", icon: "csharp" },
  { name: ".NET", icon: "dotnet" },
  { name: "SQL", icon: "sql" },
  { name: "Tailwind CSS", icon: "tailwind" },
  { name: "Git", icon: "git" },
] as const;

export const socials = {
  github: "https://github.com/gabrielcsdias",
  linkedin: "https://www.linkedin.com/in/gabrielcsdias/",
  email: "mailto:gc7601700@gmail.com",
  phone: "tel:+5551986398745",
} as const;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://gabrielcosta.dev";
