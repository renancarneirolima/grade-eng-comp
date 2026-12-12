// Direito (Noturno) da UFC, Fortaleza, 2007.1 (SIGAA 658596).
// A matriz obrigatória é idêntica à do Diurno; o relatório exclui duas optativas.
const lawDayOnlyElectives = new Set(["DB0112", "DD0161"]);
const lawNightOptatives = lawDayOptatives.filter(([, , id]) => !lawDayOnlyElectives.has(id));
const lawNightHoursById = Object.fromEntries(
  Object.entries(lawDayHoursById).filter(([id]) => !id.startsWith("opt-") || !lawDayOnlyElectives.has(id.slice(4))),
);
const lawNightUnverifiedElectives = lawDayUnverifiedElectives.filter((id) => !lawDayOnlyElectives.has(id));
