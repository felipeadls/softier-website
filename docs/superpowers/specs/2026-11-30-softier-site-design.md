# Softier — site institucional (design)

Data: 2026-11-30 · Status: aprovado

## Intenção e porquê
A Softier é uma empresa de software sob demanda (qualquer serviço de tecnologia: web, apps,
automações/IA, sistemas internos, integrações, consultoria). O site é a vitrine de **prospecção**:
o dono envia o link na abordagem e o cliente precisa entender rápido o que a Softier faz, ver
provas (portfólio) e ter um caminho curto para contato. Quem chega "do nada" já está procurando
algo — deve terminar em **WhatsApp** ou **Solicitar orçamento**.

## Objetivos
- Página única, React + Vite, visual minimalista, moderno, cores neutras.
- Marca nova: logo "S" de duas folhas (grafite + argila), wordmark `softier.` em Outfit.
- Animações de scroll, elemento 3D (o "S" extrudado), hover, cursor/mouse follow.
- Portfólio editável num único arquivo de dados.
- Código em componentes: `src/componentes/Nome/Nome.jsx` + `Nome.css`.

## Não-objetivos
Blog, múltiplas páginas, painel admin, CMS, backend.

## Anti-objetivos
- Site colorido / chamativo.
- 3D que trave o celular ou esconda os CTAs.
- Textos genéricos de agência ("soluções inovadoras que alavancam...").

## Abordagens consideradas
- **A (escolhida):** cena 3D real no hero (React Three Fiber) + GSAP/Lenis + microinterações. Mais impacto; custo mitigado com lazy-load e cena simplificada no mobile.
- B: só CSS/2D — leve, mas sem o "uau" pedido.
- C: 3D em todas as seções — pesado e distrai dos CTAs.

## Marca (decidida)
- Símbolo: duas folhas curvas (mesmo path, uma rotacionada 180°). Superior grafite, inferior argila.
  Versão 3D (volume + luz) no hero; versão plana no menu e favicon.
- Wordmark: `softier.` Outfit 600 minúsculo, ponto em argila. Tagline "TECHNOLOGY, SIMPLIFIED."
- Paleta: grafite `#0E0E10`/`#1A1A1C`, off-white `#F2F1EE`, cinzas pedra (`#A8A39A`, `#6E6B66`),
  acento único argila `#C2876A` (CTAs, ponto da marca, detalhes).
- Tipografia: Outfit (títulos), Inter (texto).

## Estrutura da página
Header fixo · Hero (S 3D + headline + 2 CTAs) · Serviços · Processo (4 etapas) · Portfólio ·
Diferenciais/números · Orçamento (form que monta a mensagem e abre o WhatsApp) · Footer.
Botão flutuante de WhatsApp.

## Decisões do builder (chamadas minhas)
- Número de WhatsApp fictício em `src/dados/contato.js` para o dono trocar.
- Projetos de exemplo em `src/dados/projetos.js`.
- Textos em português.
- `prefers-reduced-motion` desliga animações pesadas; cursor customizado só em ponteiro fino.
- CSS com variáveis globais em `src/estilos/` (tokens, reset, base); cada componente com seu CSS
  e classes prefixadas pelo nome do componente (BEM leve).
