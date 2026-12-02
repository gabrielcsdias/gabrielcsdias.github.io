# Baseline do portfólio — antes do ajuste

Auditoria feita em 30/11/2026, com o site rodando em `http://localhost:3000` e screenshots em `reports/personas/shots/`.

## Estrutura atual

| Seção | Desktop (px) | Mobile (px) |
| --- | ---: | ---: |
| Hero (`#home`) | 990 | 1.165 |
| Sobre (`#sobre`) | 857 | 1.649 |
| Experiência (`#experiencia`) | 752 | 1.034 |
| Projetos (`#projetos`) | 1.684 | 2.978 |
| Contato (`#contato`) | 582 | 1.036 |
| **Altura total** | **4.998** | **7.996** |

- Sem overflow horizontal em 1440px e 390px.
- Lighthouse: Acessibilidade 96, Boas práticas 100, SEO 100.
- Contraste reprovado em 4 elementos: botões com fundo `#ef4444` (3,76:1) e `#a855f7` (3,95:1) com texto branco, e `text-primary` sobre `#1b1a1a` (4,38:1).

## Conteúdo e oferta

- Posicionamento: "Desenvolvedor Full Stack" e "Estou disponível para oportunidades de trabalho e colaborações" — fala com recrutador, não com dono de negócio.
- Hero começa com terminal `systemctl status gabriel.service`; o benefício para o cliente não aparece em 5 segundos.
- Não existem: serviços/pacotes, para quem, preço ou faixa de investimento, prazo, processo, garantias, manutenção, depoimentos, FAQ, cases com problema → solução → resultado.
- CTA principal: e-mail. Telefone existe, mas não há WhatsApp (canal preferido pelos entrevistados).
- Projetos: 3 itens. TrackPath sem imagem e sem demo; SchedFlow sem GitHub. Dois projetos são de lazer (jogo e tracker), sem ponte explícita para valor de negócio.
- Integrações: 6 logos, mas sem explicar o que foi feito em cada um.
- Título "Enterprise Integrations" em inglês no dicionário PT-BR.
- Título "Contato" não é renderizado: `[&>span]:hidden` em `SectionHeading` esconde também o `<span>` do título.

## Oportunidades técnicas

- `next.config.ts` com `output: "export"` e sem `images.unoptimized` — `next dev` retorna 500. Corrigido no baseline.
- PoaBus (novo repositório) ainda não aparece: app Android nativo em Kotlin/Compose/MapLibre, rastreio de ônibus em tempo real, 26 testes JVM. Bom contraponto ao portfólio só-web.
- Stack de imagens sem otimização (export estático); imagem do PoaBus convertida para WebP.
- i18n PT/EN funcional e tipado; qualquer nova chave precisa existir nos dois dicionários.
