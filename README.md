# Gabriel | Portfólio

Meu portfólio pessoal como desenvolvedor Full Stack.

## 🛠 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **React**: 19
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React + @icons-pack/react-simple-icons
- **Fontes**: Geist + JetBrains Mono

## 🌐 i18n

Suporte a **PT-BR** e **EN**, alternados por um toggle no header (idioma salvo em cookie).

## 🚀 Como rodar

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Rodar em produção
npm start
```

## 🌍 Deploy

Deploy automático na Vercel: **[gabrielcosta.dev](https://gabrielcosta.dev)**

## 📁 Estrutura

```
src/
├── app/
│   ├── actions.ts        # server actions (idioma)
│   ├── globals.css       # design tokens e utilitários
│   ├── layout.tsx
│   ├── page.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── Background.tsx
│   ├── BrandIcon.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── LanguageToggle.tsx
│   ├── ProjectImage.tsx
│   ├── SectionHeading.tsx
│   ├── Terminal.tsx
│   ├── sections/         # seções da página
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── Experience.tsx
│   │   ├── Hero.tsx
│   │   └── Projects.tsx
│   └── ui/
│       └── button.tsx
├── i18n/
│   ├── dictionaries/     # textos PT e EN
│   │   ├── en.ts
│   │   └── pt.ts
│   └── index.ts
└── lib/
    ├── data.ts           # skills, socials, imagens de projetos
    ├── motion.ts         # presets de animação
    └── utils.ts
```

## 📝 Dados

- Textos (hero, seções, projetos, experiência): `src/i18n/dictionaries/`
- Skills, redes sociais e imagens de projetos: `src/lib/data.ts`
- Logos e screenshots: `public/images/`

---

Desenvolvido por [Gabriel](https://github.com/gabrielcsdias)
