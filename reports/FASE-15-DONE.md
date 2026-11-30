# FASE 15 — Ajuste Fino de UX nos Cards de Arma e Barra de Ações

Data: 2026-11-30

## Objetivo

Corrigir o cabeçalho dos cards de arma no celular, separando nome/ações e botões de mão em duas linhas claras, e evitar que o botão de Concentração seja cortado na barra de economia de ações.

## Bloco A — Reorganização do Card de Arma (`src/ui.js`)

`renderWeapons()` passou a gerar o cabeçalho dentro de um único `.atk-heading` em coluna:

```html
<div class="atk-heading">
  <div class="atk-name-row">
    <div class="atk-name">...</div>
    <span class="weapon-summary">...</span>
    <div class="atk-actions">✏️ 🗑️</div>
  </div>
  <div class="weapon-hands-row">
    <button class="hand-btn">Mão Principal</button>
    <button class="hand-btn off">Mão Inábil</button>
  </div>
</div>
```

- **Linha superior:** nome da arma com `flex: 1`, `white-space: nowrap`, `overflow: hidden` e `text-overflow: ellipsis`, seguido do resumo (`1d8 + 1`) e dos botões de Editar/Excluir alinhados à direita.
- **Linha inferior:** apenas os botões de mão.
- O antigo `.weapon-hand-controls` e o wrapper `.atk-header` não são mais usados nos cards de arma.
- Não há mais `flex-wrap` forçando o nome da arma a dividir espaço com os botões; o nome agora trunca com ellípsis.

O comportamento de expansão de armas não equipadas (`▸`/`▾`, `expandedWeapons` e `toggleWeaponExpand()`) foi preservado: o ícone continua dentro do nome clicável e o resumo continua visível no card compacto.

## Bloco B — Economia de Ações (`src/style.css` e `src/ui.js`)

- `.action-buttons`: `gap` reduzido de `4px` para `2px`.
- `.action-btn`: `padding` reduzido de `4px 2px` para `3px 1px`.
- `.action-btn`: `font-size` ajustado de `9px` para `10px`, mantendo `white-space: nowrap`.
- O botão de Concentração foi encurtado para **`🧠 Conc.`** em `renderActionTracker()`, garantindo que caiba na mesma linha ao lado de `🟢 Ação`, `🟡 Bônus` e `🔵 Reação` sem cortes.

## Bloco C — Estilos (`src/style.css`)

- `.atk-heading`: `display: flex`, `flex-direction: column`, `align-items: flex-start`, `width: 100%` e sem `flex-wrap`.
- Nova classe `.atk-name-row` para a linha superior (nome + resumo + ações).
- Nova classe `.weapon-hands-row` com `display: flex; gap: 6px; margin-top: 4px;` para os botões de mão.
- `.hand-btn`: padding menor (`2px 8px`), `border-radius: 999px` (pílula), `font-size: 8px`, `letter-spacing: 0.2px` e `white-space: nowrap`; os estados equipados (vermelho para principal, verde para inábil) foram mantidos.
- `.atk-name` (e `.beast-name`) receberam `white-space: nowrap`, `overflow: hidden` e `text-overflow: ellipsis`.
- `.weapon-summary` agora tem `flex-shrink: 0` para continuar legível mesmo com nomes longos.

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
✓ built in 1.10s
PWA v2.0.0
precache 6 entries (179.72 KiB)
```

### Smoke checks (via Node)

- `renderWeapons()` gera `.atk-name-row` e `.weapon-hands-row`;
- não há mais `.weapon-hand-controls` no HTML gerado;
- o resumo `.weapon-summary` continua presente nos cards não equipados;
- `renderCombat()` contém `🧠 Conc.` e não contém mais o texto longo `🧠 Concentração`;
- o CSS contém as novas regras de `.atk-heading`, `.weapon-hands-row`, `.hand-btn` com `border-radius: 999px` e `.action-buttons` com `gap: 2px`.

## Arquivos alterados

- `src/ui.js`
- `src/style.css`
- `reports/FASE-15-DONE.md` (novo)

## Observações

- Nenhuma mudança de estado foi necessária; os arrays `expandedBeasts` e `expandedWeapons` da Fase 14 continuam funcionando.
- O push fica a cargo do usuário.
