# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

# Primeira Aplicação React

Projeto introdutório desenvolvido com **React** e **Vite**, aplicando conceitos fundamentais de componentização, JSX, passagem de dados via `props`, renderização de listas com `.map()` e uso de Fragments (`<> </>`).

REFLEXÃO

Diferença entre a abordagem imperativa e a declarativa

**Abordagem Imperativa (JavaScript Puro / Manipulação Direta do DOM):**
  Na programação imperativa, o desenvolvedor precisa instruir o navegador passo a passo sobre como alterar a interface. Para atualizar um elemento na tela, é necessário selecioná-lo manualmente (`document.querySelector`), criar novos nós (`document.createElement`), modificar suas propriedades e anexá-los à árvore do documento (`appendChild`). Conforme a aplicação cresce, rastrear e sincronizar manualmente o estado dos dados com o estado visual da tela torna-se complexo e propenso a erros.

**Abordagem Declarativa (React):**
  Na programação declarativa, o desenvolvedor descreve o que a interface deve exibir para um determinado conjunto de dados (estado e `props`), sem se preocupar com os comandos manuais de transição entre telas. No React, escrevemos a estrutura desejada usando JSX e o próprio framework se encarrega de atualizar a interface automaticamente sempre que os dados mudam.

Por que o Virtual DOM otimiza a performance?

Manipular o DOM real do navegador diretamente é uma operação computacionalmente custosa, pois cada alteração individual pode forçar o navegador a recalcular o layout dos elementos (*reflow*) e redesenhar os pixels na tela (*repaint*).

O Virtual DOM resolve esse gargalo atuando como uma representação leve da árvore do DOM real mantida na memória (em formato de objetos JavaScript). O ganho de performance ocorre em três etapas:

1. Nova árvore virtual: Quando os dados de um componente mudam, o React gera uma nova versão do Virtual DOM em memória, o que é extremamente rápido.
2. Algoritmo de *Diffing*: O React compara a nova árvore virtual com a versão anterior para identificar exatamente quais nós sofreram alteração.
3. Reconciliação em lote (*Batching*): Em vez de atualizar a página inteira ou fazer várias alterações isoladas, o React aplica apenas as diferenças mínimas no DOM real de uma só vez, reduzindo drasticamente o custo de renderização do navegador.