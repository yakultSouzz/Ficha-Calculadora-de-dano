# FASE 16 — Otimização da Forma Selvagem no Combate: Card Compacto e Troca Rápida

Data: 2026-11-30

## Objetivo

Reduzir o tamanho do painel de combate quando a Forma Selvagem está ativa e permitir trocar de forma sem rolar a página até a aba de Formas Selvagens.

## Bloco A — Card Compacto no Combate (`src/ui.js`)

`renderActiveBeast()` deixou de chamar `beastStatBlock()`. Agora ela gera um card enxuto (`.beast-card.active.beast-card-combat`) com:

- **Cabeçalho:** nome da besta, badge `Ativa`, pílulas de `HP atual/máx` e `CA`;
- **Ataque Múltiplo** em uma linha, quando existir;
- **Seletor rápido de forma** (Bloco B);
- **Blocos de ataque** com Acerto, Dano e Crítico, mantendo os botões `calcTapHTML`.

A geração dos blocos de ataque foi extraída para `renderBeastAttackBlocks(b, key)` e agora é compartilhada por `beastStatBlock()` (aba de Formas, quando expandida) e pelo card de combate. Assim, os dados de ataque continuam idênticos, sem duplicação de código.

A ficha completa continua disponível na aba **Formas Selvagens** ao expandir uma besta; no combate ela não é mais renderizada (atributos, sentidos, perícias e traços ficam de fora).

A seção **⚙️ Equipamento da Fera** e o botão **🌙 Curar na Forma** permanecem intactos em `renderCombat()`.

## Bloco B — Seletor Rápido de Forma (`src/ui.js`)

`renderBeastQuickSwitch()` insere, logo acima dos ataques no card de combate:

```html
<label class="beast-quick-switch">
  <span>Mudar Forma:</span>
  <select onchange="quickSwitchBeast(this.value)">...</select>
</label>
```

- Todas as chaves de `state.beasts` viram `<option>` com o nome da besta.
- A besta ativa vem com `selected`.

Nova função exportada:

```js
export function quickSwitchBeast(key)
```

Comportamento:

- **Fora da Forma Selvagem:** chama `setActiveBeast(key)` (caminho normal de assumir forma).
- **Dentro da Forma Selvagem:** define `state.activeBeast = key`, zera o `wildHp` para o HP máximo da nova besta (`{ current: hp, max: hp }`), salva e re-renderiza.
- Em ambos os casos, um toast confirma a forma ativa/trocada.

## Bloco C — Aba de Formas Selvagens (`src/ui.js`)

`selectBeast()` não exige mais confirmação para trocar a besta ativa. A restrição anterior (`confirm(...)` quando já em Forma Selvagem com HP > 0) foi removida.

Agora, ao selecionar uma forma pela aba (botão **Assumir Forma**), o `wildHp` também é ajustado para o HP máximo da nova besta quando a Forma Selvagem está ativa, sem diálogo bloqueante.

O acordeão da Fase 14 continua valendo: o cabeçalho abre/fecha os detalhes da besta normalmente, inclusive para a besta ativa.

## Bloco D — Estilos (`src/style.css`)

- `.beast-quick-switch`: painel compacto com fundo de `var(--surface)`, borda suave, faixa verde à esquerda, fonte legível e `<select>` flexível alinhado ao tema (claro/escuro).
- `.beast-card-combat`: visual limpo, sem fundo de papel e sem sombra; apenas a borda esquerda verde como referência.
- `.beast-combat-stats`, `.beast-hp-pill` e `.beast-ac-pill`: pílulas de HP e CA com números tabulares.
- `.beast-multiattack`: linha curta em verde.
- `.beast-card-combat .beast-attacks`: separador fino antes dos blocos de ataque.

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
✓ built in 1.04s
PWA v2.0.0
precache 6 entries (181.89 KiB)
```

### Smoke checks (via Node)

- Com a Forma Selvagem ativa, `renderCombat()` contém `.beast-card-combat`, `Mudar Forma:`, `onchange="quickSwitchBeast(this.value)"`, `HP 34/34`, `CA 11`, `Ataque Múltiplo` e `beast-atk-title`;
- o card de combate não contém mais `.beast-abilities`, `.beast-meta` nem traços como “Olfato Aguçado”;
- **Curar na Forma** continua presente;
- `selectBeast('direWolf')` em Forma Selvagem troca a besta e redefine `wildHp` para `37/37` sem chamar `confirm`;
- `quickSwitchBeast('blackBear')` em Forma Selvagem resulta em `activeBeast === 'blackBear'` e `wildHp === 19/19`;
- fora da Forma Selvagem, `quickSwitchBeast('brownBear')` usa o caminho normal e atualiza `activeBeast`.

## Arquivos alterados

- `src/ui.js`
- `src/style.css`
- `reports/FASE-16-DONE.md` (novo)

## Observações

- Nenhuma mudança de estado foi necessária: `activeBeast` e `wildHp` já existiam.
- O push fica a cargo do usuário.
