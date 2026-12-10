// Física, Licenciatura, UFC Fortaleza, matriz 2026.1 (SIGAA 786210340).
// Requisitos obrigatórios e catálogo: SIGAA; cargas e requisitos das optativas: PPC.
const physicsLicRequired = [
  ["CB0534", "Cálculo Diferencial e Integral I", 1, [96, 0, 0, 0], []],
  ["CD0422", "Introdução à Física", 1, [32, 0, 0, 0], []],
  ["CD0528", "Observação do Ambiente Escolar e da Sala de Aula I", 1, [0, 32, 0, 0], []],
  ["PB0090", "Psicologia do Desenvolvimento e Aprendizagem na Adolescência", 1, [64, 0, 0, 0], []],
  ["PB0092", "Estrutura, Política e Gestão Educacional", 1, [48, 16, 0, 0], []],
  ["CB0535", "Cálculo Diferencial e Integral II", 2, [96, 0, 0, 0], ["CB0534"]],
  ["CD0505", "Física I", 2, [96, 0, 0, 0], ["CB0534", "CD0422"]],
  ["CD0506", "Física Experimental I", 2, [0, 48, 0, 0], []],
  ["CD0529", "Observação do Ambiente Escolar e da Sala de Aula II", 2, [0, 32, 0, 0], ["CD0528"]],
  ["PB0091", "Estudos Sócio-Históricos e Culturais da Educação", 2, [64, 0, 0, 0], ["PB0090"]],
  ["CB0536", "Cálculo Diferencial e Integral III", 3, [96, 0, 0, 0], ["CB0535"]],
  ["CB0667", "Geometria Analítica Vetorial", 3, [64, 0, 0, 0], []],
  ["CD0507", "Física II", 3, [96, 0, 0, 0], ["CD0505"]],
  ["CD0508", "Física Experimental II", 3, [0, 48, 0, 0], []],
  ["CD0530", "Observação de Práticas Docentes de Física I", 3, [0, 32, 0, 0], ["CD0529"]],
  ["PD0104", "Educação Especial", 3, [64, 0, 0, 0], []],
  ["CD0210", "Física Experimental III", 4, [0, 48, 0, 0], []],
  ["CD0426", "Seminários Temáticos", 4, [64, 0, 0, 0], []],
  ["CD0511", "História do Pensamento Científico", 4, [64, 0, 0, 0], []],
  ["CD0526", "Física III", 4, [96, 0, 0, 0], ["CB0535", "CD0505"]],
  ["CD0531", "Observação de Práticas Docentes de Física II", 4, [0, 32, 0, 0], ["CD0530"]],
  ["CD0423", "Metodologia de Ensino de Física Básica", 5, [64, 32, 0, 0], ["CD0526"]],
  ["CD0512", "Ótica", 5, [64, 0, 0, 0], ["CD0526"]],
  ["CD0513", "Ótica Experimental", 5, [0, 48, 0, 0], []],
  ["CD0532", "Observação de Práticas Docentes de Física III", 5, [0, 64, 0, 0], ["CD0531"]],
  ["CE0801", "Química Geral", 5, [64, 32, 0, 0], []],
  ["PC0208", "Didática I", 5, [64, 0, 0, 0], ["PB0091"]],
  ["CD0391", "Mecânica Teórica I", 6, [96, 0, 0, 0], [["CD0507", "CB0535"]]],
  ["CD0515", "Física Moderna", 6, [96, 0, 0, 0], ["CD0512"]],
  ["CD0516", "Física Moderna Experimental", 6, [0, 48, 0, 0], []],
  ["CD0533", "Prática Docente de Física I", 6, [0, 64, 0, 0], ["CD0532"]],
  ["CD0424", "Metodologia de Ensino de Ótica e Física Moderna", 7, [64, 32, 0, 0], ["CD0515"]],
  ["CD0425", "Design Educacional e Inteligência Artificial em Ambientes de Aprendizagem", 7, [32, 32, 0, 0], ["CD0423"]],
  ["CD0518", "Física Contemporânea", 7, [64, 0, 0, 0], ["CD0515"]],
  ["CD0534", "Prática Docente de Física II", 7, [0, 64, 0, 0], ["CD0533"]],
  ["HLL0077", "Língua Brasileira de Sinais (Libras)", 7, [64, 0, 0, 0], []],
  ["CD0535", "Prática Docente de Física III", 8, [0, 80, 0, 0], ["CD0534"]],
  ["CD0536", "Trabalho de Conclusão de Curso", 8, [0, 64, 0, 0], []],
  ["CD0555", "Metodologia de Ensino de Física Experimental", 8, [32, 0, 0, 0], ["CD0512", "CD0515"]],
  ["FISICA0002", "Atividades Complementares", "continuous", [0, 195, 0, 0], []],
  ["EXT0103", "Unidade Curricular Especial de Extensão", "continuous", [0, 0, 331, 0], []],
];
const physicsLicElectives = [
  ["CC0051", "Introdução à Estatística", 96, [96, 0, 0, 0], []],
  ["CD0224", "Eletromagnetismo I", 96, [96, 0, 0, 0], ["CD0526", "CD0512"]],
  ["CD0294", "Eletrônica Básica", 64, [64, 0, 0, 0], ["CD0526"]],
  ["CD0351", "Física Matemática I", 96, [96, 0, 0, 0], ["CB0536"]],
  ["CD0386", "Física Computacional I", 48, [48, 0, 0, 0], []],
  ["CD0395", "Mecânica Teórica II", 96, [96, 0, 0, 0], ["CD0391"]],
  ["CD0399", "Mecânica Quântica I", 96, [96, 0, 0, 0], ["CD0515"]],
  ["CD0427", "Laboratório de Ensino para Competições Científicas", 64, [4, 0, 60, 0], []],
  ["CD0428", "Laboratório de Ensino de Astronomia", 64, [4, 0, 60, 0], []],
  ["CD0429", "Divulgação Científica", 64, [4, 0, 60, 0], []],
  ["CD0430", "Atividades Observacionais em Espaços Não Formais", 64, [4, 0, 60, 0], []],
  ["CD0527", "Introdução à Astrofísica", 64, [64, 0, 0, 0], ["CD0515"]],
  ["CJ0101", "Educação Ambiental", 64, [64, 0, 0, 0], []],
  ["HB0786", "Leitura e Produção de Textos Acadêmicos", 64, [48, 16, 0, 0], []],
  ["ICA2573", "Raça, Etnia e Sociedade", 64, [64, 0, 0, 0], []],
  ["IEF0210", "Psicologia da Aprendizagem Humana", 32, [32, 0, 0, 0], []],
  ["IUV0001", "Tecnodocência", 64, [32, 32, 0, 0], []],
  ["PB0154", "Identidade, Diferença e Diversidade", 64, [64, 0, 0, 0], []],
  ["PB0184", "Avaliação do Ensino e Aprendizagem", 64, [32, 32, 0, 0], []],
  ["PC0006", "Arte e Educação", 64, [32, 32, 0, 0], []],
  ["PC0353", "Educação em Direitos Humanos", 64, [64, 0, 0, 0], []],
  ["PD0071", "Educação Inclusiva", 64, [64, 0, 0, 0], []],
  ["PD0075", "Cosmovisão Africana e Cultura dos Afrodescendentes no Brasil", 64, [64, 0, 0, 0], []],
  ["PD0091", "Educação Indígena", 64, [64, 0, 0, 0], []],
];
const physicsLicCourses = physicsLicRequired.map(([id, name, term, hours, prerequisites]) =>
  [id, "", name, term, 0, hours.reduce((sum, value) => sum + value, 0), prerequisites],
);
const physicsLicOptatives = physicsLicElectives.map(([id, name, hours, , prerequisites]) =>
  [name, hours, id, prerequisites],
);
const physicsLicHoursById = Object.fromEntries([
  ...physicsLicRequired.map(([id, , , hours]) => [id, hours]),
  ...physicsLicElectives.map(([id, , , hours]) => [`opt-${id}`, hours]),
]);
const physicsLicCorequisites = {
  "CD0506": [
    "CD0505"
  ],
  "CD0508": [
    "CD0507"
  ],
  "CD0210": [
    "CD0526"
  ],
  "CD0513": [
    "CD0512"
  ],
  "CD0516": [
    "CD0515"
  ]
};
const physicsLicExtensionIds = ["opt-CD0427", "opt-CD0428", "opt-CD0429", "opt-CD0430"];
