# 🎲 Ficha Kaelen v3 — Calculadora de Dano & Ficha Interativa

E aí, aventureiro! Cansado de borrar a ficha de papel com borracha, ou de ficar calculando dano de duas armas na calculadora do celular no meio do combate? 

Este projeto nasceu exatamente pra resolver isso. É uma ficha de D&D 5e interativa, rápida e (na nossa humilde opinião) muito bonita. Focada no mobile, ela funciona offline, instala no celular como um app nativo e tem todas as regras do 5e automatizadas para você só se preocupar em rolar os dados.

## ✨ O que tem aqui dentro? (Features)

*   **📱 PWA de Verdade:** Instala no celular (Android/iOS) com ícone próprio, abre em tela cheia e funciona 100% offline.
*   **🎲 Numpad Customizado:** Chega de teclado nativo feio. O app tem um teclado próprio com tema pergaminho que abre na hora e calcula tudo.
*   **⚔️ Combate Tático Avançado:**
    *   Rastreamento de Ações (Ação, Bônus, Reação).
    *   Regras de Combate com Duas Armas (Mão inábil sem somar FOR).
    *   Teste de Concentração automático ao tomar dano.
    *   Resistência a Dano (Fúria normal e Totem do Urso).
    *   Vantagem e Desvantagem integradas no teclado.
    *   Contador de Turnos (Rounds) com reset de talentos.
*   **🐻 Forma Selvagem Customizável (O Diferencial):**
    *   Editor completo de Bestas (atributos, traços, ataques e Multiattack).
    *   Seletor rápido de forma durante o combate.
    *   Opção de permitir que a fera use equipamento (armas e itens).
    *   Cards colapsáveis e layout otimizado para o celular.
*   **📖 Codex de Magias:** Cartas colapsáveis, barra de pesquisa e botões de rolagem sempre à mão.
*   **👥 Multi-personagem:** Cansou do Bárbaro? Cria um Mago na mesma hora. Cada herói tem seu próprio HP, magias, itens e histórico isolado.
*   **🌙 Modo Escuro / Grimório Noturno:** Perfeito para aquelas sessões que varam a madrugada.
*   **💾 Backup em JSON:** Exporte a ficha do seu personagem e nunca perca o progresso se trocar de celular.

## 🛠️ Por baixo do capô (Tech Stack)

Nada de frameworks gigantes e pesados. O negócio aqui é leve e rápido:
*   **Vanilla JS** (JavaScript puro, sem React ou Vue).
*   **Vite** para o build (super rápido).
*   **Vitest** para testes automatizados (24 testes garantindo a matemática do D&D!).
*   **CSS Puro** com variáveis (Temas Claro e Escuro).

## 🚀 Como rodar na sua máquina

Quer mexer no código? É facinho.

    git clone https://github.com/SEU_USUARIO/SEU_REPO.git
    cd SEU_REPO
    npm install
    npm run dev

O app vai abrir no seu navegador (geralmente em http://localhost:5173).

## 📲 Como instalar no celular

1. Acesse o link do projeto no Vercel.
2. **No Android (Chrome):** Clique nos três pontinhos > "Instalar aplicativo" (ou "Adicionar à tela inicial").
3. **No iPhone (Safari):** Clique no botão de Compartilhar > "Adicionar à Tela de Início".

## 🧪 Rodando os Testes

    npm test

## 🤝 Contribuições
Ideias, bugs ou magias novas? Sinta-se livre para abrir uma *Issue* ou mandar um *Pull Request*. 

---
*Feito com muito café, dados de 20 lados e código limpo.* 🐉⚔️🛡️
