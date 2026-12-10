// Economia Ecológica, UFC Fortaleza, SIGAA 781854570 (2026.1).
const ecologicalEconomicsRequired = [
  ["AI0259", "Antropologia Econômica", 1, [64, 0, 0, 0], []],
  ["AI0270", "Formação Socioeconômica Geral", 1, [64, 0, 0, 0], []],
  ["AI0271", "Introdução à Economia Ecológica", 1, [96, 0, 0, 0], []],
  ["CH0865", "Ecologia", 1, [64, 0, 0, 0], []],
  ["AB0091", "Matemática para a Economia Ecológica", 2, [96, 0, 0, 0], ["CH0865"]],
  ["AI0260", "Metodologia e Prática de Pesquisa", 2, [32, 32, 0, 0], ["AI0271"]],
  ["AI0275", "Economia Política e Natureza", 2, [64, 0, 0, 0], ["AI0271"]],
  ["AK0031", "Espaço Brasileiro", 2, [64, 0, 0, 0], []],
  ["AK0046", "Trabalho de Campo Integrado I", 2, [16, 0, 32, 0], ["AI0271"]],
  ["AB0090", "Estatística para Economia Ecológica", 3, [64, 32, 0, 0], []],
  ["AI0272", "Crítica à Economia Política e Natureza", 3, [64, 0, 0, 0], ["AI0275"]],
  ["AK0047", "Trabalho de Campo Integrado II", 3, [16, 0, 32, 0], ["AK0046"]],
  ["CJ0146", "Formação do Território Brasileiro", 3, [64, 0, 0, 0], []],
  ["AI0267", "Economia e Entropia", 4, [64, 0, 0, 0], []],
  ["AK0029", "Poluição Ambiental", 4, [32, 32, 0, 0], []],
  ["AK0030", "Agricultura e Ambiente", 4, [32, 32, 0, 0], ["CH0865"]],
  ["AK0048", "Trabalho de Campo Integrado III", 4, [16, 0, 32, 0], ["AK0047"]],
  ["AB0093", "Valoração de Serviços Ecossistêmicos", 5, [32, 32, 0, 0], ["CH0865"]],
  ["AD0216", "Geoprocessamento", 5, [32, 32, 0, 0], []],
  ["AK0049", "Trabalho de Campo Integrado IV", 5, [16, 0, 32, 0], ["AK0048"]],
  ["CJ0128", "Cartografia Social", 5, [64, 0, 0, 0], []],
  ["AI0268", "Planejamento e Gestão de Projetos Socioambientais", 6, [64, 0, 0, 0], []],
  ["AI0269", "Mundialização do Capital e Financeirização da Natureza", 6, [64, 0, 0, 0], ["AI0270"]],
  ["AI0276", "Sistemas Agroalimentares, Soberania e Segurança Alimentar", 6, [64, 0, 0, 0], []],
  ["AK0050", "Trabalho de Campo Integrado V", 6, [16, 0, 32, 0], ["AK0049"]],
  ["AI0274", "Regionalização e Economia do Nordeste", 7, [64, 0, 0, 0], []],
  ["AK0039", "Projeto de Pesquisa", 7, [64, 64, 0, 0], ["AI0260"]],
  ["DB0103", "Direito Ambiental", 7, [64, 0, 0, 0], []],
  ["AD0215", "Recuperação de Áreas Degradadas", 8, [32, 32, 0, 0], []],
  ["CCA0011", "Atividades Complementares", "continuous", [0, 192, 0, 0], []],
  ["CCA0228", "Trabalho de Conclusão de Curso", 8, [80, 0, 0, 0], ["AK0039"]],
  ["EXT0102", "Unidade Curricular Especial de Extensão", "continuous", [0, 0, 160, 0], []],
];
const ecologicalEconomicsElectives = [
  ["AB0092", "Sistemas de Indicadores para a Economia Ecológica", 64, [44, 20, 0, 0], []],
  ["AI0088", "Políticas de Relações Étnico-Raciais", 64, [64, 0, 0, 0], []],
  ["AI0206", "Políticas Públicas e Meio Ambiente", 64, [48, 16, 0, 0], []],
  ["AI0228", "Elaboração e Gestão de Projetos Sociais", 64, [32, 32, 0, 0], []],
  ["AI0236", "Análise e Avaliação de Políticas Públicas Ambientais", 64, [32, 32, 0, 0], []],
  ["AI0261", "Populações Tradicionais, Direitos Humanos e Políticas Públicas", 64, [64, 0, 0, 0], []],
  ["AI0273", "Pensamento Econômico Ecológico Contemporâneo", 64, [64, 0, 0, 0], ["AI0270"]],
  ["CH0832", "Ecologia das Regiões Áridas e Semiáridas", 64, [64, 0, 0, 0], ["CH0865"]],
  ["CH0889", "Educação Ambiental", 32, [32, 0, 0, 0], []],
  ["HLL0077", "Língua Brasileira de Sinais (Libras)", 64, [64, 0, 0, 0], []],
];
const ecologicalEconomicsCourses = ecologicalEconomicsRequired.map(([id, name, term, hours, requirements]) =>
  [id, "", name, term, 0, hours.reduce((sum, value) => sum + value, 0), requirements],
);
const ecologicalEconomicsOptatives = ecologicalEconomicsElectives.map(([id, name, hours, , requirements]) =>
  [name, hours, id, requirements],
);
const ecologicalEconomicsHoursById = Object.fromEntries([
  ...ecologicalEconomicsRequired.map(([id, , , hours]) => [id, hours]),
  ...ecologicalEconomicsElectives.map(([id, , , hours]) => [`opt-${id}`, hours]),
]);
