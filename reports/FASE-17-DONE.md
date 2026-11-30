# FASE 17 — Polimento Visual: Redundância do Multiattack, Botão de Cura Compacto e Talentos Colapsáveis

Data: 2026-11-30

## Objetivo

Refinar o painel de combate após a Fase 16: eliminar a duplicação do Ataque Múltiplo, transformar o botão de cura em uma pílula ao lado do seletor de forma e recolher a caixa de Talentos em Combate por padrão.

## Bloco A — Estado (`src/state.js`)

- `defaultState` agora inclui `combatFeatsOpen: false`, junto aos demais controles de UI (`expandedSpells`, `expandedBeasts`, `expandedWeapons`).
- `migrate()` normaliza o campo: qualquer valor que não seja booleano vira `false`. Saves antigos continuam funcionando sem perda de dados.

## Bloco B — Remover Redundância do Multiattack (`src/ui.js`)

`renderActiveBeast()` não gera mais a div `.beast-multiattack`. O texto do Ataque Múltiplo agora aparece **uma única vez**, no **Cenário Atual** (`renderScenario()`), que já traz "Forma:", ataque principal, `Ataque Múltiplo:` e `CA:`.

O trecho correspondente também foi removido do CSS (`.beast-multiattack`).

## Bloco C — Botão "Curar na Forma" Compacto (`src/ui.js`, `src/style.css`)

- `renderWildActions()` agora retorna uma pílula (`class="wild-heal-btn pill"`) em vez de um botão de largura total.
- Visible label reduzido para `🌙 Curar`, com `title`/`aria-label` preservando `Curar na Forma (1d8×nível)`. O badge de slots foi mantido em tamanho menor.
- `renderBeastQuickSwitch()` passou a envolver o seletor e o botão de cura em `.beast-controls-row`, um flex alinhado na mesma linha:
  `Mudar Forma: [select] [🌙 Curar 2 slots]`.
- A renderização separada de `renderWildActions()` foi removida de `renderCombat()` para evitar duplicidade; o alias `renderWildHealButton()` continua retornando a pílula.
- CSS: `.wild-heal-btn` trocou `width:100%`/`padding:12px`/`font-size:13px` por `flex:0 0 auto`, `padding:4px 8px`, `font-size:10px`, `border-radius:999px`, `white-space:nowrap` e sem box-shadow. `.beast-quick-switch` ganhou `flex:1 1 auto; min-width:0` para dividir espaço sem estourar a linha.

## Bloco D — Talentos em Combate Colapsáveis (`src/ui.js`, `src/style.css`)

- `renderCombatFeatToggles()` agora usa `state.combatFeatsOpen`.
  - Fechado (padrão): classe `collapsed`, seta `▸`, hint `— toque para expandir` e nenhum botão de talento renderizado.
  - Aberto: seta `▾`, hint `— toque para aplicar` e a lista normal com Envenenador etc.
- O título inteiro é clicável via `onclick="toggleCombatFeats()"`.
- Nova função exportada:

```js
export function toggleCombatFeats(){
  state.combatFeatsOpen=!state.combatFeatsOpen;
  save();renderAll();
}
```

- Naming mantido: `toggleCombatFeat(id)` (singular) continua alternando um talento individual; `toggleCombatFeats()` (plural) abre/fecha a seção.
- CSS: `.combat-feat-title` ganhou `cursor:pointer`; `.combat-feat-expand-icon` padroniza a seta; `.combat-feat-section.collapsed` reduz padding/margin.

## Validação

### Testes

```text
Test Files  2 passed (2)
Tests       24 passed (24)
```

### Build

```text
vite v8.3.8 building client environment for production...
✓ 12 modules transformed.
✓ built in 1.14s
PWA v2.0.0
precache 6 entries (182.52 KiB)
```

### Smoke checks (via Node)

- `defaultState.combatFeatsOpen === false` e `migrate({ combatFeatsOpen: 'x' })` resulta em `false`.
- Com a Forma Selvagem ativa, `renderCombat()` contém `Ataque Múltiplo` exatamente **1 vez** e não contém mais a classe `beast-multiattack`.
- `renderCombat()` contém `.beast-controls-row` com `<select>` e `.wild-heal-btn.pill` na mesma linha, sem botão de cura solto acima do card.
- O botão de cura preserva `title="Curar na Forma (1d8×nível)"`.
- `renderCombatFeatToggles()` fechado contém `▸`, `collapsed` e nenhum `.toggle-btn.feat`; após `toggleCombatFeats()`, contém `▾` e os botões de talento.

## Arquivos alterados

- `src/state.js`
- `src/ui.js`
- `src/style.css`
- `reports/FASE-17-DONE.md` (novo)

## Observações

- `Ataque Múltiplo` permanece legível no resumo do topo; a remoção foi apenas do card da besta.
- O botão de cura continua desabilitado quando não há slots de 1º nível disponíveis.
- O push fica a cargo do usuário.
