# Grade Interativa UFC

Planejador de disciplinas da Universidade Federal do Ceará. Disponível para Engenharia de Computação e Engenharia de Produção em Fortaleza.

Abra `index.html` no navegador ou sirva a pasta com `python -m http.server`. Não requer instalação de dependências. Na tela inicial você encontra seu curso e os demais cursos. Ao explorar outro, use **Definir como meu curso** se quiser fixá-lo.

Preferência e planejamento são salvos neste navegador, com um plano separado por curso. O planejador lê os dados antigos quando necessário. Use **Baixar backup** e **Restaurar backup** para transferir as disciplinas, horas e organização do curso atual sem enviar dados para um servidor.

Para incluir outro curso, adicione os dados em `js/curriculos.js` e cadastre-o em `js/courses.js` com um identificador e prefixo de armazenamento próprios. As disciplinas seguem `[id, código, nome, semestre, créditos, horas, pré-requisitos, nota opcional]`. Componentes de contagem acumulada usam `"continuous"` no lugar do semestre. Optativas seguem `[nome, horas, código opcional, pré-requisitos opcionais, créditos opcionais]`.

Fonte de Produção: [matriz de Engenharia de Produção 2023.1, UFC](https://producao.ufc.br/pt/graduacao/estrutura-curricular/).

A divisão da carga horária fica em `js/cargas-horarias.js` na ordem `[aulas, laboratório/prática, extensão, EaD]`. As optativas usam identificadores ligados ao código institucional. Planos antigos são reconciliados pela tabela de migração; entradas sem correspondência confirmada ficam visíveis como históricas, sem contar para a matriz vigente. A interface exibe horas, não créditos. Nas optativas sem uma divisão confirmada, exibe só o total.

Fontes de Computação: [matriz 2024.1](https://engcomp.ufc.br/wp-content/uploads/2024/03/estrutura-curricular-2024.1.pdf) e [estrutura anterior](https://engcomp.ufc.br/wp-content/uploads/2020/11/estrutura-curricular-atualizada-nov2020.pdf) para optativas antigas marcadas como tal.

Autor: Renan Lima

### Testes

- Rode `node --test tests/matrix.test.cjs` para conferir cargas horárias e referências de pré-requisitos.
- Para os testes de interface, instale o Playwright de Python (`python -m pip install playwright`), prepare o Chromium (`python -m playwright install chromium`) e rode `bash tests/run-browser.sh`. A suíte abre perfis temporários e não altera os planos reais.
