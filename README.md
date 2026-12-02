# Gabriel | Portfólio

Portfólio de Gabriel Costa: sites e sistemas para pequenos negócios.

## 🛠 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **React**: 19
- **Styling**: Tailwind CSS v4 (portfólio pôster: fundo `#080808`, painel `#111`, texto `#F4F1E8`, vermelho `#E11D2E`/`#8E0F1B`, roxo `#7C3AED` só em badge, fios `#2A2A2A`)
- **Animações**: GSAP + ScrollTrigger (entrada do hero, wipe dos títulos, stagger de cards, linha do processo) e Framer Motion (menu, cabeçalho, barra de progresso)
- **Ícones**: Lucide React
- **Fontes**: Anton (display), Instrument Sans (texto) e Caveat (script)

## 🌐 i18n

Suporte a **PT-BR** e **EN**, alternados por um toggle no header. O idioma é salvo em cookie e lido no navegador pelo `LocaleProvider` (`src/i18n/provider.tsx`) — sem dependência de servidor, compatível com o export estático.

## 🚀 Como rodar

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção (export estático em out/)
npm run build

# Servir o build localmente
npx serve out
```

## 🌍 Deploy

Export estático (Next.js `output: "export"`) publicado no **GitHub Pages** via GitHub Actions (`.github/workflows/nextjs.yml`) no push para `main`.

Requisito: o repositório precisa estar público e **Settings → Pages → Source** configurado para "GitHub Actions".

## 📁 Estrutura

```
src/
├── app/
│   ├── globals.css       # tokens do pôster, tipografia, cards, fios
│   ├── layout.tsx        # fontes, metadata, OG image e JSON-LD
│   ├── page.tsx          # ordem das seções + barra de progresso + revelações
│   ├── privacidade/      # política de privacidade (PT/EN)
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── Footer.tsx        # colofão
│   ├── Header.tsx        # cabeçalho pôster + CTA de WhatsApp + menu em tela cheia
│   ├── LanguageToggle.tsx
│   ├── ProgressBar.tsx   # barra de progresso de 2px no topo
│   ├── ScrollReveal.tsx  # wipe dos títulos e stagger de listas
│   ├── sections/
│   │   ├── About.tsx     # 3 colunas: perfil, experiência/formação, tecnologias
│   │   ├── Companies.tsx # faixa de logos brancos no preto (via D9 Future)
│   │   ├── Contact.tsx   # título gigante + bloco vermelho com CTA
│   │   ├── Faq.tsx
│   │   ├── Hero.tsx      # palavra gigante, retrato e stats (GSAP)
│   │   ├── Privacy.tsx
│   │   ├── Work.tsx      # serviços + processo (GSAP) + painel vermelho
│   │   └── Projects.tsx  # grid 3×2 de cards com "Ver estudo"
├── i18n/
│   ├── dictionaries/     # textos PT e EN (paridade total)
│   │   ├── en.ts
│   │   └── pt.ts
│   ├── index.ts
│   └── provider.tsx      # contexto de idioma (client-side)
└── lib/
    ├── data.ts           # siteUrl, socials, WhatsApp e imagens de projetos
    ├── gsap.ts           # gsap + ScrollTrigger registrados
    ├── scroll.ts         # rolagem para âncoras com scroll-margin
    └── utils.ts
```

## 📝 Dados

- Textos (hero, serviços, projetos, processo, FAQ, contato, privacidade): `src/i18n/dictionaries/`
- Skills de web e de IA, redes sociais, link do WhatsApp e imagens de projetos: `src/lib/data.ts`
- Logos e screenshots: `public/images/`
- Imagem de compartilhamento (Open Graph): `public/og.png` (1200×630)
- Prints de conferência: `reports/personas/after4/`

---

Desenvolvido por [Gabriel](https://github.com/gabrielcsdias)
