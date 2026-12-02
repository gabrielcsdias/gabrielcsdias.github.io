# Ajustes de conteúdo — D9 Future, sem TrackPath, sem números, IA e logos

Data: 01/12/2026.

## 1. Foto

O usuário anexou uma foto em alta (580×1030) — não era o arquivo de 117×208 em Downloads. Extraí o anexo da sessão, rodei remoção de fundo (`rembg`) e gerei `public/images/gabriel-cutout.webp` com **580×798**, transparente, sem upscale artificial. O Hero já usa esse arquivo. A versão antiga `gabriel-portrait.webp` foi removida.

- Sem fundo, só o Gabriel.
- Pele natural com ambiente vermelho leve; sem duotone que apaga o rosto.
- No desktop o recorte tem 662×824 de caixa e cabe sem ampliar; no mobile 160×220 (120×165 em 320).

## 2. D9 Future no lugar da OB9

Trocar **todas** as ocorrências de OB9 por **D9 Future**:
- parágrafo do Sobre;
- empresa da experiência;
- nota das empresas;
- qualquer texto do README.

Manter o período factual 2024–2026 e o cargo “Desenvolvedor Full Stack (PJ)”.

## 3. Remover números de pressão

O usuário não quer prazos nem números de marketing:
- **remover a barra de stats do hero** (`2024`, `06`, `06`);
- remover `timeframe` dos serviços e a coluna de prazo no componente `Work`;
- trocar “20 minutos” do processo por “Uma conversa para entender o problema, o que você precisa e o orçamento”;
- FAQ: remover “20 minutos” e as faixas “1 a 2 semanas / 3 a 5 / 4 semanas”. Responder que o prazo depende do escopo e entra na proposta;
- `projects.intro` sem “Seis projetos”;
- manter apenas fatos técnicos/curriculares: anos de experiência/formação, “26 testes” do PoaBus, telefone.

Depois de remover a barra de stats, reequilibrar o hero para ele continuar preenchendo a primeira tela sem buraco.

## 4. Remover TrackPath

Remover TrackPath dos dois dicionários e de `projectImages`.

Sobram 5 projetos. Para a grade 3×2 não ficar com um buraco, adicionar um **card de CTA** no sexto slot:
- PT: `Próximo projeto` / `Seu projeto pode ser o próximo.` / `Me conta o que o seu negócio precisa.` / `Falar no WhatsApp`;
- EN: `Next project` / `Your project could be next.` / `Tell me what your business needs.` / `Chat on WhatsApp`;
- fundo vermelho, tipografia Anton, seta; link para o WhatsApp.

## 5. IA e automação nas tecnologias

Pesquisa de mercado 2026 (postings e guias de AI engineering) aponta como skills atuais: integração de LLMs, agentes, tool calling/MCP, RAG, avaliação, orquestração, automação de workflows e guardrails.

Adicionar um grupo **“IA & Automação”** separado do stack web, com termos que o Gabriel realmente usa no dia a dia:
`MCP`, `Agentes de IA`, `Tool calling`, `RAG`, `Orquestração de agentes`, `Automação de workflows`, `Integrações via API`, `LLMs`.

- `devSkills`: React, Next.js, TypeScript, Node.js, C#, .NET, PostgreSQL, Tailwind CSS, Git.
- `aiSkills`: os oito acima.
- No Sobre, dois blocos com labels vermelhas: “Tecnologias” e “IA & Automação”.
- PT/EN com paridade.

## 6. Logos sem fundo branco

Testei os 6 logos com `filter: brightness(0) invert(1)` sobre preto: ficaram brancos, limpos e legíveis. Não foi necessário Apify.

- remover o `logo-tile` branco;
- logos transparentes/brancos diretamente no preto;
- nome da empresa em caixa alta pequena abaixo do logo, em cinza;
- hover: opacidade 100%;
- nota “via D9 Future, 2024–2026”.

## 7. Validação

- `npx tsc --noEmit`, `npm run lint`, `npm run build` exit 0.
- 1440/1280/1024/820/390/320 sem overflow e sem console error.
- 5 projetos + card CTA; nenhum TrackPath; 2 badges de conceito.
- D9 Future em todos os textos.
- Nenhum prazo/“20 minutos”/faixa de semanas nas seções de serviço, processo ou FAQ.
- Foto 580×798 carregada, sem a antiga.
- Logos brancos sem tile.
- Chips de IA visíveis.
- Lighthouse 100; reduced motion.
