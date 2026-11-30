# FASE 17 — HOTFIX: Correção de Caminhos Relativos do Vite

## Problema
Após o deploy da Fase 17, a interface perdeu o CSS e os modais ficaram expostos, indicando que o navegador não carregou o arquivo de estilo.

## Diagnóstico
O `vite.config.js` usava `base: '/'`, que gera caminhos absolutos (`/assets/...`). Em certos contextos de deploy na Vercel (como previews ou subpastas), esses caminhos quebram.

## Solução
- Alterado `vite.config.js` para `base: './'`.
- Agora o build gera caminhos relativos (`./assets/...` e `./sw.js`), garantindo compatibilidade total com o Vercel e com o PWA.
- Validação via `npm run preview` confirmou CSS 200 e modais/numpad ocultos por padrão (`display: none`).
