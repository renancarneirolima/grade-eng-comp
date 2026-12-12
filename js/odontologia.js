// Odontologia da UFC, Fortaleza, 2024.1 (SIGAA 754066540); PPC Quadros 1 e 5.
const dentalRequired = [
  ["CI0001", "Introdução à Bioquímica", 1, [48, 0, 16, 0], []],
  ["HD0002", "Ciências Sociais em Saúde", 1, [56, 8, 0, 0], []],
  ["SF0001", "Fundamentos de Anatomia Humana", 1, [64, 20, 12, 0], []],
  ["SF0002", "Fundamentos de Histologia e Embriologia Humanas", 1, [32, 64, 0, 0], []],
  ["SJ0001", "Saúde Bucal na Sociedade", 1, [32, 18, 14, 0], []],
  ["SJ0002", "Metodologia Científica em Saúde", 1, [24, 8, 0, 0], []],
  ["SC0001", "Patologia Geral Integrada à Imunologia", 2, [16, 80, 0, 0], ["CI0001", "SF0001", "SF0002"]],
  ["SF0003", "Desenvolvimento Crânio-Orofacial", 2, [48, 92, 4, 0], ["SF0001", "SF0002"]],
  ["SG0001", "Fisiologia Humana para Odontologia", 2, [96, 0, 0, 0], ["CI0001"]],
  ["SK0001", "Psicologia Aplicada à Odontologia", 2, [48, 0, 0, 0], []],
  ["SC0002", "Processos Infectoparasitários Integrados à Imunologia", 3, [32, 80, 0, 0], ["SG0001", "SF0003", "SC0001"]],
  ["SG0002", "Farmacologia I", 3, [48, 16, 0, 0], ["SF0003", "SG0001", "SC0001"]],
  ["SG0003", "Fisiologia Oral", 3, [24, 8, 0, 0], ["SG0001"]],
  ["SJ0003", "Atenção Primária em Saúde", 3, [16, 40, 56, 0], ["SJ0001", "HD0002", "SK0001", "SF0003"]],
  ["SJ0004", "Pré-Clínica Odontológica I", 3, [32, 64, 0, 0], ["SC0001", "SF0003"]],
  ["SJ0005", "Farmacologia II", 4, [32, 0, 0, 0], ["SG0002"]],
  ["SJ0006", "Pré-Clínica de Diagnóstico", 4, [32, 128, 0, 0], ["SF0003", "SC0001"]],
  ["SJ0007", "Clínica Odontológica I", 4, [32, 48, 16, 0], ["SJ0003", "SJ0004"]],
  ["SK0002", "Pré-Clínica Odontológica II", 4, [32, 128, 0, 0], ["SJ0004"]],
  ["SJ0008", "Saúde Coletiva I", 5, [20, 20, 8, 0], ["HD0002", "SJ0001", "SJ0003"]],
  ["SJ0009", "Situações Emergenciais em Odontologia", 5, [16, 16, 0, 0], ["SJ0005", "SJ0007"]],
  ["SJ0010", "Clínica de Diagnóstico", 5, [32, 64, 0, 0], ["SJ0006"]],
  ["SJ0011", "Pré-Clínica Odontológica III", 5, [32, 64, 0, 0], ["SK0002", "SJ0006"]],
  ["SJ0012", "Farmacologia III", 5, [32, 32, 0, 0], ["SJ0005", "SJ0007", "SC0002", "SG0003"]],
  ["SK0003", "Clínica Odontológica II", 5, [32, 112, 16, 0], ["SJ0007", "SK0002"]],
  ["SJ0013", "Bioética e Deontologia", 6, [28, 4, 0, 0], ["HD0002", "SK0003", "SJ0010", "SJ0002"]],
  ["SJ0014", "Ortodontia", 6, [20, 76, 0, 0], ["SJ0010", "SK0003", "SJ0011"]],
  ["SJ0015", "Estágio em Serviços do Sistema Único de Saúde I", 6, [0, 64, 0, 0], ["SJ0001", "HD0002", "SJ0003", "SJ0008"]],
  ["SJ0016", "Clínica Odontológica III", 6, [32, 112, 16, 0], ["SK0003", "SJ0011"]],
  ["SK0004", "Pré-Clínica Odontológica IV", 6, [32, 64, 0, 0], ["SJ0004", "SK0002", "SJ0011"]],
  ["SJ0017", "Saúde Coletiva II", 7, [32, 24, 8, 0], ["SJ0008"]],
  ["SJ0018", "Clínica Infantil I", 7, [32, 48, 16, 0], ["SJ0014", "SJ0016", "SK0004"]],
  ["SJ0019", "Estágio em Clínica Cirúrgica", 7, [32, 64, 0, 0], ["SK0003", "SJ0012", "SJ0010", "SJ0009"]],
  ["SK0005", "Clínica Odontológica IV", 7, [32, 56, 8, 0], ["SK0004", "SJ0016"]],
  ["SK0006", "Pré-Clínica Odontológica V", 7, [16, 32, 0, 0], ["SK0004"]],
  ["SJ0020", "Metodologia Científica Aplicada à Odontologia", 8, [32, 0, 0, 0], ["SJ0002", "SJ0013"]],
  ["SJ0021", "Clínica Infantil II", 8, [0, 64, 0, 0], ["SJ0018", "SK0005", "SK0006", "SJ0014"]],
  ["SJ0022", "Cuidados Especiais em Odontologia", 8, [8, 0, 88, 0], ["SJ0010", "SJ0012", "SJ0016", "SJ0019"]],
  ["SJ0834", "Estágio em Serviços do Sistema Único de Saúde II", 8, [0, 64, 0, 0], ["SJ0015", "SJ0017", "SJ0019", "SJ0016", "SJ0018", "SJ0009", "SJ0010"]],
  ["SK0007", "Clínica Odontológica V", 8, [32, 48, 16, 0], ["SK0006", "SK0005"]],
  ["SJ0023", "Estágio em Clínica Odontológica VI", 9, [40, 280, 0, 0], ["SK0007", "SJ0010", "SJ0012", "SJ0019"]],
  ["SJ0024", "Trabalho de Conclusão de Curso I", 9, [16, 0, 0, 0], ["SJ0020", "SJ0013"]],
  ["EXT0037", "Unidade Curricular Especial de Extensão", "continuous", [0, 0, 142, 0], []],
  ["ODON0002", "Atividades Complementares", "continuous", [0, 88, 0, 0], []],
  ["SJ0025", "Estágio em Serviços do Sistema Único de Saúde III", 10, [0, 96, 0, 0], ["SJ0023", "SJ0834", "SJ0009", "SJ0010", "SJ0019"]],
  ["SJ0026", "Estágio em Urgência Odontológica", 10, [0, 64, 0, 0], ["SJ0834", "SJ0023", "SJ0009"]],
  ["SJ0028", "Trabalho de Conclusão de Curso II", 10, [16, 0, 0, 0], ["SJ0024"]],
  ["SJ0838", "CRUTAC – Estágio em Ação Comunitária", 10, [0, 160, 0, 0], ["SJ0834", "SJ0023", "SJ0009"]],
];
const dentalElectives = [
  ["CH0889", "Educação Ambiental", 32, [32, 0, 0, 0], []],
  ["HD1026", "Saberes e Culturas Afro-Brasileiras", 64, [64, 0, 0, 0], []],
  ["HF0252", "Práticas Interprofissionais em Saúde", 64, [32, 32, 0, 0], ["SJ0003"]],
  ["HLL0077", "Língua Brasileira de Sinais – LIBRAS", 64, [64, 0, 0, 0], []],
  ["PC0353", "Educação em Direitos Humanos", 64, [64, 0, 0, 0], []],
  ["SG0004", "Farmacologia Aplicada ao Cirurgião-Dentista", 64, [48, 16, 0, 0], ["SF0003", "SG0001", "SC0001", "SG0002"]],
  ["SJ0029", "Arte, Educação e Saúde", 64, [32, 32, 0, 0], []],
  ["SJ0030", "Estomatologia e Oncologia Oral", 96, [32, 64, 0, 0], ["SJ0006", "SJ0010"]],
  ["SJ0031", "Odontologia Legal", 32, [24, 8, 0, 0], ["SJ0013", "SK0003", "SJ0010"]],
  ["SJ0032", "Implantodontia", 32, [32, 0, 0, 0], ["SK0005", "SJ0019"]],
  ["SJ0033", "Odontologia em Ambiente Hospitalar", 32, [16, 16, 0, 0], ["SJ0010", "SJ0016", "SJ0012", "SJ0019", "SJ0009"]],
  ["SJ0034", "Cirurgia e Traumatologia Bucomaxilofacial", 96, [32, 64, 0, 0], ["SJ0019"]],
  ["SJ0035", "Cuidados Especiais em Odontologia Pediátrica", 96, [32, 64, 0, 0], ["SJ0010", "SJ0012", "SJ0019", "SJ0016", "SJ0009"]],
  ["SJ0036", "Gerenciamento do Consultório Odontológico", 16, [16, 0, 0, 0], []],
  ["SJ0037", "Harmonização Orofacial", 32, [32, 0, 0, 0], ["SK0007", "SJ0019"]],
  ["SJ0846", "Empreendedorismo e Inovação em Saúde", 32, null, []],
  ["SK0008", "Odontogeriatria", 32, [28, 4, 0, 0], ["SK0001", "SJ0003", "SJ0007"]],
  ["SK0009", "DTM e Dor Orofacial", 64, [20, 44, 0, 0], ["SF0003", "SJ0003", "SJ0012", "SK0001", "SK0003", "SG0003"]],
  ["SK0010", "Prótese Bucomaxilofacial", 64, [16, 48, 0, 0], ["SK0005", "SK0007"]],
];
const dentalCorequisites = {
  "SJ0001": [
    "HD0002",
    "SJ0002"
  ],
  "SC0001": [
    "SG0001"
  ],
  "SC0002": [
    "SG0002"
  ],
  "SG0002": [
    "SC0002"
  ],
  "SJ0003": [
    "SJ0004",
    "SC0002"
  ],
  "SJ0007": [
    "SJ0005",
    "SJ0006"
  ],
  "SJ0018": [
    "SK0005"
  ],
  "opt-SG0004": [
    "SC0002"
  ]
};

const dentalCourses = dentalRequired.map(([id, name, term, hours, prerequisites]) =>
  [id, "", name, term, 0, hours.reduce((sum, value) => sum + value, 0), prerequisites],
);
const dentalOptatives = dentalElectives.map(([id, name, hours, , prerequisites]) =>
  [name, hours, id, prerequisites],
);
const dentalHoursById = Object.fromEntries([
  ...dentalRequired.map(([id, , , hours]) => [id, hours]),
  ...dentalElectives.filter(([, , , hours]) => hours).map(([id, , , hours]) => ["opt-" + id, hours]),
]);
