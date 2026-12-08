# Grade Interativa UFC

Planejador de disciplinas da Universidade Federal do Ceará. Disponível para Engenharia de Computação, Engenharia de Produção, Engenharia Mecânica, Engenharia Elétrica e Engenharia de Alimentos em Fortaleza.

Abra `index.html` no navegador ou sirva a pasta com `python -m http.server`. Não requer instalação de dependências. Na tela inicial você encontra seu curso e os demais cursos. Use **Pesquisar curso** para buscar pelo nome, com ou sem acentos. Ao explorar outro, use **Definir como meu curso** se quiser fixá-lo.

Os cartões de cursos e seus cabeçalhos compartilham a mesma arte e paleta: Computação (circuitos em azul), Produção (linha de produção em azul industrial), Mecânica (grafite e aço), Elétrica (azul-marinho e âmbar) e Alimentos (corte técnico de maçã em terracota, creme e sálvia). A paleta acompanha os botões, semestres e fichas da grade de cada curso. As cores de conclusão, bloqueio e alerta não dependem do curso.

Preferência e planejamento são salvos neste navegador, com um plano separado por curso. O planejador lê os dados antigos quando necessário.

Para incluir outro curso, adicione os dados em `js/curriculos.js` ou em um arquivo próprio (como `js/mecanica.js`) e cadastre-o em `js/courses.js` com um identificador e prefixo de armazenamento próprios. As disciplinas seguem `[id, código, nome, semestre, créditos, horas, pré-requisitos, nota opcional]`. Componentes de contagem acumulada usam `"continuous"` no lugar do semestre. Optativas seguem `[nome, horas, código opcional, pré-requisitos opcionais, créditos opcionais]`.

Fonte de Produção: [matriz de Engenharia de Produção 2023.1, UFC](https://producao.ufc.br/pt/graduacao/estrutura-curricular/).

A divisão da carga horária fica em `js/cargas-horarias.js` na ordem `[aulas, laboratório/prática, extensão, EaD]`. As optativas usam identificadores estáveis, ligados ao código institucional quando disponível. Planos antigos são reconciliados pela tabela de migração; entradas sem correspondência confirmada ficam visíveis como históricas, sem contar para a matriz vigente. A interface exibe horas, não créditos. Nas optativas sem uma divisão confirmada, exibe só o total.

Fontes de Computação: [matriz 2024.1](https://engcomp.ufc.br/wp-content/uploads/2024/03/estrutura-curricular-2024.1.pdf) e [estrutura anterior](https://engcomp.ufc.br/wp-content/uploads/2020/11/estrutura-curricular-atualizada-nov2020.pdf) para optativas antigas marcadas como tal.

Fonte de Mecânica: [PPC oficial da UFC, Quadros VII, X e XI](https://mecanica.ufc.br/wp-content/uploads/2023/12/ppc-2024.pdf#page=51). O mínimo de 3.600 h inclui 3.200 h das disciplinas, estágio e PFC, 64 h de atividades complementares, 80 h na Unidade Curricular Especial de Extensão e 256 h de optativas (até 128 h livres). As 280 h de extensão que fazem parte das disciplinas já estão incluídas na carga delas. Para atividades complementares, foi usado o total de 64 h confirmado no Quadro XI e na seção 4.8, em vez das 80 h da coluna de prática no Quadro X.

Fonte de Elétrica: [PPC vigente de Fortaleza](https://ccee.ufc.br/pt/ppc-do-curso/) e [catálogo do SIGAA](https://www.si3.ufc.br/sigaa/public/curso/curriculo.jsf?id=657475&lc=pt_BR). Das 3.788 h, são 2.848 h de disciplinas obrigatórias, estágio e TCC (já com 80 h de extensão), 64 h complementares, 576 h de optativas (até 192 h livres) e 300 h restantes de extensão. O planejador separa a extensão das optativas de sua carga letiva, sem contar as mesmas horas duas vezes. Os correquisitos das obrigatórias aparecem separadamente; confirme no SIGAA os requisitos e a oferta das optativas.

Fonte de Alimentos: [PPC de 2026, Quadros 4.5–4.8](https://www.si3.ufc.br/sigaa/verProducao?idProducao=4026741&key=3cce86a98c6823c5f157a2d54edb8252#page=61) e [catálogo do SIGAA](https://si3.ufc.br/sigaa/public/curso/curriculo.jsf?id=657424&lc=pt_BR). O planejador usa o currículo 2027.1, não o ED206. Das 3.868 h, 3.204 h são disciplinas obrigatórias, estágio e projeto/TCC (já com 176 h de extensão); as demais são 120 h complementares, 224 h de ações de extensão e 320 h de optativas (até 64 h livres). Em caso de divergência com fichas do ementário, os Quadros 4.7 e 4.8 orientam os pré-requisitos e a divisão da carga horária. Para o estágio, as 180 h são registradas como prática, como explicitado na ficha da atividade.

Autor: Renan Lima

### Testes

- Rode `node --test tests/matrix.test.cjs` para conferir cargas horárias e referências de pré-requisitos.
- Para os testes de interface, instale o Playwright de Python (`python -m pip install playwright`), prepare o Chromium (`python -m playwright install chromium`) e rode `bash tests/run-browser.sh`. A suíte abre perfis temporários e não altera os planos reais.
