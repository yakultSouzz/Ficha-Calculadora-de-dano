# FASE 14 — Refatoração de UX: Combate Compacto e Bestas Colapsáveis

Data: 2026-11-30

## Objetivo

Reduzir a altura vertical do painel de combate e da lista de Formas Selvagens aplicando acordeão a bestas e armas não equipadas, compactando a economia de ações e limpando redundâncias visuais nos cards de arma.

## Bloco A — Estado (`src/state.js`)

### Novos campos

`defaultState` passa a incluir:

```js
expandedBeasts: [],
expandedWeapons: [],
```

ao lado do já existente `expandedSpells: []`.

### Migração

`migrate()` agora normaliza os três arrays de expansão:

```js
if (!Array.isArray(s.expandedSpells)) s.expandedSpells = [];
if (!Array.isArray(s.expandedBeasts)) s.expandedBeasts = [];
if (!Array.isArray(s.expandedWeapons)) s.expandedWeapons = [];
```

IDs válidos já salvos são preservados; valores inválidos viram `[]`.

## Bloco B — Bestas Colapsáveis (`src/ui.js`)

`renderForms()` agora renderiza cada `.beast-card` como um acordeão:

- **Cabeçalho sempre visível:** ícone `▸`/`▾`, nome, badge “Ativa” quando aplicável e `CA / HP`.
- **Colapsado:** apenas o cabeçalho, com os botões **“Assumir Forma”** e **“✏️ Editar”** (além do ícone de excluir). Atributos, sentidos, traços, multiattack e ataques ficam ocultos.
- **Expandido:** o mesmo cabeçalho mais `beastStatBlock(b)` completo.
- O cabeçalho inteiro é clicável para alternar o estado.

Novo handler:

```js
export function toggleBeastExpand(key)
```

Ele adiciona/remove a chave de `state.expandedBeasts`, salva e re-renderiza, seguindo o mesmo padrão de `toggleSpellExpand()`.

O texto de ajuda do painel foi atualizado para explicar o novo comportamento.

## Bloco C — Cards de Arma e Combate Compacto (`src/ui.js`)

### Cards de arma

`renderWeapons()` passa a ter três estados:

- `equipState === 'main'` ou `'off'`: card completo (Acerto, Dano e Crítico).
- `equipState === 'none'`: card compacto (`.atk-card.unequipped.compact`) com nome, resumo simples (`1d8 + 1`) e os botões de mão.
- Arma não equipada expandida: card completo com o ícone `▾`, usando o novo array `expandedWeapons`.

Clicar no nome de uma arma não equipada chama `toggleWeaponExpand(id)`. O handler atualiza `state.expandedWeapons`, salva e re-renderiza. Ao equipar uma arma (`equipWeapon()`), seu ID é removido desse array para que ela volte a ficar compacta quando desequipada.

### Limpeza visual

- Removidos os selos/badges duplicados “Principal” e “Inábil” dos cards de arma; a informação agora está apenas nos botões de mão, que permanecem com destaque visual quando equipados.
- `.atk-heading` usa `display:flex; flex-wrap:wrap`, com nome truncado por `text-overflow:ellipsis` e controles de mão em linha, evitando quebras feias no celular.
- Removidos os `event.stopPropagation()` redundantes dos botões dentro do cabeçalho da arma (os botões não estão mais aninhados no elemento clicável do nome).

### Economia de Ações

- Removida a “caixa branca”: `.action-tracker` não tem mais fundo, borda, padding ou título.
- Os botões `🟢 Ação`, `🟡 Bônus`, `🔵 Reação` e `🧠 Concentração` agora ficam em uma única linha flex, com fonte e padding menores.
- O botão de Concentração foi movido da linha do Round para dentro da barra de ações e ganha destaque verde quando ativo.

### Cenário Atual

`renderScenario()` foi reescrito como uma única linha discreta (`.scenario.scenario-compact`), por exemplo:

```text
Empunhando: Machadinha +2 (Fogo) | +7 · 1d6 + 3 + 1d6 fogo | CA: 18 | Resistência: Fúria 🐾
```

Na Forma Selvagem, a linha mostra a forma, o ataque principal, o ataque múltiplo (quando existe) e a CA. A caixa de conjuração de magias continua usando o `.scenario` original com várias linhas.

## Bloco D — Estilos (`src/style.css`)

- `.combat-turn-bar`, `.combat-turn-top`, `.combat-turn-actions` e `.btn-action.btn-turn`: paddings, fontes e margens reduzidos.
- `.action-tracker` sem fundo/borda; `.action-buttons` em `flex` nowrap com `.action-btn` menor; novo estado `.action-btn.concentration.active`.
- `.scenario-compact`, `.scenario-line` e `.sep` para o resumo de uma linha.
- `.atk-card.unequipped` com visual apagado e borda suave; `.atk-card.unequipped.compact` mais baixo; `.atk-card.unequipped.open` com destaque quando expandido.
- `.weapon-expand-icon` e `.weapon-summary` para o resumo clicável.
- `.beast-card` com padding/margem menores, `.beast-card.open` com destaque semelhante ao `.spell-card.open`, além de `.beast-expand-icon`, `.beast-head-stats`, `.beast-card-actions` e `.beast-assume-btn`.

## Testes (`tests/state.test.js`)

Adicionados dois testes:

- estado inicial com `expandedSpells`, `expandedBeasts` e `expandedWeapons` vazios;
- migração preserva IDs válidos e converte um array inválido de `expandedWeapons` em `[]`.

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
✓ built in 1.09s
PWA v2.0.0
precache 6 entries (179.61 KiB)
```

### Smoke checks (via Node)

- `renderBeastsPanel()` começa colapsado (`▸`), mostra `CA`, `HP`, “Assumir Forma” e esconde `beast-abilities`;
- `toggleBeastExpand('brownBear')` passa a exibir `▾`, atributos e “Ataque Múltiplo”;
- `renderWeapons()` gera cards `unequipped compact` com resumo e sem badges “Principal”/“Inábil”;
- `toggleWeaponExpand('w_tri')` abre o card completo da arma;
- `renderCombat()` inclui os quatro botões em uma linha e o `.scenario-compact`, sem o antigo título da caixa de ações.

## Arquivos alterados

- `src/state.js`
- `src/ui.js`
- `src/style.css`
- `tests/state.test.js`
- `reports/FASE-14-DONE.md` (novo)

## Observações

- O push fica a cargo do usuário.
- A expansão de bestas e armas é persistida por personagem junto com o restante do save.
