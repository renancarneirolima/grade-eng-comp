# Grade Interativa UFC

Planejador de disciplinas da Universidade Federal do Ceará. Disponível para Engenharia de Computação, Engenharia de Produção, Engenharia Mecânica, Engenharia Elétrica, Engenharia de Alimentos, Engenharia Ambiental e Sanitária, Engenharia Civil e Engenharia de Energias Renováveis em Fortaleza.

Abra `index.html` no navegador ou sirva a pasta com `python -m http.server`. Não requer instalação de dependências. Na tela inicial você encontra seu curso e os demais cursos. Use **Pesquisar curso** para buscar pelo nome, com ou sem acentos. Ao explorar outro, use **Definir como meu curso** se quiser fixá-lo.

Os cartões de cursos e seus cabeçalhos compartilham a mesma arte e paleta: Computação (circuitos em azul), Produção (linha de produção em azul industrial), Mecânica (grafite e aço), Elétrica (azul-marinho e âmbar) Alimentos (maçã em terracota), Ambiental e Sanitária (tratamento de água em verde-petróleo) Civil (ponte estaiada em tons de cobre) e Energias Renováveis (eólicas e painel solar ao entardecer). A paleta acompanha os botões, semestres e fichas da grade de cada curso. As cores de conclusão, bloqueio e alerta não dependem do curso.

Preferência e planejamento são salvos neste navegador, com um plano separado por curso. O planejador lê os dados antigos quando necessário.

Para incluir outro curso, adicione os dados em `js/curriculos.js` ou em um arquivo próprio (como `js/mecanica.js`) e cadastre-o em `js/courses.js` com um identificador e prefixo de armazenamento próprios. As disciplinas seguem `[id, código, nome, semestre, créditos, horas, pré-requisitos, nota opcional]`. Componentes de contagem acumulada usam `"continuous"` no lugar do semestre. Optativas seguem `[nome, horas, código opcional, pré-requisitos opcionais, créditos opcionais]`.

Fonte de Produção: [matriz de Engenharia de Produção 2023.1, UFC](https://producao.ufc.br/pt/graduacao/estrutura-curricular/).

A divisão da carga horária fica em `js/cargas-horarias.js` na ordem `[aulas, laboratório/prática, extensão, EaD]`. As optativas usam identificadores estáveis, ligados ao código institucional quando disponível. Planos antigos são reconciliados pela tabela de migração; entradas sem correspondência confirmada ficam visíveis como históricas, sem contar para a matriz vigente. A interface exibe horas, não créditos. Nas optativas sem uma divisão confirmada, exibe só o total.

Fontes de Computação: [matriz 2024.1](https://engcomp.ufc.br/wp-content/uploads/2024/03/estrutura-curricular-2024.1.pdf) e [estrutura anterior](https://engcomp.ufc.br/wp-content/uploads/2020/11/estrutura-curricular-atualizada-nov2020.pdf) para optativas antigas marcadas como tal. Das 3.600 h, são 2.688 h de disciplinas, estágio e PFC (já com 96 h de extensão), 136 h complementares, 264 h na Unidade Curricular Especial de Extensão e 512 h de optativas (até 128 h livres). O [manual de estágio, art. 2º](https://engcomp.ufc.br/wp-content/uploads/2024/03/manualestagio-engcomp2.pdf#page=2) exige todas as obrigatórias do 1º ao 6º semestre, não apenas as seis disciplinas do 6º listadas no SIGAA. O [manual de PFC](https://engcomp.ufc.br/wp-content/uploads/2024/03/manual-de-projeto-final-de-curso-pfc-engenharia-de-computacao.pdf#page=1) orienta cursar Redação Científica simultaneamente a PFC I, embora o SIGAA não registre essa relação como correquisito.

Fonte de Mecânica: [PPC oficial da UFC, Quadros VII, X e XI](https://mecanica.ufc.br/wp-content/uploads/2023/12/ppc-2024.pdf#page=51). O mínimo de 3.600 h inclui 3.200 h das disciplinas, estágio e PFC, 64 h de atividades complementares, 80 h na Unidade Curricular Especial de Extensão e 256 h de optativas (até 128 h livres). As 280 h de extensão que fazem parte das disciplinas já estão incluídas na carga delas. Para atividades complementares, foi usado o total de 64 h confirmado no Quadro XI e na seção 4.8, em vez das 80 h da coluna de prática no Quadro X.

Fonte de Elétrica: [PPC vigente de Fortaleza](https://ccee.ufc.br/pt/ppc-do-curso/) e [catálogo do SIGAA](https://www.si3.ufc.br/sigaa/public/curso/curriculo.jsf?id=657475&lc=pt_BR). Das 3.788 h, são 2.848 h de disciplinas obrigatórias, estágio e TCC (já com 80 h de extensão), 64 h complementares, 576 h de optativas (até 192 h livres) e 300 h restantes de extensão. O planejador separa a extensão das optativas de sua carga letiva, sem contar as mesmas horas duas vezes. Os correquisitos das obrigatórias aparecem separadamente; confirme no SIGAA os requisitos e a oferta das optativas.

Fonte de Alimentos: [PPC de 2026, Quadros 4.5–4.8](https://www.si3.ufc.br/sigaa/verProducao?idProducao=4026741&key=3cce86a98c6823c5f157a2d54edb8252#page=61) e [catálogo do SIGAA](https://si3.ufc.br/sigaa/public/curso/curriculo.jsf?id=657424&lc=pt_BR). O planejador usa o currículo 2027.1, não o ED206. Das 3.868 h, 3.204 h são disciplinas obrigatórias, estágio e projeto/TCC (já com 176 h de extensão); as demais são 120 h complementares, 224 h de ações de extensão e 320 h de optativas (até 64 h livres). Em caso de divergência com fichas do ementário, os Quadros 4.7 e 4.8 orientam os pré-requisitos e a divisão da carga horária. Para o estágio, as 180 h são registradas como prática, como explicitado na ficha da atividade.

Autor: Renan Lima

### Testes

- Rode `node --test tests/matrix.test.cjs` para conferir cargas horárias e referências de pré-requisitos.
- Para os testes de interface, instale o Playwright de Python (`python -m pip install playwright`), prepare o Chromium (`python -m playwright install chromium`) e rode `bash tests/run-browser.sh`. A suíte abre perfis temporários e não altera os planos reais.

### Engenharia Ambiental e Sanitária

Fonte: [estrutura publicada pela coordenação (Fortaleza)](https://engeambiental.ufc.br/pt/estrutura-curricular/estrutura-curricular-2023/) e [PPC, Quadros XI, XIII e XVI e ementário](https://drive.google.com/file/d/1yxb_d5hVlDP0fXdNICJ1p-6X33Co-EEf/view). Total: 3.776 h = 3.280 h regulares, 64 h complementares, 176 h de extensão escolhida pelo estudante e 256 h optativas. As 202 h de extensão incorporadas às obrigatórias já integram as 3.280 h. O limite de livres usa 5% de 3.776 h, sem exceder a regra do PPC ao registrar horas inteiras (188 h).

O Quadro XI rege a divisão e os pré-requisitos de obrigatórias; as horas somadas dos componentes fecham com o total oficial. Há sete divergências de carga entre o Quadro XI e as páginas por semestre (TL0015, TL0021, TB0792, TD0034, TL0009, TK0294, TD0052); as ementas do mesmo PPC dão a segunda verificação. Geologia não exige Cálculo I no Quadro XI ou no ementário, mas a página do 3º semestre lista esse requisito. O identificador duplicado de Projeto Final I no 9º semestre foi resolvido pelo pré-requisito do 10º (TD0551). Projeto Temático III exige Projeto Temático II, escrito TL0046 erroneamente na página do 9º semestre. O laboratório de Eletrotécnica tem Eletrotécnica como correquisito. As 25 optativas constam no portal e no Quadro XIII; o aplicativo não assume que todos os requisitos delas foram confirmados.

### Engenharia Civil

Fonte: [matriz 2023.1 no SIGAA de Fortaleza](https://www.si3.ufc.br/sigaa/public/curso/curriculo.jsf?id=657474&lc=pt_BR) e [PPC, Quadros 4-8 e 4-9](https://www.si3.ufc.br/sigaa/verProducao?idProducao=2766544&key=cb4d980bbead023a8b88b71127a9a472#page=48). São 3.600 h: 3.056 h dos 62 componentes regulares (incluindo 180 h de extensão, 160 h de estágio e 32 h de PFC), 180 h na UCEE, 124 h complementares e 240 h optativas (até 120 h livres). O catálogo cobre as 65 optativas do Quadro 4-8. Horas de extensão das optativas ficam discriminadas, mas não são descontadas automaticamente da UCEE. Equivalências da última coluna do PPC não são pré-requisitos. Estágio exige todas as obrigatórias do 6º semestre; correquisitos simultâneos de Eletrotécnica, Projetos Integradores e PFC I são representados separadamente.

### Engenharia de Energias Renováveis

A [matriz 2026.1 do SIGAA](https://si3.ufc.br/sigaa/public/curso/curriculo.jsf?id=75776991&lc=pt_BR) e os [Quadros VIII, IX e XII do PPC](https://si3.ufc.br/sigaa/verProducao?idProducao=3788490&key=1e04228f6b704d6e994246c9e4955468#page=72) indicam 3.600 h: 3.056 h de disciplinas, estágio e PFC (com 200 h de extensão já contabilizadas), 64 h de atividades complementares, 160 h de atividades de extensão e 320 h de optativas (até 128 h livres).

O catálogo e os totais das 39 optativas seguem o SIGAA, que diverge do Quadro IX em dez entradas (três adicionais e sete cargas diferentes). O PFC é anual e seu cartão fica no 9º semestre. O planejador usa Metodologia Científica e Tecnológica (equivalência no Quadro XIII) e Projeto Integrador I (nome indicado no Quadro VIII); o SIGAA ainda lista dois códigos antigos. Confirme o requisito de Projeto Integrador I com a coordenação antes da matrícula.
