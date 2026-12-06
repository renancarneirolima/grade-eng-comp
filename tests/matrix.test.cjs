const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { test } = require("node:test");
const { runInNewContext } = require("node:vm");
const { resolve } = require("node:path");

const source = ["curriculos.js", "cargas-horarias.js"]
  .map((name) => readFileSync(resolve(__dirname, "..", "js", name), "utf8")).join("\n");
const matrices = runInNewContext(source + `\n[
  [computingCourses, computingOptatives, computingHoursById, 3088, 58, 3616],
  [productionCourses, productionOptatives, productionHoursById, 3376, 25, 1120],
]`);

for (const [index, [required, elective, breakdown, requiredHours, electiveCount, electiveHours]] of matrices.entries()) {
  const name = index === 0 ? "Computação" : "Produção";
  test(`${name}: totais e detalhamento da carga horária`, () => {
    assert.equal(required.reduce((sum, row) => sum + row[5], 0), requiredHours);
    assert.equal(elective.length, electiveCount);
    assert.equal(elective.reduce((sum, row) => sum + row[1], 0), electiveHours);
    for (const [id, total] of [
      ...required.map((row) => [row[0], row[5]]),
      ...elective.map((row) => [`opt-${row[2]}`, row[1]]),
    ]) {
      assert.equal(breakdown[id]?.length, 4, id);
      assert.equal(breakdown[id].reduce((sum, h) => sum + h, 0), total, id);
    }
  });

  test(`${name}: IDs únicos e pré-requisitos alcançáveis`, () => {
    const rows = [
      ...required.map((row) => [row[0], row[6]]),
      ...elective.map((row) => [`opt-${row[2]}`, row[3]]),
    ];
    const graph = new Map(rows);
    assert.equal(graph.size, rows.length);
    const visited = new Set();
    function visit(id, path = new Set()) {
      assert.ok(graph.has(id), `Componente inexistente: ${id}`);
      assert.ok(!path.has(id), `Ciclo de pré-requisito: ${id}`);
      if (visited.has(id)) return;
      for (const req of graph.get(id).flat()) visit(req, new Set([...path, id]));
      visited.add(id);
    }
    for (const id of graph.keys()) visit(id);
  });
}
