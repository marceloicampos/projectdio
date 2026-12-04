# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Contexto

`my-app` é um app React 19 criado com Create React App (`react-scripts` 5), usado para estudos (projeto DIO). Fica dentro do repositório `projectdio`, ao lado de `my-next-app/` (Next.js) e `01_web_html/`, que são projetos independentes. O código e os textos da UI estão em português.

## Comandos

Execute a partir de `my-app/`:

- `npm start`: servidor de desenvolvimento em http://localhost:3000.
- `npm run build`: build de produção em `build/`.
- `npm test`: Jest em modo watch. Para uma execução única: `CI=true npm test`.
- Um único arquivo ou teste: `CI=true npm test -- src/pages/SobreMim` ou `CI=true npm test -- -t "nome do teste"`.
- Não há script de lint. O ESLint roda no `start` e no `build` via `eslintConfig` (`react-app`, `react-app/jest`).

## Arquitetura

- **Roteamento sem biblioteca:** `src/index.js` mapeia `window.location.pathname` para um componente de página (objeto `routes`, com fallback para `App`). Não há React Router. A navegação é feita com `<a href>` comum, que recarrega a página. Para adicionar uma página, crie-a em `src/pages/<Nome>/` e registre-a em `routes`.
- **Estrutura:** páginas em `src/pages/<Nome>/index.js` (com CSS e teste ao lado). Componentes reutilizáveis em `src/components/<Nome>/index.js`. `App.js` é a rota `/`.
- **`App.js`, `AppClass.js` e `Mensagem.js`:** são exemplos didáticos (função vs. classe), não uma arquitetura em camadas.
- **Rotas diretas no dev server:** como as rotas são resolvidas no cliente, acessar `/sobre_mim` direto depende do fallback do dev server do CRA. Em um deploy estático, seria preciso configurar o fallback para `index.html`.

## Convenções

- Indentação de 4 espaços, sem ponto e vírgula e aspas simples. O repositório teve um commit só de "update indentation", então preserve esse estilo.
- Testes ficam ao lado do código (`*.test.js`), com React Testing Library e `@testing-library/jest-dom` (configurado em `src/setupTests.js`).
- Mensagens de commit seguem o estilo do histórico: descrição em português, listando os arquivos alterados.

## Guardrails

`.claude/settings.json` define permissões do projeto: `git commit`, `git push`, `npm install` e `rm` pedem confirmação. Leitura e escrita de `.env`, `rm -rf`, `sudo`, `git push --force`, `git reset --hard` e edição de `package-lock.json` são negados. Não tente contornar essas regras. Se o bloqueio atrapalhar a tarefa, avise o usuário.
