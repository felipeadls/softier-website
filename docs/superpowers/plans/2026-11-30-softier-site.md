# Softier — site de página única: plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Site institucional de página única da Softier, com marca nova, S 3D no hero e CTAs para WhatsApp/orçamento.

**Architecture:** React + Vite (JS). Cada componente em `src/componentes/Nome/{Nome.jsx,Nome.css}`. Tokens globais em `src/estilos/`. Conteúdo editável em `src/dados/`. Animações via GSAP ScrollTrigger + Lenis; 3D via @react-three/fiber + drei, carregado com `React.lazy`.

**Tech Stack:** react 18, vite, three, @react-three/fiber, @react-three/drei, gsap, lenis, vitest.

**Spec:** `docs/superpowers/specs/2026-11-30-softier-site-design.md`

## Global Constraints
- Paleta: `#0E0E10`, `#1A1A1C`, `#F2F1EE`, `#A8A39A`, `#6E6B66`; único acento `#C2876A`.
- Fontes: Outfit (títulos/marca), Inter (texto).
- Path da folha do S: `M84 13C66 3 36 4 22 18C10 30 14 46 30 52C38 55 46 57 52 61C47 52 40 47 34 42C28 37 30 28 40 22C52 15 70 13 84 13Z` (viewBox 0 0 100 100; segunda folha = rotate(180 50 50)).
- Todo CTA leva a WhatsApp (`contato.whatsapp`) ou à seção `#orcamento`.
- Textos em pt-BR, sem jargão de agência.

## Review Focus
- `prefers-reduced-motion: reduce` → sem Lenis, sem animações de scroll, S 3D parado.
- Toque/celular (pointer: coarse) → sem cursor customizado nem efeito magnético; cena 3D com dpr ≤ 1.5.
- WebGL indisponível → fallback SVG do S 3D no hero, página continua funcionando.
- Formulário com campos vazios → mensagem de erro inline, não abre WhatsApp.
- Texto do formulário com acentos/&/quebras → mensagem codificada corretamente na URL (teste em `whatsapp.test.js`).

---

### Task 1: Projeto, tokens e utilitário de WhatsApp
**Files:** `package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`, `src/estilos/{tokens,reset,base}.css`, `src/dados/{contato,servicos,processo,projetos,diferenciais}.js`, `src/utils/whatsapp.js`, `src/utils/whatsapp.test.js`, `public/favicon.svg`
**Produces:** `linkWhatsApp(numero: string, mensagem: string) => string`; `montarMensagemOrcamento({nome, empresa, servico, mensagem}) => string`.
- [ ] Teste: `linkWhatsApp('5511999999999','Olá & tudo?')` === `'https://wa.me/5511999999999?text=Ol%C3%A1%20%26%20tudo%3F'`; mensagem de orçamento contém nome, serviço e texto.
- [ ] `npx vitest run` → FAIL; implementar; → PASS.

### Task 2: Componentes de marca e interação
**Files:** `src/componentes/{Logo,Cursor,BotaoMagnetico,Revelar}/…`, `src/hooks/{useLenis,usePrefereMovimentoReduzido}.js`
**Produces:** `<Logo variante="clara|escura" tamanho />`, `<Cursor />`, `<BotaoMagnetico href|onClick variante="primario|secundario" />`, `<Revelar atraso>` (fade/slide no scroll via GSAP).

### Task 3: Seções
**Files:** `src/componentes/{Cabecalho,Hero,Servicos,Processo,Portfolio,CartaoProjeto,Diferenciais,Orcamento,Rodape,WhatsAppFlutuante}/…`
- Portfolio lê `projetos.js` (`{titulo, categoria, descricao, tecnologias[], imagem?, link?}`); CartaoProjeto com tilt 3D no mouse.
- Orcamento valida campos obrigatórios (nome, serviço, mensagem) e abre `linkWhatsApp`.

### Task 4: Cena 3D do S
**Files:** `src/componentes/CenaS3D/{CenaS3D.jsx,CenaS3D.css,geometriaS.js}`
- `criarFormaFolha() => THREE.Shape` a partir do path; `ExtrudeGeometry` com bevel; duas malhas (grafite / argila), rotação lenta + inclinação ao mouse; fallback SVG.

### Task 5: Verificação
- [ ] `npm run build` sem erros; `npx vitest run` PASS.
- [ ] Abrir no navegador (desktop e 375px), conferir console sem erros, CTAs, formulário, 3D.
