// Sistemas e Mídias Digitais (Noturno), UFC Fortaleza, 2025.1; matriz 766392970.
// O catálogo e as cargas coincidem com o Diurno; Projeto de Trabalho Final e TCC ficam um semestre depois.
const smdNightTermById = { SMD0111: 8, SMD0077: 9 };
const smdNightCourses = smdDayCourses.map(([id, prefix, name, term, credits, hours, prerequisites]) =>
  [id, prefix, name, smdNightTermById[id] ?? term, credits, hours, prerequisites],
);
