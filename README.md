# Softier — site

Site de página única da Softier (React + Vite).

## Rodar

```bash
npm install
npm run dev      # desenvolvimento em http://localhost:5173
npm run build    # gera a pasta dist/ para publicar
npm test         # testes
```

## Onde editar o conteúdo

| O quê | Arquivo |
|---|---|
| Número do WhatsApp, e-mail, redes | `src/dados/contato.js` |
| Projetos do portfólio | `src/dados/projetos.js` (imagens em `public/projetos/`) |
| Serviços | `src/dados/servicos.js` |
| Etapas do processo | `src/dados/processo.js` |
| Números e diferenciais | `src/dados/diferenciais.js` |
| Tecnologias da faixa animada | `src/dados/tecnologias.js` |
| Cores, fontes, espaços | `src/estilos/tokens.css` |

## Organização

```
src/
  componentes/<Nome>/<Nome>.jsx + <Nome>.css   um componente por pasta
  dados/        conteúdo editável
  estilos/      tokens.css (variáveis), reset.css, base.css
  hooks/        useLenis (rolagem suave), useMidia (media queries)
  utils/        whatsapp, gsap, rolarPara, webgl
```

CSS: cada componente usa classes com o próprio nome como prefixo (`.hero__titulo`, `.botao--primario`)
e só consome variáveis de `tokens.css`. Seções claras usam a classe `tema-claro`, que troca as variáveis.

## Marca

- Símbolo: duas "folhas" (mesmo path, em `src/dados/marca.js`), grafite `#1A1A1C` + ardósia `#7495BF`.
- Wordmark: `softier.` em Outfit 600. Texto em Inter.
- O "S" 3D do topo é gerado a partir do mesmo path (`src/componentes/CenaS3D`).
