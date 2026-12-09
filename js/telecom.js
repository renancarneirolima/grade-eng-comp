// Engenharia de Telecomunicações, UFC Fortaleza, matriz 2024.1.
// IDs internos; horas em ordem: aulas, prática, extensão e EaD.
// SIGAA para matriz obrigatória e catálogo. PPC (Quadros IX/X/XIII) para a divisão
// de horas e os requisitos de optativas; Manual de PFC para requisitos de matrícula.
const telecomRegular = [
  ["CB0704", "Cálculo Fundamental I", 1, [64, 0, 0, 0], []],
  ["CD0381", "Fundamentos de Física I", 1, [64, 0, 0, 0], []],
  ["CE0900", "Fundamentos de Química Aplicada à Engenharia", 1, [48, 16, 0, 0], []],
  ["TI0109", "Introdução à Programação", 1, [32, 32, 0, 0], []],
  ["TI0191", "Introdução à Engenharia e Metodologia Científica", 1, [48, 0, 0, 0], []],
  ["TL0015", "Fundamentos e Expressão Gráfica de Projetos", 1, [32, 32, 0, 0], []],
  ["CB0702", "Álgebra Linear", 2, [64, 0, 0, 0], []],
  ["CB0705", "Cálculo Fundamental II", 2, [64, 0, 0, 0], ["CB0704"]],
  ["CD0382", "Fundamentos de Física II", 2, [64, 0, 0, 0], ["CD0381"]],
  ["CD0384", "Experimentos de Física", 2, [0, 32, 0, 0], []],
  ["TI0194", "Circuitos Digitais", 2, [32, 0, 0, 0], []],
  ["TI0195", "Laboratório de Circuitos Digitais", 2, [0, 32, 0, 0], []],
  ["TI0196", "Programação Orientada a Objetos", 2, [32, 32, 0, 0], ["TI0109"]],
  ["CB0707", "Cálculo Fundamental III", 3, [64, 0, 0, 0], ["CB0705"]],
  ["CB0708", "Equações Diferenciais", 3, [64, 0, 0, 0], ["CB0705"]],
  ["TI0111", "Estatística para Engenharia", 3, [64, 0, 0, 0], ["CB0705"]],
  ["TI0113", "Eletromagnetismo Básico", 3, [64, 0, 0, 0], ["CB0705", "CD0382"]],
  ["TI0199", "Circuitos Elétricos", 3, [64, 0, 0, 0], ["CB0705", "CB0702"]],
  ["TI0200", "Laboratório de Circuitos Elétricos", 3, [0, 32, 0, 0], ["CB0705", "CB0702"]],
  ["CB0682", "Variável Complexa", 4, [64, 0, 0, 0], ["CB0705"]],
  ["TI0115", "Eletromagnetismo Aplicado", 4, [64, 0, 0, 0], ["CB0707", "TI0113"]],
  ["TI0116", "Sinais e Sistemas", 4, [64, 0, 0, 0], ["CB0707"]],
  ["TI0201", "Processos Estocásticos I", 4, [32, 0, 0, 0], ["TI0111"]],
  ["TI0203", "Circuitos Eletrônicos", 4, [64, 0, 0, 0], ["TI0199"]],
  ["TI0204", "Laboratório de Circuitos Eletrônicos", 4, [0, 32, 0, 0], ["TI0199", "TI0200"]],
  ["TK0294", "Fundamentos de Administração e Economia", 4, [32, 0, 0, 0], []],
  ["TH0235", "Eletrotécnica Residencial", 5, [32, 0, 0, 0], ["TL0015", "CB0705"]],
  ["TH0236", "Laboratório de Eletrotécnica Residencial", 5, [0, 32, 0, 0], ["TL0015", "CB0705"]],
  ["TI0060", "Materiais Eletrônicos e Optoeletrônicos", 5, [64, 0, 0, 0], ["TI0115", "CB0708"]],
  ["TI0205", "Computação Numérica", 5, [32, 32, 0, 0], ["TI0196", "CB0702", "TI0111", "CB0708"]],
  ["TI0206", "Guias e Ondas", 5, [48, 16, 0, 0], ["TI0115"]],
  ["TI0207", "Princípios e Sistemas de Comunicações", 5, [64, 0, 0, 0], ["TI0116", "CB0682"]],
  ["TI0208", "Laboratório de Princípios e Sistemas de Comunicações", 5, [0, 32, 0, 0], ["TI0116", "CB0682"]],
  ["TE0252", "Fundamentos de Mecânica dos Sólidos", 6, [32, 0, 0, 0], ["CD0382"]],
  ["TI0209", "Antenas", 6, [48, 32, 0, 0], ["TI0206"]],
  ["TD0921", "Engenharia Ambiental", 7, [48, 0, 0, 0], []],
  ["TD0943", "Fenômenos de Transporte", 7, [64, 0, 0, 0], ["CD0382"]],
  ["TI0135", "Ações Integradas de Ciência e Tecnologia I", 7, [32, 0, 0, 0], ["TI0207", "TI0209"]],
  ["TI0136", "Ações Integradas de Ciência e Tecnologia II", 8, [32, 0, 0, 0], ["TI0135"]],
  ["TD0982", "Segurança e Saúde Ocupacional", 9, [32, 0, 0, 0], []],
  ["TI0210", "Ética e Legislação", 9, [32, 0, 0, 0], []],
  ["TI0211", "Projeto de Final de Curso I", 9, [32, 32, 0, 0], ["TI0136"]],
  ["ECT0003", "Atividades Complementares", "continuous", [48, 0, 0, 0], []],
  ["EXT0043", "Unidade Curricular Especial de Extensão", "continuous", [0, 0, 368, 0], []],
  ["TI0134", "Estágio Supervisionado", 10, [0, 160, 0, 0], []],
  ["TI0212", "Projeto de Final de Curso II", 10, [32, 32, 0, 0], ["TI0211", "CB0704", "CD0381", "CE0900", "TI0109", "TI0191", "TL0015", "CB0702", "CB0705", "CD0382", "CD0384", "TI0194", "TI0195", "TI0196", "CB0707", "CB0708", "TI0111", "TI0113", "TI0199", "TI0200", "CB0682", "TI0115", "TI0116", "TI0201", "TI0203", "TI0204", "TK0294", "TH0235", "TH0236", "TI0060", "TI0205", "TI0206", "TI0207", "TI0208", "TE0252", "TI0209", "TD0921", "TD0943", "TI0135", "TI0136", "TD0982", "TI0210", "ECT0003"]],
];
const telecomElectives = [
  ["TI0192", "Pré-Engenharia I", [16, 16, 0, 0], []],
  ["TI0193", "Pré-Engenharia II", [16, 16, 0, 0], ["opt-TI0192"]],
  ["TI0197", "Orientação Acadêmica e Profissional I", [16, 0, 0, 0], ["TI0191"]],
  ["TI0198", "Orientação Acadêmica e Profissional II", [16, 0, 0, 0], ["opt-TI0197"]],
  ["HLL0077", "Língua Brasileira de Sinais (Libras)", [64, 0, 0, 0], []],
  ["TI0056", "Introdução à Teoria da Informação", [64, 0, 0, 0], ["TI0207"]],
  ["TI0064", "Comunicações Ópticas", [64, 0, 0, 0], ["TI0206", "TI0060"]],
  ["TI0068", "Dispositivos Optoeletrônicos", [64, 0, 0, 0], ["TI0060"]],
  ["TI0070", "Sistemas de Comunicações Via Rádio", [64, 0, 0, 0], ["TI0207"]],
  ["TI0071", "Comunicações por Satélites", [64, 0, 0, 0], ["TI0207"]],
  ["TI0100", "Compatibilidade Eletromagnética", [64, 0, 0, 0], ["TI0209"]],
  ["TI0119", "Processamento Digital de Sinais", [64, 0, 0, 0], ["TI0116"]],
  ["TI0121", "Gestão da Inovação Tecnológica", [64, 0, 0, 0], ["TK0294"]],
  ["TI0123", "Redes Ópticas", [64, 0, 0, 0], ["opt-TI0064"]],
  ["TI0124", "Processamento Estatístico de Sinais", [64, 0, 0, 0], ["TI0116", "TI0201"]],
  ["TI0125", "Inteligência Computacional Aplicada", [64, 0, 0, 0], ["opt-TI0124"]],
  ["TI0129", "Gestão de Projetos", [64, 0, 0, 0], ["TK0294"]],
  ["TI0130", "Gestão de Serviços", [64, 0, 0, 0], ["TK0294"]],
  ["TI0132", "Dispositivos e Circuitos de Micro-ondas", [64, 16, 0, 0], ["TI0203", "TI0206", "TI0060"]],
  ["TI0145", "Redes de Computadores I", [64, 0, 0, 0], ["TI0207"]],
  ["TI0162", "Internet das Coisas", [64, 0, 0, 0], ["opt-TI0145"]],
  ["TI0202", "Processos Estocásticos II", [64, 0, 0, 0], ["TI0201"]],
  ["TI0213", "Computação Quântica I", [48, 16, 0, 0], ["CB0702", "TI0196"]],
  ["TI0214", "Computação Quântica II", [64, 0, 0, 0], ["opt-TI0068", "opt-TI0213"]],
  ["TI0215", "Comunicações Quânticas", [64, 0, 0, 0], ["opt-TI0068", "opt-TI0064"]],
  ["TI0216", "Computação Científica", [48, 16, 0, 0], ["TI0205", "TI0116", "TI0206"]],
  ["TI0217", "Óptica Avançada", [64, 0, 0, 0], ["opt-TI0068"]],
  ["TI0218", "Tópicos Modernos em Telecomunicações", [64, 0, 0, 0], ["TI0207"]],
  ["TI0219", "Redes de Comunicações Sem Fio I", [64, 0, 0, 0], ["opt-TI0056", "CB0682"]],
  ["TI0220", "Redes de Comunicações Sem Fio II", [64, 0, 0, 0], ["opt-TI0219"]],
  ["TI0221", "Redes Convergentes e Virtualização de Serviços", [64, 0, 0, 0], ["opt-TI0145"]],
  ["TI0222", "Laboratório de Comunicações", [32, 32, 0, 0], ["opt-TI0219"]],
  ["TI0223", "Projeto e Gerência de Redes de Comunicações", [32, 32, 0, 0], ["opt-TI0221"]],
  ["TI0224", "Laboratório de Processamento de Sinais", [32, 32, 0, 0], ["opt-TI0119"]],
  ["TI0225", "Processamento Adaptativo de Sinais", [64, 0, 0, 0], ["opt-TI0119"]],
  ["TI0226", "Introdução ao Processamento de Sinais em Arranjos", [64, 0, 0, 0], ["opt-TI0119", "opt-TI0219"]],
  ["TI0227", "Modelagem Tensorial", [64, 0, 0, 0], ["CB0702"]],
  ["TI0228", "Governança de TIC I", [64, 0, 0, 0], []],
  ["TI0229", "Governança de TIC II", [64, 0, 0, 0], ["opt-TI0228"]],
  ["TI0230", "Empreendedorismo e Startups Tecnológicas", [64, 0, 0, 0], ["opt-TI0129", ["opt-TI0130", "opt-TI0121"]]],
];
const telecomCorequisites = {
  "TI0195": [
    "TI0194"
  ],
  "TI0200": [
    "TI0199"
  ],
  "TI0204": [
    "TI0203"
  ],
  "TH0236": [
    "TH0235"
  ],
  "TI0208": [
    "TI0207"
  ]
};
const telecomTotal = (hours) => hours.reduce((sum, value) => sum + value, 0);
const telecomCourses = telecomRegular.map(([id, name, term, hours, prerequisites]) =>
  [id, "", name, term, 0, telecomTotal(hours), prerequisites],
);
const telecomOptatives = telecomElectives.map(([id, name, hours, prerequisites]) =>
  [name, telecomTotal(hours), id, prerequisites],
);
const telecomHoursById = Object.fromEntries([
  ...telecomRegular.map(([id, , , hours]) => [id, hours]),
  ...telecomElectives.map(([id, , hours]) => [`opt-${id}`, hours]),
]);
