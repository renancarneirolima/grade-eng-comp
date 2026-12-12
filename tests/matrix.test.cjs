const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { test } = require("node:test");
const { runInNewContext } = require("node:vm");
const { resolve } = require("node:path");

const source = ["curriculos.js", "cargas-horarias.js", "mecanica.js", "eletrica.js", "alimentos.js", "ambiental.js", "civil.js", "renovaveis.js", "telecom.js", "metalurgica.js", "quimica.js", "biotecnologia.js", "ciencia-computacao.js", "ciencia-dados.js", "ciencias-biologicas-bacharelado.js", "ciencias-biologicas-licenciatura.js", "estatistica.js", "fisica-bacharelado.js", "fisica-licenciatura.js", "geografia-bacharelado.js", "geografia-licenciatura.js", "geologia.js", "matematica-bacharelado.js", "matematica-licenciatura.js", "quimica-bacharelado.js", "quimica-licenciatura.js", "agronomia.js", "economia-ecologica.js", "pesca.js", "zootecnia.js", "biblioteconomia.js", "sociais-bacharelado.js", "sociais-licenciatura.js", "historia.js", "letras-portugues.js", "letras-espanhol.js", "letras-ingles.js", "letras-portugues-alemao.js", "letras-portugues-espanhol.js", "letras-portugues-frances.js", "letras-portugues-ingles.js", "letras-portugues-italiano.js", "letras-libras-licenciatura.js", "cinema-audiovisual.js", "danca-bacharelado.js", "design-moda.js", "gastronomia.js", "jornalismo.js", "musica.js", "publicidade-propaganda.js", "teatro.js", "filosofia-bacharelado.js", "filosofia-licenciatura.js", "administracao-diurno.js", "ciencias-atuariais.js", "ciencias-contabeis.js", "ciencias-economicas.js", "financas.js", "secretariado-executivo.js", "medicina.js", "fisioterapia.js", "farmacia.js", "odontologia.js", "enfermagem.js", "ciencias-ambientais.js", "oceanografia.js", "direito-diurno.js", "direito-noturno.js", "pedagogia-diurno.js", "pedagogia-noturno.js", "educacao-fisica-abi.js", "smd-diurno.js", "smd-noturno.js", "danca-licenciatura.js"]
  .map((name) => readFileSync(resolve(__dirname, "..", "js", name), "utf8")).join("\n");
const matrices = runInNewContext(source + `\n[
  ["Computação", computingCourses, computingOptatives, computingHoursById, 3088, 58, 3616],
  ["Produção", productionCourses, productionOptatives, productionHoursById, 3376, 25, 1120],
  ["Mecânica", mechanicalCourses, mechanicalOptatives, mechanicalHoursById, 3344, 33, 2080],
  ["Elétrica", electricalCourses, electricalOptatives, electricalHoursById, 3212, 40, 2448],
  ["Alimentos", foodCourses, foodOptatives, foodHoursById, 3548, 24, 1488],
  ["Ambiental e Sanitária", environmentalCourses, environmentalOptatives, environmentalHoursById, 3520, 25, 1440],
  ["Civil", civilCourses, civilOptatives, civilHoursById, 3360, 65, 3152],
  ["Energias Renováveis", renewableCourses, renewableOptatives, renewableHoursById, 3280, 39, 2448],
  ["Telecomunicações", telecomCourses, telecomOptatives, telecomHoursById, 2832, 40, 2416],
  ["Metalúrgica", metallurgyCourses, metallurgyOptatives, metallurgyHoursById, 3024, 41, 2560],
  ["Química", chemicalCourses, chemicalOptatives, chemicalHoursById, 3456, 35, 1856],
  ["Biotecnologia", biotechCourses, biotechOptatives, biotechHoursById, 3062, 46, 2816],
  ["Ciência da Computação", csCourses, csOptatives, csHoursById, 2528, 115, 7824],
  ["Ciência de Dados", dataScienceCourses, dataScienceOptatives, dataScienceHoursById, 2464, 94, 6592],
  ["Ciências Biológicas (Bacharelado)", biologyBscCourses, biologyBscOptatives, biologyBscHoursById, 2464, 53, 3440],
  ["Ciências Biológicas (Licenciatura)", biologyLicCourses, biologyLicOptatives, biologyLicHoursById, 3260, 38, 2288],
  ["Estatística", statsCourses, statsOptatives, statsHoursById, 2592, 40, 2880],
  ["Física (Bacharelado)", physicsBscCourses, physicsBscOptatives, physicsBscHoursById, 2688, 26, 1600],
  ["Física (Licenciatura)", physicsLicCourses, physicsLicOptatives, physicsLicHoursById, 3118, 24, 1648],
  ["Geografia (Bacharelado)", geographyBscCourses, geographyBscOptatives, geographyBscHoursById, 2880, 50, 3408],
  ["Geografia (Licenciatura)", geographyLicCourses, geographyLicOptatives, geographyLicHoursById, 3008, 47, 3168],
  ["Geologia", geologyCourses, geologyOptatives, geologyHoursById, 3768, 41, 2624],
  ["Matemática (Bacharelado)", mathBscCourses, mathBscOptatives, mathBscHoursById, 2422, 34, 2432],
  ["Matemática (Licenciatura)", mathLicCourses, mathLicOptatives, mathLicHoursById, 3040, 22, 1632],
  ["Química (Bacharelado)", chemistryBscCourses, chemistryBscOptatives, chemistryBscHoursById, 2948, 34, 2304],
  ["Química (Licenciatura)", chemistryLicCourses, chemistryLicOptatives, chemistryLicHoursById, 3104, 31, 2208],
  ["Agronomia", agronomyCourses, agronomyOptatives, agronomyHoursById, 3824, 91, 5312],
  ["Economia Ecológica", ecologicalEconomicsCourses, ecologicalEconomicsOptatives, ecologicalEconomicsHoursById, 2368, 10, 608],
  ["Engenharia de Pesca", fisheriesCourses, fisheriesOptatives, fisheriesHoursById, 3360, 36, 1760],
  ["Zootecnia", zootechnicsCourses, zootechnicsOptatives, zootechnicsHoursById, 3204, 49, 2688],
  ["Biblioteconomia", librarianshipCourses, librarianshipOptatives, librarianshipHoursById, 2888, 28, 1792],
  ["Ciências Sociais (Bacharelado)", socialSciencesBscCourses, socialSciencesBscOptatives, socialSciencesBscHoursById, 2064, 82, 5304],
  ["Ciências Sociais (Licenciatura)", socialSciencesLicCourses, socialSciencesLicOptatives, socialSciencesLicHoursById, 2752, 77, 4928],
  ["História", historyCourses, historyOptatives, historyHoursById, 2880, 24, 1504],
  ["Letras – Português", portugueseLettersCourses, portugueseLettersOptatives, portugueseLettersHoursById, 2720, 68, 3616],
  ["Letras – Espanhol", spanishLettersCourses, spanishLettersOptatives, spanishLettersHoursById, 2908, 36, 1792],
  ["Letras – Inglês", englishLettersCourses, englishLettersOptatives, englishLettersHoursById, 2632, 27, 1600],
  ["Letras – Português e Alemão", germanPortugueseCourses, germanPortugueseOptatives, germanPortugueseHoursById, 3394, 112, 5600],
  ["Letras – Português e Espanhol", spanishPortugueseCourses, spanishPortugueseOptatives, spanishPortugueseHoursById, 3521, 96, 5120],
  ["Letras – Português e Francês", frenchPortugueseCourses, frenchPortugueseOptatives, frenchPortugueseHoursById, 3399, 101, 5280],
  ["Letras – Português e Inglês", englishPortugueseCourses, englishPortugueseOptatives, englishPortugueseHoursById, 3486, 98, 5408],
  ["Letras – Português e Italiano", italianPortugueseCourses, italianPortugueseOptatives, italianPortugueseHoursById, 3412, 84, 4512],
  ["Dança (Bacharelado)", danceBscCourses, danceBscOptatives, danceBscHoursById, 2112, 104, 6048],
  ["Dança (Licenciatura)", danceLicCourses, danceLicOptatives, danceLicHoursById, 2496, 97, 5536],
  ["Design de Moda", fashionCourses, fashionOptatives, fashionHoursById, 2416, 65, 3952],
  ["Gastronomia", gastronomyCourses, gastronomyOptatives, gastronomyHoursById, 2640, 66, 3936],
  ["Jornalismo", journalismCourses, journalismOptatives, journalismHoursById, 3008, 74, 4672],
  ["Música (Licenciatura)", musicCourses, musicOptatives, musicHoursById, 2588, 100, 4160],
  ["Publicidade e Propaganda", advertisingCourses, advertisingOptatives, advertisingHoursById, 2382, 143, 9088],
  ["Teatro (Licenciatura)", theatreCourses, theatreOptatives, theatreHoursById, 3587, 94, 5440],
  ["Filosofia (Bacharelado)", philosophyBscCourses, philosophyBscOptatives, philosophyBscHoursById, 1712, 94, 5632],
  ["Filosofia (Licenciatura)", philosophyLicCourses, philosophyLicOptatives, philosophyLicHoursById, 2800, 93, 5568],
  ["Cinema e Audiovisual", cinemaCourses, cinemaOptatives, cinemaHoursById, 1888, 103, 6112],
  ["Letras – Libras (Licenciatura)", librasCourses, librasOptatives, librasHoursById, 2600, 27, 1184],
  ["Administração (Diurno)", businessDayCourses, businessDayOptatives, businessDayHoursById, 2044, 47, 3008],
  ["Ciências Atuariais", actuarialCourses, actuarialOptatives, actuarialHoursById, 2296, 33, 2112],
  ["Ciências Contábeis", accountingCourses, accountingOptatives, accountingHoursById, 2680, 21, 1344],
  ["Ciências Econômicas", economicsCourses, economicsOptatives, economicsHoursById, 2368, 57, 3648],
  ["Direito (Diurno)", lawDayCourses, lawDayOptatives, lawDayHoursById, 3296, 52, 2848],
  ["Direito (Noturno)", lawDayCourses, lawNightOptatives, lawNightHoursById, 3296, 50, 2720],
  ["Pedagogia (Diurno)", pedagogyDayCourses, pedagogyDayOptatives, pedagogyDayHoursById, 2688, 63, 4032],
  ["Pedagogia (Noturno)", pedagogyNightCourses, pedagogyNightOptatives, pedagogyNightHoursById, 2688, 65, 4160],
  ["Educação Física (ABI)", physicalAbiCourses, [], physicalAbiHoursById, 1696, 0, 0],
  ["Sistemas e Mídias Digitais (Diurno)", smdDayCourses, smdDayOptatives, smdDayHoursById, 1664, 62, 3968],
  ["Sistemas e Mídias Digitais (Noturno)", smdNightCourses, smdDayOptatives, smdDayHoursById, 1664, 62, 3968],
  ["Oceanografia", oceanCourses, oceanOptatives, oceanHoursById, 2720, 50, 3056],
  ["Ciências Ambientais", environmentalScienceCourses, environmentalScienceOptatives, environmentalScienceHoursById, 2848, 42, 2400],
  ["Enfermagem", nursingCourses, nursingOptatives, nursingHoursById, 4352, 32, 1200],
  ["Odontologia", dentalCourses, dentalOptatives, dentalHoursById, 4262, 19, 1040],
  ["Farmácia", pharmaCourses, pharmaOptatives, pharmaHoursById, 4720, 41, 4352],
  ["Fisioterapia", physioCourses, physioOptatives, physioHoursById, 4229, 21, 1120],
  ["Medicina", medicineCourses, medicineOptatives, medicineHoursById, 4416, 75, 8054],
  ["Secretariado Executivo", secretariatCourses, secretariatOptatives, secretariatHoursById, 2112, 52, 3328],
  ["Finanças", financeCourses, financeOptatives, financeHoursById, 2552, 30, 1920],
]`);

for (const [name, required, elective, breakdown, requiredHours, electiveCount, electiveHours] of matrices) {
  test(`${name}: totais e detalhamento da carga horária`, () => {
    assert.equal(required.reduce((sum, row) => sum + row[5], 0), requiredHours);
    assert.equal(elective.length, electiveCount);
    assert.equal(elective.reduce((sum, row) => sum + row[1], 0), electiveHours);
    for (const [id, total] of [
      ...required.map((row) => [row[0], row[5]]),
      ...elective.map((row) => [`opt-${row[2]}`, row[1]]),
    ]) {
      if (name === "História" && ["opt-HI0139","opt-HI0144"].includes(id)) {
        assert.equal(total, 64, id);
        assert.equal(breakdown[id], undefined, id);
        continue;
      }
      if (name === "Letras – Libras (Licenciatura)" && id.startsWith("opt-") && !["opt-HLL0045", "opt-PRG0005"].includes(id)) {
        assert.equal(breakdown[id], undefined, id);
        continue;
      }
      if (name === "Cinema e Audiovisual" && /^opt-(ICA0200|ICA0201|ICA0498|ICA1274|ICA1285|ICA1485|ICA1486|ICA1487|ICA2573|ICA2574|ICA3594)$/.test(id)) {
        assert.equal(breakdown[id], undefined, id);
        continue;
      }
      if (name === "Dança (Licenciatura)" && /^opt-(ICA0200|ICA0498|ICA2449|ICA2575|ICA3470|ICA3505|ICA3509|ICA3521|ICA3537)$/.test(id) && !breakdown[id]) {
        assert.ok([32,64,96].includes(total), id);
        continue;
      }
      if (name === "Dança (Bacharelado)" && /^opt-(ICA0200|ICA0201|ICA0498|ICA2449|ICA2575|ICA3200|ICA3232|ICA3470|ICA3505|ICA3509|ICA3521|ICA3537)$/.test(id)) {
        assert.equal(breakdown[id], undefined, id);
        continue;
      }
      if (name === "Design de Moda" && ["opt-ICA0200", "opt-ICA0201", "opt-ICA2573"].includes(id)) {
        assert.equal(breakdown[id], undefined, id);
        continue;
      }
      if (name === "Gastronomia" && /^opt-(AJ0039|HL0747|ICA0200|ICA0201|ICA1237|ICA2573|ICA2574|ICA3433|ICA3435|ICA3436|ICA3437)$/.test(id)) {
        assert.equal(breakdown[id], undefined, id);
        continue;
      }
      if (name === "Publicidade e Propaganda" && /^opt-ICA(0200|0201|2573|2574)$/.test(id)) {
        assert.equal(breakdown[id], undefined, id);
        continue;
      }
      if (name === "Teatro (Licenciatura)" && (id.startsWith("opt-") || /^(HLL0077|PB009[012]|PC0208)$/.test(id))) {
        assert.equal(breakdown[id], undefined, id);
        continue;
      }
      if (name.startsWith("Filosofia (") && /^opt-(ICA0201|ICA2573|ICA2574)$/.test(id)) {
        assert.equal(breakdown[id], undefined, id);
        continue;
      }
      if (name === "Administração (Diurno)" && id === "opt-ED0249") {
        assert.equal(breakdown[id], undefined, id);
        continue;
      }
      if (name === "Ciências Atuariais" && /^opt-(ED0115|ED0129|ED0187|ED0207|ED0245|ED0260|ED0423|ED0429|FNA0057)$/.test(id)) {
        assert.equal(breakdown[id], undefined, id);
        continue;
      }
      if (name === "Ciências Econômicas" && /^opt-(EE0022|FNA0055|FNA0056)$/.test(id)) {
        assert.equal(breakdown[id], undefined, id);
        continue;
      }
      if (name === "Medicina" && /^opt-(MF0001|MF0002|MF9930|MF9982|MF9983|MF9984|MF9989|MF9993|MF9994|SE0016|SF0006|SG0007|SG0350|SG0406)$/.test(id)) {
        assert.equal(breakdown[id], undefined, id);
        continue;
      }
      if (name === "Odontologia" && id === "opt-SJ0846" && !breakdown[id]) {
        assert.equal(total, 32);
        continue;
      }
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


test("Mecânica: extensão, etapas acadêmicas e equivalências do PPC", () => {
  const [, courses, electives, hours] = matrices[2];
  const rows = new Map(courses.map((row) => [row[0], row]));
  const list = new Map(electives.map((row) => [row[2], row]));
  assert.equal(courses.filter((row) => row[3] !== "continuous").length, 52);
  assert.equal(courses.filter((row) => row[3] !== "continuous").reduce((sum, row) => sum + hours[row[0]][2], 0), 280);
  assert.equal(rows.get("ac")[5], 64);
  assert.equal(rows.get("ucee")[5], 80);
  assert.equal(rows.get("ac")[5] + rows.get("ucee")[5] + 3200 + 256, 3600);
  assert.deepEqual(Array.from(rows.get("termo")[6]), ["calc2", "fis1"]);
  assert.deepEqual(Array.from(rows.get("fis3")[6]), ["fis2"]);
  assert.deepEqual(Array.from(hours["opt-monitoracao"]), [64, 0, 0, 0]);
  const plain = (value) => JSON.parse(JSON.stringify(value));
  assert.deepEqual(plain(rows.get("est")[6]), ["solidos2", "calor2", "fundicao"]);
  assert.deepEqual(plain(rows.get("pfc1")[6]), ["solidos2", "calor2", "fundicao"]);
  assert.deepEqual(plain(rows.get("pfc2")[6]), ["pfc1"]);
  assert.deepEqual(plain(list.get("fluidos2")[3]), ["fluidos1", "calc3"]);
  assert.deepEqual(plain(list.get("tribologia")[3]), ["qui", "estatica"]);
});

test("Computação: matriz 2024.1 e pré-requisito de estágio do manual", () => {
  const [, required, elective, hours] = matrices[0];
  const byId = new Map(required.map(row => [row[0], row]));
  const regular = required.filter(row => row[3] !== "continuous");
  assert.equal(byId.get("ed")[2], "Estruturas de Dados");
  assert.equal(byId.get("ac")[5], 136);
  assert.equal(byId.get("ext")[5], 264);
  assert.equal(regular.reduce((sum, row) => sum + hours[row[0]][2], 0), 96);
  assert.equal(required.reduce((sum, row) => sum + row[5], 0) + 512, 3600);
  assert.deepEqual(Array.from(byId.get("est")[6]), Array.from(regular.filter(row => row[3] <= 6), row => row[0]));
  assert.deepEqual(Array.from(byId.get("pfc1")[6]), ["pi4"]);
  assert.deepEqual(Array.from(byId.get("pfc2")[6]), ["pfc1"]);
  assert.ok(elective.filter(row => ["TI0189", "TI0190"].includes(row[2])).every(row => !row[3].length));
});

test("Elétrica: total oficial, correquisitos e horas de extensão", () => {
  const [, required, elective, hours] = matrices[3];
  const [, coreqs] = runInNewContext(source + "\n[electricalCourses,electricalCorequisites]");
  const byId = new Map(required.map(c => [c[0], c]));
  const regular = required.filter(c => c[3] !== "continuous");
  assert.equal(regular.length, 52);
  assert.equal(regular.reduce((sum,c) => sum + hours[c[0]][2], 0), 80);
  assert.equal(elective.reduce((sum,c) => sum + hours[`opt-${c[2]}`][2], 0), 88);
  assert.equal(byId.get("ucee")[5], 300);
  assert.equal(byId.get("ac")[5], 64);
  assert.equal(regular.reduce((sum,c) => sum + c[5], 0) + 300 + 64 + 576, 3788);
  assert.equal(Object.keys(coreqs).length, 12);
  const opts = new Map(elective.map((row) => [`opt-${row[2]}`, row[3]]));
  assert.equal(elective.filter((row) => row[3].length > 0).length, 35);
  assert.deepEqual(Array.from(coreqs["opt-labprotecao"]), ["opt-protecao"]);
  assert.deepEqual(Array.from(coreqs["opt-labind"]), ["ind"]);
  assert.deepEqual(Array.from(opts.get("opt-fontes")), ["circ2"]);
  assert.deepEqual(Array.from(opts.get("opt-projetos-renovaveis")), ["opt-fontes", "predial"]);
  assert.deepEqual(Array.from(hours.graf), [32, 32, 0, 0]);
  for (const [lab, subjects] of Object.entries(coreqs)) {
    for (const id of subjects) {
      if (byId.has(lab)) assert.equal(byId.get(lab)[3], byId.get(id)[3], lab);
      else assert.ok(byId.has(id) || opts.has(id), id);
      assert.ok(!(byId.get(lab)?.[6] ?? opts.get(lab)).includes(id), lab);
    }
  }
});

test("Alimentos: matriz de 2027.1, carga por semestre e extensão sem dupla contagem", () => {
  const [rows, courses] = runInNewContext(source + "\n[foodRegular, foodCourses]");
  const terms = [416, 384, 416, 432, 368, 352, 304, 192, 276, 64];
  for (const [i, hours] of terms.entries()) {
    assert.equal(courses.filter((row) => row[3] === i + 1).reduce((sum, row) => sum + row[5], 0), hours);
  }
  assert.equal(rows.filter((row) => row[2] !== "continuous").reduce((sum, row) => sum + row[3][2], 0), 176);
  assert.deepEqual(Array.from(rows.filter((row) => row[2] === "continuous"), (row) => [row[0], row[3].reduce((sum, h) => sum + h, 0)]), [
    ["ac", 120], ["ucee", 224],
  ]);
  assert.deepEqual(Array.from(rows.find(([id]) => id === "desenho")[3]), [32, 32, 0, 0]);
  assert.equal(courses.reduce((sum, row) => sum + row[5], 0) + 320, 3868);
});

test("Ambiental: cargas por semestre, extensão e correquisito do Quadro XI", () => {
  const [regular, coreqs] = runInNewContext(source + "\n[environmentalRegular, environmentalCorequisites]");
  const byId = new Map(regular.map(row => [row[0], row]));
  const totals = [352, 416, 384, 384, 384, 400, 432, 256, 240, 32];
  for (const [i, expected] of totals.entries()) {
    assert.equal(regular.filter(row => row[2] === i + 1).reduce((n, row) => n + row[3].reduce((a,b) => a + b, 0), 0), expected);
  }
  assert.equal(regular.filter(row => row[2] !== "continuous").reduce((n, row) => n + row[3][2], 0), 202);
  assert.equal(totals.reduce((n, h) => n + h, 0) + 64 + 176 + 256, 3776);
  assert.equal(byId.get("TD0552")[4][0], "TD0551");
  assert.equal(byId.get("TD0052")[4][0], "TD0046");
  assert.equal(coreqs.TH0236[0], "TH0235");
});

test("Civil: distribuição por semestre, extensão, estágio e correquisitos", () => {
  const [rows, coreqs] = runInNewContext(source + "\n[civilRegular,civilCorequisites]");
  const terms = [352, 320, 304, 288, 352, 368, 512, 336, 208, 16];
  for (const [i, h] of terms.entries())
    assert.equal(rows.filter(r => r[2] === i+1).reduce((a,r) => a+r[3].reduce((n,x) => n+x,0),0),h);
  const regular = rows.filter(r => r[2] !== "continuous");
  assert.equal(regular.reduce((n,r) => n+r[3][2],0),180);
  assert.equal(terms.reduce((a,h)=>a+h,0)+124+180+240,3600);
  const stage = rows.find(r => r[0] === "estagio-curricular-supervisionado");
  assert.deepEqual([...stage[4]].sort(), Array.from(regular.filter(r => r[2]===6), r => r[0]).sort());
  assert.equal(coreqs["eletrotecnica-residencial"][0],"laboratorio-de-eletrotecnica-residencial");
  assert.equal(coreqs["projeto-final-de-curso-1"][0],"projeto-integrador-3-desenvolvimento-de-projetos-multidisciplinares");
});

test("Energias Renováveis: matriz 2026.1, extensão e pré-requisitos de PFC", () => {
  const [regular, elective] = runInNewContext(source + "\n[renewableRegular,renewableElectives]");
  const rows = new Map(regular.map(row => [row[0], row]));
  assert.deepEqual(Array.from(regular.filter(row => row[2] === "continuous"), row => [row[0], row[3].reduce((a, b) => a + b)]), [
    ["EER0002", 64], ["EXT0052", 160],
  ]);
  assert.equal(regular.filter(row => row[2] !== "continuous").reduce((sum, row) => sum + row[3][2], 0), 200);
  assert.deepEqual(Array.from(rows.get("TE0423")[4]), ["TE0433", "TL0026", "TE0419", "TE0409", "TE0408"]);
  assert.equal(rows.get("TE0423")[2], 9);
  assert.deepEqual(Array.from(rows.get("TE0435")[4]), ["TE0404", "TE0430"]);
  assert.equal(elective.find(row => row[0] === "TH0179")[2], 96);
  assert.deepEqual(Array.from(elective.find(row => row[0] === "TH0179")[3]), [64, 32, 0, 0]);
  assert.equal(regular.reduce((sum, row) => sum + row[3].reduce((a, b) => a + b), 0) + 320, 3600);
});

test("Telecomunicações: extensão, alternativas, correquisitos e PFC", () => {
  const [, required, elective, hours] = matrices[8];
  const coreq = runInNewContext(source + "\ntelecomCorequisites");
  const req = (id) => required.find(([key]) => key === id)[6];
  assert.equal(required.length, 46);
  assert.deepEqual(JSON.parse(JSON.stringify(hours.EXT0043)), [0, 0, 368, 0]);
  assert.equal(hours.ECT0003.reduce((sum, value) => sum + value, 0), 48);
  assert.equal(required.filter((row) => Number.isInteger(row[3]) && row[3] < 10).length, 42);
  assert.equal(req("TI0212").length, 43);
  assert.ok(req("TI0212").includes("ECT0003"));
  assert.deepEqual(JSON.parse(JSON.stringify(coreq.TI0195)), ["TI0194"]);
  assert.equal(Object.keys(coreq).length, 5);
  const startup = elective.find((row) => row[2] === "TI0230");
  assert.deepEqual(JSON.parse(JSON.stringify(startup[3])), ["opt-TI0129", ["opt-TI0130", "opt-TI0121"]]);
});

test("Metalúrgica: matriz regular, extensão e quatro ênfases da UFC", () => {
  const [, required, elective, hours] = matrices[9];
  const tracks = runInNewContext(source + "\nmetallurgyTracks");
  const requirements = (id) => Array.from(required.find((r) => r[0] === id)[6]);
  const opts = new Map(elective.map((r) => [`opt-${r[2]}`, r]));
  assert.equal(required.length, 50);
  assert.equal(required.filter((r) => r[3] !== "continuous").reduce((sum, r) => sum + hours[r[0]][2], 0), 144);
  assert.deepEqual(Array.from(hours.EXT0020), [0, 0, 216, 0]);
  assert.deepEqual(requirements("TJ0105"), ["TJ0104"]);
  assert.deepEqual(requirements("TJ0043"), []);
  assert.deepEqual(Array.from(tracks, (t) => t.minimum), [256, 224, 256, 256]);
  assert.deepEqual(Array.from(tracks, (t) => t.ids.length), [7, 4, 10, 6]);
  assert.equal(new Set(tracks.flatMap((t) => t.ids)).size, 27);
  assert.ok(tracks.every((t) => t.ids.reduce((sum, id) => sum + opts.get(id)[1], 0) >= t.minimum));
  assert.ok(tracks.every((t) => !t.ids.includes("opt-TJ0090")));
  assert.deepEqual(Array.from(opts.get("opt-TJ0093")[3]), ["opt-TJ0090"]);
});

test("Engenharia Química: matriz regular, extensão e grupos optativos", () => {
  const [, required, electives, hours] = matrices[10];
  assert.equal(required.length, 53);
  const sum = (rows, index) => rows.reduce((total, row) => total + row[index], 0);
  assert.equal(sum(required.filter((c) => c[3] !== "continuous"), 5), 3008);
  assert.equal(sum(required.filter((c) => c[3] === "continuous"), 5), 448);
  assert.equal(required.reduce((total, row) => total + hours[row[0]][2], 0), 360);
  assert.equal(hours.TF0021[2], 16);
  assert.equal(hours.TF0023[2], 16);
  assert.equal(hours.TF0336[1], 160);
  assert.equal(hours.TF0337[1], 48);
  const groups = runInNewContext(source + "\nchemicalElectiveGroups");
  assert.equal(groups[0].minimum, 32);
  assert.equal(groups[0].ids.join(","), "opt-HLL0077,opt-LAB0026,opt-PC0353,opt-TL0002");
  assert.equal(sum(required, 5) + groups[0].minimum + 112, 3600);
});

test("Biotecnologia: oito semestres, estágio, TCC e horas de extensão", () => {
  const [, required, elective, hours] = matrices[11];
  const courses = Object.fromEntries(required.map((c) => [c[0], c]));
  assert.equal(required.length, 43);
  for (const [i, total] of [384, 384, 432, 416, 352, 288, 160, 224].entries()) {
    assert.equal(required.filter((c) => c[3] === i + 1).reduce((sum, c) => sum + c[5], 0), total);
  }
  assert.equal(courses.BTNC001[5], 96);
  assert.equal(courses.EXT0002[5], 326);
  assert.equal(required.reduce((sum, c) => sum + hours[c[0]][2], 0), 340);
  assert.equal(courses.CI0993[6].join(","), "CI0985,CH0929,CI0968,CI0990,CI0991,CI0992,CI1000");
  assert.equal(courses.CI0994[6].join(","), "CI0993");
  assert.equal(courses.CI0995[6].join(","), "CI0993");
  assert.equal(elective.find((c) => c[2] === "AJ0056")[3].join(","), "opt-AJ0055");
  assert.equal(hours["opt-CI1091"][2], 16);
  assert.ok(!elective.some((c) => c[2] === "AE0399"));
});

test("Ciência da Computação: extensão vale 64 h no grupo e 16 h nas optativas", () => {
  const [, required, elective, hours] = matrices[12];
  assert.equal(required.filter((c) => c[3] !== "continuous").reduce((sum, c) => sum + c[5], 0), 2144);
  assert.equal(required.length, 33);
  assert.equal(required.reduce((sum, c) => sum + c[5], 0) + 672, 3200);
  const ids = runInNewContext(source + "\ncsExtensionIds");
  assert.equal(ids.length, 9);
  for (const id of ids) assert.equal(hours[id].join(","), "16,0,64,0");
  assert.ok(!ids.includes("opt-TI0165"));
  assert.equal(hours["opt-TI0165"][2], 16);
  assert.equal(elective.find((c) => c[2] === "tcc")[1], 96);
  assert.equal(JSON.stringify(elective.find((c) => c[2] === "CK0410")[3]),
    JSON.stringify(["opt-CK0411", ["opt-CK0284", "opt-CK0266"]]));
});

test("Ciência de Dados: SIGAA 2024.1, ações e disciplinas de extensão separadas", () => {
  const [, required, elective, hours] = matrices[13];
  const choices = runInNewContext(source + "\ndataScienceExtensionIds");
  const rows = new Map(required.map((c) => [c[0], c]));
  assert.equal(required.length, 34);
  assert.equal(required.filter((c) => c[3] !== "continuous").reduce((sum, c) => sum + c[5], 0), 2080);
  assert.equal(rows.get("CC04781")[5], 64);
  assert.equal(rows.get("EXT0086")[5], 64);
  assert.equal(rows.get("gcee")[5], 256);
  assert.equal(required.reduce((sum, c) => sum + c[5], 0) + 736, 3200);
  assert.equal(rows.get("CB0442")[6].join(","), "CB0441");
  assert.equal(rows.get("CK0449")[6].join(","), "CK0446");
  assert.equal(choices.length, 8);
  for (const id of [...choices, "opt-CK0286", "opt-CK0287"]) {
    assert.equal(hours[id].join(","), "16,0,64,0");
  }
  assert.equal(elective.find((c) => c[2] === "CK0410")[3].join(","), "CK0441,opt-CK0411");
  assert.ok(!elective.some((c) => c[2] === "tcc"));
});

test("Ciências Biológicas (Bacharelado): matriz 2026.2 e horas sem dupla contagem", () => {
  const [, required, elective, hours] = matrices[14];
  const rows = new Map(required.map((row) => [row[0], row]));
  assert.equal(required.length, 31);
  assert.equal(required.filter((row) => row[3] !== "continuous").reduce((sum, row) => sum + hours[row[0]][2], 0), 134);
  assert.equal(rows.get("BIO0002")[5], 190);
  assert.equal(rows.get("EXT0104")[5], 186);
  assert.equal(rows.get("CH0016")[5] + rows.get("CH0017")[5], 360);
  assert.equal(rows.get("CH0018")[5], 32);
  assert.equal(required.reduce((sum, row) => sum + row[5], 0) + 736, 3200);
  assert.equal(rows.get("CH0012")[6].join(","), "CH0001,CH0875");
  assert.equal(elective.find((row) => row[2] === "CH0877")[3].join(","), "CH0858,CH0005,CH0888");
  assert.equal(elective.find((row) => row[2] === "CH0763")[3].join(","), "CH0009");
  assert.equal(hours["opt-CI1091"][2], 16);
  assert.ok(!elective.some((row) => /^(Micologia|Fundamentos de Química)$/.test(row[0])));
});

test("Ciências Biológicas (Licenciatura): extensão, dois grupos de AC e oito estágios docentes", () => {
  const [, required, elective, hours] = matrices[15];
  const rows = new Map(required.map((row) => [row[0], row]));
  assert.equal(required.length, 51);
  assert.equal(required.filter((row) => row[3] !== "continuous").reduce((sum, row) => sum + hours[row[0]][2], 0), 144);
  assert.equal(rows.get("BIO0003")[5], 80);
  assert.equal(rows.get("BIO0004")[5], 40);
  assert.equal(rows.get("EXT0105")[5], 196);
  for (let i = 0; i < 8; i++) {
    const row = rows.get("CH00" + (28 + i));
    assert.equal(row[3], i + 1);
    assert.equal(row[5], i < 4 ? 32 : 68);
  }
  assert.equal(rows.get("CH0041")[5] + rows.get("CH0042")[5], 32);
  assert.equal(required.reduce((sum, row) => sum + row[5], 0) + 128, 3388);
  assert.equal(rows.get("CH0012")[6].join(","), "CH0001,CH0875");
  assert.equal(elective.find((row) => row[2] === "CG0367")[3].join(","), "CH0003,CH0875,CH0006");
  assert.equal(elective.find((row) => row[2] === "CG0393")[3].join(","), "opt-CG0367");
  assert.equal(elective.find((row) => row[2] === "CH0027")[1], 48);
});

test("Estatística: duas opções completas de conclusão e 304 h de extensão", () => {
  const [, required, elective, hours] = matrices[16];
  const paths = runInNewContext(source + "\nstatsCompletionPaths");
  const ids = new Set(paths.flatMap((path) => path.ids));
  const rows = new Map(required.map((c) => [c[0], c]));
  const base = required.filter((c) => !ids.has(c[0]));
  assert.equal(base.length, 26);
  assert.equal(base.reduce((sum, row) => sum + row[5], 0), 2208);
  assert.equal(hours.CC0353[2]+hours.CC0356[2]+hours.EXT0013[2], 304);
  assert.equal(rows.get("EST0002")[5], 128);
  for (const { ids } of paths) {
    assert.equal(ids.reduce((sum, id) => sum + rows.get(id)[5], 0), 192);
    assert.equal(rows.get(ids[0])[6].join(","), "CC0293,CC0294");
    assert.equal(rows.get(ids[1])[6].join(","), ids[0]);
  }
  assert.equal(2208+192+608,3008);
  assert.ok(!elective.some((row) => ids.has(row[2])));
  assert.equal(elective.find((row) => row[2] === "CK0019")[3].join(","), "opt-CK0109");
});

test("Física (Bacharelado): versão 2024.1, cinco laboratórios e monografia", () => {
  const [, required, elective, hours] = matrices[17];
  const rows = new Map(required.map((row) => [row[0], row]));
  assert.equal(required.length, 32);
  assert.equal(required.filter((row) => row[3] !== "continuous").reduce((sum, row) => sum + hours[row[0]][1], 0), 240);
  assert.equal(rows.get("FISI0002")[5], 64);
  assert.equal(rows.get("EXT0034")[5], 320);
  assert.equal(rows.get("CD0367")[5], 64);
  assert.equal(rows.get("CD0367")[6].join(","), "CD0399");
  assert.equal(rows.get("CD0401")[6].join(","), "CD0389");
  assert.equal(elective.find((x) => x[2] === "CD0416")[3].join(","), "CD0390");
  assert.equal(elective.find((x) => x[2] === "CD0409")[3].join(","), "CD0386");
  assert.equal(required.reduce((sum, row) => sum + row[5], 0) + 512, 3200);
});

test("Física (Licenciatura): 331 h de extensão, 400 h de estágio e cinco correquisitos", () => {
  const [, required, elective, hours] = matrices[18];
  const rows = new Map(required.map((row) => [row[0], row]));
  const [coreq, ext] = runInNewContext(source + "\n[physicsLicCorequisites, physicsLicExtensionIds]");
  assert.equal(required.length, 41);
  assert.equal(rows.get("FISICA0002")[5], 195);
  assert.equal(rows.get("EXT0103")[5], 331);
  assert.equal(rows.get("CD0536")[5], 64);
  let sum = 0;
  for (let i = 0; i < 8; i++) {
    const row = rows.get("CD0" + (528+i));
    assert.equal(row[3], i+1);
    sum += row[5];
  }
  assert.equal(sum,400);
  assert.equal(Object.keys(coreq).length,5);
  assert.equal(coreq.CD0506[0],"CD0505");
  assert.equal(JSON.stringify(rows.get("CD0391")[6]), JSON.stringify([["CD0507","CB0535"]]));
  assert.equal(ext.length,4);
  for (const id of ext) assert.equal(hours[id].join(","),"4,0,60,0");
  assert.equal(elective.find((row) => row[2] === "CD0224")[3].join(","),"CD0526,CD0512");
  assert.equal(required.reduce((sum,row)=>sum+row[5],0)+192,3310);
});

test("Geografia (Bacharelado): matriz 2023.2, extensão e TCC anual", () => {
  const [, required, optatives, hours] = matrices[19];
  const rows = new Map(required.map((c) => [c[0], c]));
  assert.equal(required.length, 40);
  assert.equal(rows.get("CJ0122")[3],7);
  assert.equal(rows.get("CJ0122")[5],64);
  assert.equal(rows.get("CJ0126")[5],208);
  assert.equal(rows.get("GEOG0002")[5],96);
  assert.equal(rows.get("EXT0027")[5],208);
  assert.equal(required.filter((c) => c[3]!=="continuous").reduce((sum,c)=>sum+hours[c[0]][2],0),120);
  assert.equal(hours["opt-CJ0138"][2],16);
  assert.equal(rows.get("TC0703")[6].join(","),"CJ0060,CJ0065");
  assert.equal(optatives.find((c) => c[2]==="CJ0118")[3].join(","),"opt-CJ0117");
  assert.equal(required.reduce((sum,c)=>sum+c[5],0)+384,3264);
});

test("Geografia (Licenciatura): matriz 2024.1, extensão, estágios e TCC", () => {
  const [, required, optatives, hours] = matrices[20];
  const parts = (ids) => required.filter(([id]) => ids.includes(id)).reduce((n, c) => n + c[5], 0);
  assert.equal(parts(["CJ0077","CJ0119","CJ0120","CJ0121"]), 400);
  assert.equal(parts(["CJ0129","CJ0130"]), 96);
  assert.equal(required.filter((c) => c[3] !== "continuous").reduce((n, [id]) => n + hours[id][2], 0), 96);
  assert.deepEqual(Array.from(hours.CJ0113), [64, 0, 0, 0]);
  assert.deepEqual(Array.from(hours["opt-CJ0155"]), [24, 40, 0, 0]);
  assert.equal(hours.EXT0051[2], 224);
  assert.equal(hours.GEOG0002[1], 96);
  assert.equal(required.find((c) => c[0] === "CJ0133")[6].join(","), "CG0500,CJ0070");
  assert.deepEqual(Array.from(optatives.find((c) => c[2] === "CJ0158")[3]), []);
  assert.ok(optatives.some((c) => c[2] === "CJ0159"));
});

test("Geologia: Carga de extensão, TCC, estágio e sequência de optativas", () => {
  const [, required, optatives, hours] = matrices[21];
  const byId = new Map(required.map((c) => [c[0], c]));
  assert.equal(byId.size, 60);
  assert.equal(hours.EXT0040[2], 152);
  assert.equal(hours.GEOL0002[1], 64);
  assert.equal(hours.CG0615[1], 112);
  assert.equal(byId.get("CG0614")[5], 112);
  assert.equal(required.filter((c) => c[3] !== "continuous").reduce((n, [id]) => n + hours[id][2], 0), 256);
  assert.equal(optatives.find((c) => c[2] === "CG0499")[3].join(","), "opt-CG0590");
  assert.deepEqual(Array.from(hours["opt-CG0777"]), [48, 16, 0, 0]);
});

test("Matemática (Bacharelado): seis semestres de obrigatórias e extensão apenas por ações", () => {
  const [, required, optatives, hours] = matrices[22];
  const regular = required.filter((c) => c[3] !== "continuous");
  assert.equal(regular.length, 24);
  assert.equal(Math.max(...regular.map((c) => c[3])), 6);
  assert.equal(regular.reduce((sum, c) => sum + c[5], 0), 2016);
  assert.equal(regular.reduce((sum, [id]) => sum + hours[id][2], 0), 0);
  assert.equal(hours.EXT0041[2], 278);
  assert.equal(hours.MAT0002[1], 128);
  assert.equal(required.find((c) => c[0] === "CB0614")[6].join(","), "CB0613,CB0710");
  assert.equal(optatives.find((c) => c[2] === "CB0804")[3].join(","), "CB0613,CB0682");
});

test("Matemática (Licenciatura): estágios, extensão e horas das optativas", () => {
  const [, required, optatives, hours] = matrices[23];
  const regular = required.filter((c) => c[3] !== "continuous");
  assert.equal(regular.length, 30);
  assert.equal(regular.reduce((sum, c) => sum + c[5], 0), 2640);
  assert.equal(hours.EXT0049[2], 320);
  assert.equal(hours.MAT0003[1], 80);
  for (const id of ["CB0671", "CB0600"]) {
    const course = required.find((c) => c[0] === id);
    assert.equal(course[5], 200);
    assert.equal(course[6].join(","), "PB0090,PC0208");
  }
  assert.equal(optatives.find((c) => c[2] === "CB0621")[3].join(","), "opt-CB0620");
  assert.deepEqual(Array.from(hours["opt-PB0074"]), [32, 32, 0, 0]);
  assert.deepEqual(Array.from(hours["opt-IUV0005"]), [0, 0, 0, 64]);
});

test("Química (Bacharelado): estágio único, extensão manual e cargas do SIGAA", () => {
  const [, required, optatives, hours] = matrices[24];
  const regular = required.filter((c) => c[3] !== "continuous");
  assert.equal(regular.length, 35);
  assert.equal(regular.reduce((sum, c) => sum + c[5], 0), 2592);
  assert.equal(hours.EXT0133[2], 324);
  assert.equal(hours.QUI0003[1], 32);
  assert.equal(hours.CF0670[1], 160);
  assert.equal(required.find((c) => c[0] === "CF0670")[6].join(","), "CF0702,CF0658");
  assert.ok(!required.some((c) => /TCC|Monografia/.test(c[2])));
  assert.equal(optatives.find((c) => c[2] === "CI0912")[3].join(","), "CF0700");
  assert.deepEqual(Array.from(hours["opt-AJ0043"]), [32, 32, 0, 0]);
});

test("Química (Licenciatura): dois estágios, TCC e 320 h de ações de extensão", () => {
  const [, req, opts, hours] = matrices[25];
  const rows = new Map(req.map(row => [row[0], row]));
  const regular = req.filter(row => row[3] !== "continuous");
  assert.equal(regular.length, 39);
  assert.equal(regular.reduce((n, row) => n + row[5], 0), 2704);
  assert.deepEqual(Array.from(req.filter(row => row[3] === "continuous"), row => row[0]), ["QUI0002", "EXT0032"]);
  assert.deepEqual(Array.from(hours.EXT0032), [0, 0, 320, 0]);
  assert.equal(rows.get("CE0910")[5] + rows.get("CE0911")[5], 400);
  assert.deepEqual(Array.from(rows.get("CE0910")[6]), ["CE0904"]);
  assert.deepEqual(Array.from(rows.get("CE0911")[6]), ["CE0908"]);
  assert.deepEqual(Array.from(rows.get("CE0912")[6]), ["CE0910", "CE0908"]);
  assert.deepEqual(Array.from(opts.find(row => row[2] === "CF0658")[3]), ["CF0702", "CF0710"]);
  assert.ok(!opts.find(row => row[2] === "CF0704")[3].includes("opt-CF0704"));
});

test("Agronomia: horas-aula, alternativas de pré-requisito e extensão sem duplicar", () => {
  const [, req, opts, hours] = matrices[26];
  const rows = new Map(req.map(row => [row[0], row]));
  const elective = new Map(opts.map(row => [row[2], row]));
  assert.equal(req.filter(row => row[3] !== "continuous").length, 60);
  assert.equal(req.filter(row => row[3] !== "continuous").reduce((n, row) => n + hours[row[0]][2], 0), 336);
  assert.deepEqual(Array.from(req.filter(row => row[3] === "continuous"), row => row[0]), ["AGRN0005", "AGRN0006"]);
  assert.deepEqual(Array.from(hours.AGRN0006), [0, 0, 112, 0]);
  assert.equal(rows.get("AGRN0005")[5], 64);
  assert.deepEqual(Array.from(hours.AB0098), [16, 0, 32, 0]);
  assert.deepEqual(Array.from(hours.AK0100), [16, 0, 32, 0]);
  assert.deepEqual(JSON.parse(JSON.stringify(rows.get("AK0043")[6])), [["AK0006", "CI1999"]]);
  assert.deepEqual(JSON.parse(JSON.stringify(elective.get("AK0804")[3])), [["AK0043", "AC0556"]]);
  for (const [k, t, h] of [["AGRN0002",8,64],["AGRN0003",9,64],["AGRN0004",10,128]]) {
    assert.equal(rows.get(k)[3], t);
    assert.equal(hours[k][1], h);
  }
  assert.equal(rows.get("AGRN0007")[5] + rows.get("AGRN0008")[5], 64);
  assert.equal(req.reduce((n, row) => n + row[5], 656), 4480);
});

test("Economia Ecológica: sequência atual de campo, TCC e 320 h de extensão", () => {
  const [, required, elective, hours] = matrices[27];
  const rows = new Map(required.map(row => [row[0], row]));
  const field = ["AK0046", "AK0047", "AK0048", "AK0049", "AK0050"];
  field.forEach((k, i) => {
    assert.equal(rows.get(k)[3], i + 2);
    assert.deepEqual(Array.from(rows.get(k)[6]), [i ? field[i - 1] : "AI0271"]);
    assert.deepEqual(Array.from(hours[k]), [16, 0, 32, 0]);
  });
  assert.equal(field.reduce((n, k) => n + hours[k][2], hours.EXT0102[2]), 320);
  assert.deepEqual(Array.from(required.filter(row => row[3] === "continuous"), row => row[0]), ["CCA0011", "EXT0102"]);
  assert.equal(rows.get("CCA0011")[5], 192);
  assert.equal(rows.get("AK0039")[5], 128);
  assert.equal(rows.get("CCA0228")[5], 80);
  assert.deepEqual(Array.from(rows.get("CCA0228")[6]), ["AK0039"]);
  assert.equal(elective.find(row => row[2] === "CH0889")[1], 32);
  assert.equal(required.reduce((sum, row) => sum + row[5], 832), 3200);
});

test("Pesca: estágios, TCC e 360 h de ações de extensão independentes", () => {
  const [items, courses] = runInNewContext(source + "\n[fisheriesRequired, fisheriesCourses]");
  const byId = Object.fromEntries(items.map((row) => [row[0], row]));
  assert.deepEqual(Array.from(byId.AE0426[4]), ["AE0397"]);
  assert.deepEqual(Array.from(byId.AE0427[4]), ["AE0426"]);
  assert.deepEqual(Array.from(byId.AE0428[4]), ["AE0425"]);
  assert.equal(byId.AE0426[3][1] + byId.AE0427[3][1], 240);
  assert.equal(byId.EXT0098[3][2], 360);
  assert.equal(byId.AB0069[3][2], 0);
  assert.equal(courses.reduce((sum, row) => sum + row[5], 240), 3600);
});

test("Zootecnia: quatro estágios de 60 h, extensão e equivalências das optativas", () => {
  const [regular, electives] = runInNewContext(source + "\n[zootechnicsRequired, zootechnicsElectives]");
  const byId = Object.fromEntries(regular.map(row => [row[0], row]));
  const choices = Object.fromEntries(electives.map(row => [row[0], row]));
  const stages = ["ZOO0003", "ZOO0004", "ZOO0005", "ZOO0006"].map(id => [byId[id][2], byId[id][3][1]]);
  assert.deepEqual(stages, [[7, 60], [8, 60], [9, 60], [10, 60]]);
  assert.deepEqual(Array.from(byId.ZOO0007[3]), [32, 0, 0, 0]);
  assert.deepEqual(Array.from(byId.EXT0077[3]), [0, 0, 362, 0]);
  assert.deepEqual(Array.from(choices.AF0618[3]), [32, 16, 0, 0]);
  assert.deepEqual(Array.from(choices.AF0726[4]), ["AF0622"]);
  assert.deepEqual(Array.from(choices.AB0066[4]), ["AB0966"]);
  assert.deepEqual(Array.from(choices.AF0655[4]), ["opt-AF0742"]);
  assert.equal(regular.reduce((sum, row) => sum + row[3].reduce((a, b) => a + b, 0), 412), 3616);
});

test("Biblioteconomia: últimos componentes, correquisitos e 320 h de extensão", () => {
  const [rows, opts, coreqs] = runInNewContext(source + "\n[librarianshipRequired, librarianshipElectives, librarianshipCorequisites]");
  const earlier = Array.from(rows.filter(row => typeof row[2] === "number" && row[2] <= 7), row => row[0]).sort();
  const byId = Object.fromEntries(rows.map(row => [row[0], row]));
  for (const id of ["HJ0054","HJ0066","HJ0089"]) assert.deepEqual(Array.from(byId[id][4]).sort(), earlier);
  for (const id of ["HJ0066","HJ0089"]) assert.deepEqual(Array.from(coreqs[id]), ["HJ0054"]);
  assert.deepEqual(Array.from(byId.HJ0088[4]), ["HJ0078"]);
  assert.equal(byId.HJ0066[3][1], 288);
  assert.equal(byId.EXT0091[3][2], 104);
  assert.equal(rows.filter(row => row[2] !== "continuous").reduce((n,row) => n + row[3][2], 0), 216);
  assert.deepEqual(Array.from(opts.find(row => row[0] === "HJ0094")[3]), [30, 30, 4, 0]);
  assert.equal(rows.reduce((n,row) => n + row[3].reduce((a,b) => a+b, 0), 312), 3200);
});

test("Ciências Sociais bacharelado: grupos distintos, pesquisa orientada e extensão", () => {
  const [rows, optatives, groups] = runInNewContext(source + "\n[socialSciencesBscRequired, socialSciencesBscElectives, socialSciencesBscElectiveGroups]");
  const byId = Object.fromEntries(rows.map(row => [row[0], row]));
  assert.deepEqual(Array.from(byId.HD1067[4]), ["HD1066"]);
  assert.deepEqual(Array.from(byId.HD1020[4]), ["HD1067"]);
  assert.equal(byId.HD1066[3][1] + byId.HD1067[3][1], 192);
  assert.equal(byId.EXT0038[3][2], 264);
  assert.deepEqual(Array.from(groups, row => [row.minimum, row.ids.length]), [[256, 69], [128, 6]]);
  assert.equal(new Set(groups.flatMap(row => row.ids)).size, 75);
  assert.equal(optatives.find(row => row[0] === "estagio-profissional-supervisionado")[2], 120);
  assert.equal(rows.reduce((n,row) => n + row[3].reduce((a,b) => a+b, 0), 576), 2640);
});

test("Ciências Sociais licenciatura: 400 h de estágio, 400 h de PCC sem duplicação e grupo específico", () => {
  const [rows, opts, groups, pcc] = runInNewContext(source + "\n[socialSciencesLicRequired, socialSciencesLicElectives, socialSciencesLicElectiveGroups, socialSciencesLicPcc]");
  const byId = Object.fromEntries(rows.map(row => [row[0], row]));
  const stages = ["HD1017", "HD1018", "HD1019"].map(id => byId[id]);
  assert.deepEqual(Array.from(stages, row => [row[2], row[3][1], ...row[4]]), [[6,128], [7,128,"HD1017"], [8,144,"HD1018"]]);
  assert.deepEqual(Array.from(byId.HD1020[4]), ["HD1019"]);
  assert.equal(byId.HD1020[3][1], 160);
  assert.equal(byId.CSS0001[3][1], 128);
  assert.equal(byId.EXT0015[3][2], 320);
  assert.equal(Object.entries(pcc).filter(([id]) => !id.startsWith("opt-")).reduce((n,[,h]) => n+h, 0)+64, 400);
  assert.equal(groups[0].minimum, 128);
  assert.equal(groups[0].ids.length, 6);
  assert.deepEqual(Array.from(opts.find(row => row[0] === "HD1051")[3]), [56,8,0,0]);
  assert.deepEqual(Array.from(opts.find(row => row[0] === "HD0256")[3]), [64,0,0,0]);
  assert.equal(rows.reduce((n,row) => n + row[3].reduce((a,b) => a+b, 0), 448), 3200);
});

test("História: 2026.1 tem cinco estágios, dois TCCs e extensão sem contagem dupla", () => {
  const [rows, opts] = runInNewContext(source + "\n[historyRequired, historyElectives]");
  const byId = Object.fromEntries(rows.map(row => [row[0], row]));
  const stages = ["HI0169","HI0170","HI0171","HI0172","HI0173"].map(id => byId[id]);
  assert.deepEqual(Array.from(stages, row => [row[2], row[3][1], ...row[4]]), [[1,50],[2,50],[4,100],[6,100],[8,100]]);
  assert.deepEqual(Array.from(["HI0174","HI0175"], id => [byId[id][2], byId[id][3][1], ...byId[id][4]]), [[7,48],[8,48]]);
  assert.deepEqual(Array.from(byId.HI0104[4]), ["HI0056"]);
  assert.deepEqual(Array.from(byId.HI0124[4]), ["HI0122"]);
  assert.equal(byId.HI0176[3][1], 144);
  assert.equal(byId.EXT0028[3][2], 64);
  assert.equal(rows.filter(row => row[2] !== "continuous").reduce((n,row) => n+row[3][2], 0), 256);
  assert.deepEqual(Array.from(opts.find(row => row[0] === "HI0143")[3]), [8,24,0,0]);
  assert.equal(rows.reduce((n,row) => n + row[3].reduce((a,b) => a+b, 0), 320), 3200);
});

test("Letras Português: estágios, optativas e extensão sem contagem dupla", () => {
  const [rows, opts, stages] = runInNewContext(source + "\n[portugueseLettersRequired, portugueseLettersElectives, portugueseLettersStageIds]");
  const byId = Object.fromEntries(rows.map(row => [row[0], row]));
  const byOpt = Object.fromEntries(opts.map(row => [row[0], row]));
  assert.deepEqual(Array.from(stages, id => [byId[id][2], byId[id][3][1]]), [[5,96],[6,64],[7,64],[8,96],[8,96]]);
  assert.deepEqual(Array.from(byId.HB0037[4]), ["HB0001","HB0042","HB0044","HB0045"]);
  assert.deepEqual(Array.from(byId.HG0074[4]), ["HG0105","HG0106"]);
  assert.deepEqual(Array.from(byId.HG0075[4]), ["HG0074"]);
  assert.deepEqual(Array.from(byId.HB0881[4]), ["HB0009"]);
  assert.deepEqual(Array.from(byId.HC0012[4]), ["HC0011"]);
  assert.deepEqual(Array.from(byOpt.HB0789[4]), ["HB0043"]);
  assert.deepEqual(Array.from(byOpt.HB0885[4]), ["HB0053"]);
  assert.equal(byId.LPO0001[3][1], 100);
  assert.equal(byId.EXT0031[3][2], 188);
  assert.equal(rows.filter(row => row[2] !== "continuous").reduce((n,row) => n+row[3][2], 0), 136);
  assert.equal(rows.reduce((n,row) => n + row[3].reduce((a,b) => a+b, 0), 480), 3200);
  assert.equal(rows.filter(row => /Conclusão de Curso/i.test(row[1])).length, 0);
});

test("Letras Espanhol: seis estágios, extensão e TCC da licenciatura noturna", () => {
  const [rows, opts, stages] = runInNewContext(source + "\n[spanishLettersRequired, spanishLettersElectives, spanishLettersStages]");
  const byId = Object.fromEntries(rows.map(row => [row[0], row]));
  const opt = Object.fromEntries(opts.map(row => [row[0], row]));
  assert.equal(stages.length, 6);
  assert.equal(stages.reduce((n,id) => n + byId[id][3][1],0), 400);
  for (const id of stages) assert.deepEqual(Array.from(byId[id][4]), ["HC0941"]);
  for (const id of ["HC0898","HC0949"]) assert.deepEqual(Array.from(byId[id][4]), ["HC0935"]);
  assert.deepEqual(Array.from(byId.HC0935[4]), ["HC0934"]);
  assert.deepEqual(Array.from(byId.HC0934[4]), ["HC0927"]);
  assert.deepEqual(Array.from(opt.HC0860[4]), ["HC0923"]);
  assert.equal(byId.LESP0001[3][1], 200);
  assert.equal(byId.EXT0006[3][2], 324);
  assert.equal(rows.filter(row => row[2] !== "continuous").reduce((n,row) => n+row[3][2],0), 0);
  assert.equal(rows.reduce((n,row) => n+row[3].reduce((a,b) => a+b,0),320), 3228);
});

test("Letras Inglês: 400 h de estágio, 208 de extensão interna e grade sem TCC", () => {
  const [rows, opts, stages] = runInNewContext(source + "\n[englishLettersRequired, englishLettersElectives, englishLettersStages]");
  const byId = Object.fromEntries(rows.map(row => [row[0], row]));
  assert.deepEqual(Array.from(stages,id=>[byId[id][2],byId[id][3][1]]), [[5,100],[6,100],[7,100],[8,100]]);
  assert.deepEqual(Array.from(byId.HL0074[4]), ["HL0070"]);
  assert.deepEqual(Array.from(byId.HL0078[4]), ["HL0075"]);
  assert.deepEqual(Array.from(byId.HL0004[4]), ["HL0817"]);
  assert.equal(byId.EXT0046[3][2], 112);
  assert.equal(byId.LING0001[3][1], 200);
  assert.equal(rows.filter(row=>row[2]!=="continuous").reduce((n,row)=>n+row[3][2],0), 208);
  assert.equal(opts.find(row=>row[0]==="HL0081")[2], 32);
  assert.equal(opts.find(row=>row[0]==="HL0090")[3][2], 48);
  assert.equal(rows.filter(row=>/Conclusão de Curso/i.test(row[1])).length,0);
  assert.equal(rows.reduce((n,row)=>n+row[3].reduce((a,b)=>a+b,0),576),3208);
});

test("Letras Português e Alemão: seis estágios, extensão e optativas", () => {
  const [rows, opts, stages, notices] = runInNewContext(source + "\n[germanPortugueseRequired, germanPortugueseElectives, germanPortugueseStages, germanPortugueseNotices]");
  const byId = Object.fromEntries(rows.map(row => [row[0], row]));
  const opt = Object.fromEntries(opts.map(row => [row[0], row]));
  assert.deepEqual(Array.from(stages, id => [byId[id][2], byId[id][3][1]]), [[6,64],[6,32],[7,64],[9,96],[10,96],[10,96]]);
  assert.deepEqual(Array.from(byId.HC0983[4]), ["HC0978"]);
  assert.deepEqual(Array.from(byId.HC0991[4]), ["HC0990"]);
  assert.deepEqual(Array.from(byId.HG0075[4]), ["HG0074"]);
  assert.deepEqual(Array.from(opt.HC0183[4]), ["opt-HC0182"]);
  assert.deepEqual(Array.from(opt.HC0181[4]), ["opt-HC0169"]);
  assert.match(notices["opt-HG0122"], /outra estrutura/);
  assert.deepEqual(Array.from(opt.IUV0002[3]), [0,0,0,64]);
  assert.deepEqual(Array.from(rows.filter(row => row[2] === "continuous"), row => row[0]), ["LAL0002", "EXT0030"]);
  assert.equal(byId.EXT0030[3][2], 190);
  assert.equal(byId.LAL0002[3][1], 100);
  assert.equal(rows.filter(row=>row[2]!=="continuous").reduce((n,row)=>n+row[3][2],0), 196);
  assert.equal(rows.reduce((n,row)=>n+row[3].reduce((a,b)=>a+b,0),448),3842);
  assert.equal(rows.filter(row=>/Conclusão de Curso/i.test(row[1])).length,0);
});

test("Letras Português e Espanhol: 512 h de estágio, duas parcelas de extensão e cadeia de didática", () => {
  const [rows, opts, stages, notices] = runInNewContext(source + "\n[spanishPortugueseRequired, spanishPortugueseElectives, spanishPortugueseStages, spanishPortugueseNotices]");
  const byId = Object.fromEntries(rows.map(row => [row[0], row]));
  const opt = Object.fromEntries(opts.map(row => [row[0], row]));
  assert.deepEqual(Array.from(stages, id => [byId[id][2], byId[id][3][1]]), [[6,64],[7,64],[8,32],[9,96],[9,64],[10,96],[10,96]]);
  assert.deepEqual(Array.from(byId.HB0009[4]), ["HB0001","HB0042","HB0038","HB0045"]);
  assert.deepEqual(Array.from(byId.HC0239[4]), ["HC0929"]);
  assert.deepEqual(Array.from(byId.HC0240[4]), ["HC0929"]);
  assert.deepEqual(Array.from(byId.HC0241[4]), ["HC0929","HC0239","HC0240"]);
  assert.deepEqual(Array.from(opt.HC0243[4]), ["opt-HC0242"]);
  assert.match(notices["opt-HG0122"], /equivalências/);
  assert.deepEqual(Array.from(rows.filter(row => row[2] === "continuous"), row => row[0]), ["LES0002", "EXT0073"]);
  assert.equal(byId.EXT0073[3][2], 285);
  assert.equal(byId.LES0002[3][1], 100);
  assert.equal(rows.filter(row=>row[2]!=="continuous").reduce((n,row)=>n+row[3][2],0), 112);
  assert.equal(rows.reduce((n,row)=>n+row[3].reduce((a,b)=>a+b,0),448),3969);
  assert.equal(rows.filter(row=>/Conclusão de Curso/i.test(row[1])).length,0);
});

test("Letras Português e Francês: estágio, extensão e pré-requisitos da matriz 2024.1", () => {
  const [rows, opts, stages, notices] = runInNewContext(source + "\n[frenchPortugueseRequired, frenchPortugueseElectives, frenchPortugueseStages, frenchPortugueseNotices]");
  const byId = Object.fromEntries(rows.map(row => [row[0], row]));
  const opt = Object.fromEntries(opts.map(row => [row[0], row]));
  assert.deepEqual(Array.from(stages, id => [byId[id][2], byId[id][3][1]]), [[6,64],[6,32],[7,64],[9,96],[10,96],[10,96]]);
  assert.deepEqual(Array.from(byId.HC0216[4]), ["HC0214"]);
  assert.deepEqual(Array.from(byId.HC0222[4]), ["HC0216"]);
  assert.deepEqual(Array.from(byId.HC0226[4]), ["HC0222"]);
  assert.deepEqual(Array.from(byId.HB0009[4]), ["HB0001","HB0042","HB0044","HB0045"]);
  assert.deepEqual(Array.from(opt.HC0183[4]), ["opt-HC0182"]);
  assert.match(notices["opt-HG0122"], /equivalências/);
  assert.deepEqual(Array.from(opt.IUV0002[3]), [0,0,0,64]);
  assert.deepEqual(Array.from(rows.filter(row=>row[2]==="continuous"), row=>row[0]), ["LFR0002","EXT0039"]);
  assert.equal(byId.EXT0039[3][2], 195);
  assert.equal(byId.LFR0002[3][1], 100);
  assert.equal(rows.filter(row=>row[2]!=="continuous").reduce((n,row)=>n+row[3][2],0),190);
  assert.equal(rows.reduce((n,row)=>n+row[3].reduce((a,b)=>a+b,0),448),3847);
  assert.equal(rows.filter(row=>/Conclusão de Curso/i.test(row[1])).length,0);
});

test("Letras Português e Inglês: seis estágios, 394 h de extensão e nenhuma exigência de TCC", () => {
  const [rows, opts, stages, notices] = runInNewContext(source + "\n[englishPortugueseRequired, englishPortugueseElectives, englishPortugueseStages, englishPortugueseNotices]");
  const byId = Object.fromEntries(rows.map(row => [row[0], row]));
  const opt = Object.fromEntries(opts.map(row => [row[0], row]));
  assert.deepEqual(Array.from(stages, id => [byId[id][2], byId[id][3][1]]), [[6,64],[7,64],[9,96],[9,96],[10,96],[10,96]]);
  assert.deepEqual(Array.from(byId.HL0911[4]), []);
  assert.deepEqual(Array.from(byId.HL0912[4]), ["HL0911"]);
  assert.deepEqual(Array.from(byId.HL0069[4]), ["HL0030"]);
  assert.deepEqual(Array.from(byId.HL0004[4]), ["HL0817"]);
  assert.deepEqual(Array.from(opt.HC0260[4]), ["HC0012"]);
  assert.match(notices["opt-HG0122"], /equivalências/);
  assert.deepEqual(Array.from(rows.filter(row=>row[2]==="continuous"), row=>row[0]), ["LIN0002","EXT0092"]);
  assert.equal(byId.EXT0092[3][2], 186);
  assert.equal(byId.LIN0002[3][1], 100);
  assert.equal(rows.filter(row=>row[2]!=="continuous").reduce((n,row)=>n+row[3][2],0),208);
  assert.equal(rows.reduce((n,row)=>n+row[3].reduce((a,b)=>a+b,0),448),3934);
  assert.equal(rows.filter(row=>/Conclusão de Curso/i.test(row[1])).length,0);
});

test("Letras Português e Italiano: seis estágios, extensão sem duplicar e nenhum TCC", () => {
  const [rows, opts, stages, notices] = runInNewContext(source + "\n[italianPortugueseRequired, italianPortugueseElectives, italianPortugueseStages, italianPortugueseNotices]");
  const byId = Object.fromEntries(rows.map(row => [row[0], row]));
  const opt = Object.fromEntries(opts.map(row => [row[0], row]));
  assert.deepEqual(Array.from(stages, id => [byId[id][2], byId[id][3][1]]), [[6,64],[6,32],[7,64],[9,96],[10,96],[10,96]]);
  assert.deepEqual(Array.from(byId.HC0265[4]), ["HC0257"]);
  assert.deepEqual(Array.from(byId.HC0257[4]), ["HC0251"]);
  assert.deepEqual(Array.from(byId.HC0263[4]), ["HC0255","HC0256"]);
  assert.deepEqual(Array.from(byId.HG0074[4]), ["HG0105","HG0106"]);
  assert.deepEqual(Array.from(opt.HC0117[4]), ["HC0250"]);
  assert.match(notices["opt-HG0122"], /equivalências/);
  assert.deepEqual(Array.from(rows.filter(row=>row[2]==="continuous"), row=>row[0]), ["LIT0002","EXT0075"]);
  assert.equal(byId.EXT0075[3][2], 176);
  assert.equal(byId.LIT0002[3][1], 100);
  assert.equal(rows.filter(row=>row[2]!=="continuous").reduce((n,row)=>n+row[3][2],0),210);
  assert.equal(rows.reduce((n,row)=>n+row[3].reduce((a,b)=>a+b,0),448),3860);
  assert.equal(rows.filter(row=>/Conclusão de Curso/i.test(row[1])).length,0);
});

test("Letras Libras: práticas curriculares, seis estágios e 200 h complementares", () => {
  const [rows, opts, stages] = runInNewContext(source + "\n[librasRequired, librasElectives, librasStages]");
  const byId = Object.fromEntries(rows.map(row => [row[0], row]));
  assert.deepEqual(Array.from(stages, id => [byId[id][2], byId[id][3][1]]), [[6,64],[7,64],[8,64],[8,64],[9,96],[9,96]]);
  assert.deepEqual(Array.from(byId.HLL0042[4]), ["HLL0040"]);
  assert.deepEqual(Array.from(byId.HLL0043[4]), ["HLL0041"]);
  assert.deepEqual(Array.from(byId.HLL0035[4]), ["HLL0027","HLL0021"]);
  assert.equal(rows.filter(r=>r[2]!=="continuous" && !stages.includes(r[0])).reduce((n,r)=>n+r[3][1],0),400);
  assert.deepEqual(Array.from(rows.filter(r=>r[2]==="continuous"),r=>r[0]),["LLB0001"]);
  assert.equal(rows.reduce((n,r)=>n+r[3].reduce((x,y)=>x+y,0),288),2888);
  assert.equal(rows.filter(r=>/Conclusão de Curso/i.test(r[1])||r[3][2]>0).length,0);
  assert.equal(opts.filter(r=>!r[3]).length,25);
});

test("Cinema e Audiovisual: estágio, TCC e integralização da matriz 2024.1", () => {
  const [required, elective, hours] = runInNewContext(source + "\n[cinemaCourses, cinemaOptatives, cinemaHoursById]");
  const r = new Map(required.map(row => [row[0], row]));
  assert.equal(required.length, 22);
  assert.deepEqual(Array.from(r.get("ICA0520")[6]).sort(), Array.from(required.filter(row => row[3] === 1), row => row[0]).sort());
  assert.deepEqual(Array.from(r.get("ICA0152")[6]).sort(), Array.from(required.filter(row => row[3] <= 6), row => row[0]).sort());
  assert.deepEqual(Array.from(r.get("ICA0153")[6]), ["ICA0152"]);
  assert.deepEqual(Array.from(hours.ICA0152), [64, 0, 0, 0]);
  assert.deepEqual(Array.from(hours.ICA0153), [0, 192, 0, 0]);
  assert.deepEqual(Array.from(hours.EXT0033), [0, 0, 288, 0]);
  assert.deepEqual(Array.from(elective.find(row => row[2] === "ICA0167")[3]), ["opt-ICA0166"]);
  assert.equal(required.reduce((sum, row) => sum + row[5], 992), 2880);
});

test("Dança bacharelado: TCC, estágios optativos e 288 h de extensão sem duplicação", () => {
  const [required, elective, hours] = runInNewContext(source + "\n[danceBscCourses, danceBscOptatives, danceBscHoursById]");
  const rows = new Map(required.map(row => [row[0], row]));
  assert.deepEqual(Array.from(rows.get("ICA1297")[6]), ["ICA3418"]);
  assert.deepEqual(Array.from(rows.get("ICA3413")[6]), ["ICA3410"]);
  assert.equal(required.reduce((sum, row) => sum + hours[row[0]][2], 0), 288);
  assert.deepEqual(Array.from(hours.ICA3419), [0, 48, 48, 0]);
  assert.deepEqual(Array.from(hours.ICA3420), [0, 48, 48, 0]);
  assert.equal(rows.has("ICA3425") || rows.has("ICA3426"), false);
  for (const id of ["ICA3425", "ICA3426"]) assert.equal(elective.find(row => row[2] === id)[1], 96);
  assert.equal(required.reduce((sum, row) => sum + row[5], 768), 2880);
});

test("Design de Moda: TCC tem dois requisitos e o estágio é optativo", () => {
  const [required, elective, hours] = runInNewContext(source + "\n[fashionCourses, fashionOptatives, fashionHoursById]");
  const rows = new Map(required.map(row => [row[0], row]));
  assert.deepEqual(Array.from(rows.get("ICA0143")[6]), ["ICA0140", "ICA0087"]);
  assert.deepEqual(Array.from(hours.ICA0143), [32, 128, 0, 0]);
  assert.deepEqual(Array.from(hours.EXT0022), [0, 0, 304, 0]);
  assert.equal(rows.has("ICA0030"), false);
  assert.equal(elective.find(row => row[2] === "ICA0030")[1], 160);
  assert.deepEqual(Array.from(elective.find(row => row[2] === "ICA0503")[3]), ["ICA0077", "ICA0133"]);
  assert.equal(required.reduce((sum, row) => sum + row[5], 496), 2912);
});

test("Gastronomia: extensão separada, estágio obrigatório e sequência de cozinha", () => {
  const [required, elective, hours] = runInNewContext(source + "\n[gastronomyCourses, gastronomyOptatives, gastronomyHoursById]");
  const rows = new Map(required.map(row => [row[0], row]));
  assert.equal(rows.get("ICA3352")[3], 4);
  assert.deepEqual(Array.from(hours.ICA3352), [0, 320, 0, 0]);
  assert.deepEqual(Array.from(rows.get("ICA3366")[6]), ["ICA3364"]);
  assert.deepEqual(Array.from(rows.get("ICA3348")[6]), ["ICA3345"]);
  assert.deepEqual(Array.from(rows.get("ICA3345")[6]), ["ICA3379"]);
  assert.equal(required.reduce((sum, row) => sum + hours[row[0]][2], 0), 320);
  assert.deepEqual(Array.from(hours.EXT0012), [0, 0, 208, 0]);
  assert.equal(elective.some(row => row[2] === "EXT0012"), false);
  assert.deepEqual(Array.from(elective.find(row => row[2] === "ICA3375")[3]), ["ICA3359"]);
  assert.equal(hours["opt-AJ0039"], undefined);
  assert.equal(required.reduce((sum, row) => sum + row[5], 448), 3088);
});

test("Jornalismo: duas trilhas de TCC, dois estágios e extensão separada", () => {
  const [courses, electives, hours, paths] = runInNewContext(source + "\n[journalismCourses, journalismOptatives, journalismHoursById, journalismCompletionPaths]");
  const rows = new Map(courses.map(row => [row[0], row]));
  const ids = new Set(paths.flatMap(path => path.ids));
  assert.equal(ids.size, 6);
  assert.equal(courses.filter(row => !ids.has(row[0])).reduce((sum, row) => sum + row[5], 0), 2264);
  for (const { ids } of paths) {
    assert.deepEqual(Array.from(ids, id => rows.get(id)[5]), [64, 128, 180]);
    assert.deepEqual(Array.from(ids, id => rows.get(id)[6][0]), ["HDJ2111", ids[0], ids[1]]);
  }
  assert.deepEqual(Array.from(rows.get("HDJ1432")[6]), ["HDJ1424"]);
  assert.deepEqual(Array.from(hours.HDJ1424), [0, 100, 0, 0]);
  assert.deepEqual(Array.from(hours.EXT0078), [0, 0, 320, 0]);
  assert.equal(electives.some(row => row[2] === "ICA1413"), false);
  assert.deepEqual(Array.from(electives.find(row => row[2] === "ICA1470")[3]), ["HDJ1426"]);
});

test("Música: núcleos separados, estágios e extensão sem contagem dupla", () => {
  const [courses, opt, hours, groups, extensionIds] = runInNewContext(source + "\n[musicCourses, musicOptatives, musicHoursById, musicElectiveGroups, musicElectiveExtensionIds]");
  const rows = new Map(courses.map(row => [row[0], row]));
  assert.deepEqual(Array.from(groups, g => g.minimum), [76, 536]);
  assert.equal(new Set(groups.flatMap(g => g.ids)).size, 100);
  assert.ok(groups[1].ids.includes("opt-cantoliricoi"));
  assert.deepEqual(Array.from(hours["opt-cantoliricoi"]), [14, 40, 10, 0]);
  assert.ok(extensionIds.includes("opt-cantoliricoi"));
  assert.equal(rows.get("ICA3473")[3], 1);
  assert.deepEqual(Array.from(rows.get("ICA3497")[6]), ["ICA3493"]);
  assert.deepEqual(Array.from(rows.get("ICA3496")[6]), ["ICA3491","ICA3486"]);
  assert.deepEqual(Array.from(rows.get("ICA3501")[6]), []);
  assert.deepEqual(Array.from(hours.EXT0101), [0, 0, 200, 0]);
  assert.equal(courses.reduce((sum, r) => sum + hours[r[0]][2], 0), 320);
  assert.equal(opt.length, 100);
});

test("Publicidade: apenas uma trilha de TCC, estágio optativo e extensão separada", () => {
  const [courses, opt, hours, paths] = runInNewContext(source + "\n[advertisingCourses, advertisingOptatives, advertisingHoursById, advertisingCompletionPaths]");
  const rows = new Map(courses.map(row => [row[0], row]));
  const ids = new Set(paths.flatMap(path => path.ids));
  assert.equal(ids.size, 4);
  assert.equal(courses.filter(row => !ids.has(row[0])).reduce((sum, row) => sum + row[5], 0), 1934);
  for (const { ids } of paths) {
    assert.deepEqual(Array.from(ids, id => rows.get(id)[5]), [64, 160]);
    assert.deepEqual(Array.from(ids, id => rows.get(id)[6][0]), ["ICA0193", ids[0]]);
  }
  assert.deepEqual(Array.from(rows.get("ICA0190")[6]), ["ICA0189"]);
  assert.deepEqual(Array.from(hours.EXT0071), [0, 0, 270, 0]);
  assert.deepEqual(Array.from(hours.PUBL0002), [0, 64, 0, 0]);
  assert.equal(rows.has("ICA2114"), false);
  assert.deepEqual(Array.from(hours["opt-ICA2114"]), [0, 96, 0, 0]);
  assert.deepEqual(Array.from(opt.find(row => row[2] === "ICA1404")[3]), ["opt-ICA2030"]);
  assert.deepEqual(Array.from(hours["opt-ED0192"]), [25, 25, 0, 14]);
});

test("Teatro: uma linha de ênfase, estágios e extensão sem duplicação", () => {
  const [courses, hours, paths] = runInNewContext(source + "\n[theatreCourses, theatreHoursById, theatreCompletionPaths]");
  const rows = new Map(courses.map(row => [row[0], row]));
  const ids = new Set(paths.flatMap(path => path.ids));
  assert.equal(ids.size, 6);
  assert.equal(courses.filter(row => !ids.has(row[0])).reduce((sum, row) => sum + row[5], 0), 2867);
  assert.deepEqual(Array.from(["ICA3301","ICA3303","ICA3305","ICA3307"], id => rows.get(id)[5]), [96,96,96,112]);
  assert.deepEqual(Array.from(rows.get("ICA3307")[6]), ["ICA3301"]);
  for (const { ids: [a, b] } of paths) {
    assert.equal(rows.get(a)[6].length, 12);
    assert.deepEqual(Array.from(rows.get(b)[6]), [a]);
    assert.deepEqual(Array.from(hours[a]), [16,32,0,0]);
    assert.deepEqual(Array.from(hours[b]), [16,144,32,0]);
  }
  assert.deepEqual(Array.from(hours.EXT0008), [0,0,219,0]);
  assert.deepEqual(Array.from(hours.TEA0001), [0,200,0,0]);
  assert.equal(courses.filter(row => !ids.has(row[0])).reduce((sum, row) => sum + (hours[row[0]]?.[2] ?? 0), 0) + 32, 363);
});

test("Filosofia bacharelado: cadeia histórica, duas etapas de TCC e 320 h de extensão", () => {
  const [courses, opt, hours] = runInNewContext(source + "\n[philosophyBscCourses, philosophyBscOptatives, philosophyBscHoursById]");
  const rows = new Map(courses.map(row => [row[0], row]));
  assert.deepEqual(Array.from(rows.get("FC0922")[6]), ["FC0869"]);
  assert.deepEqual(Array.from(rows.get("FC0874")[6]), ["FC0872"]);
  assert.deepEqual(Array.from(["FC0872", "FC0874"], id => rows.get(id)[3]), [7,8]);
  assert.deepEqual(Array.from(hours.FC0870), [16,0,64,0]);
  assert.deepEqual(Array.from(hours.EXT0035), [0,0,64,0]);
  assert.deepEqual(Array.from(hours.FILS0002), [0,112,0,0]);
  assert.equal(courses.reduce((sum, row) => sum + hours[row[0]][2], 0), 320);
  assert.equal(courses.some(row => /estágio/i.test(row[2])), false);
  assert.equal(opt.filter(row => row[3].includes("FC0923")).length, 7);
  assert.equal(courses.reduce((sum, row) => sum + row[5], 1088), 2800);
});

test("Filosofia licenciatura: estágio e prática de ensino separados, TCC e extensão", () => {
  const [courses, opt, hours] = runInNewContext(source + "\n[philosophyLicCourses, philosophyLicOptatives, philosophyLicHoursById]");
  const rows = new Map(courses.map(row => [row[0], row]));
  for (const seq of [["FC0912","FC0915","FC0917","FC0920"],["FC0979","FC0980","FC0981","FC0982"]]) {
    assert.deepEqual(Array.from(seq, id => rows.get(id)[3]), [5,6,7,8]);
    assert.deepEqual(Array.from(seq, id => rows.get(id)[5]), [80,80,120,120]);
    assert.equal(seq.reduce((sum, id) => sum + hours[id][1], 0), 320);
  }
  assert.deepEqual(Array.from(rows.get("FC0918")[6]), ["FC0869"]);
  assert.deepEqual(Array.from(rows.get("FC0921")[6]), ["FC0918"]);
  assert.equal(rows.get("FC0921")[3], 9);
  assert.deepEqual(Array.from(hours.FILS0003), [0,80,0,0]);
  assert.deepEqual(Array.from(hours.EXT0035), [0,0,64,0]);
  assert.equal(courses.reduce((sum, row) => sum + hours[row[0]][2], 0), 320);
  assert.equal(opt.some(row => row[2] === "HLL0077"), false);
  assert.equal(courses.reduce((sum, row) => sum + row[5], 400), 3200);
});

test("Administração diurno: estágio, TCC e extensão", () => {
  const [courses, opts, hours] = runInNewContext(source + "\n[businessDayCourses, businessDayOptatives, businessDayHoursById]");
  const rows = new Map(courses.map(row => [row[0], row]));
  assert.deepEqual(Array.from(rows.get("ED0396")[6]), ["ED0115","ED0183","ED0185","ED0207"]);
  assert.deepEqual(Array.from(hours.ED0396), [20,60,0,0]);
  assert.deepEqual(Array.from(rows.get("ED0211")[6]), []);
  assert.equal(rows.get("ED0211")[3], 8);
  assert.deepEqual(Array.from(hours.ED0211), [32,96,0,0]);
  assert.deepEqual(Array.from(hours.EXT0097), [0,0,300,0]);
  assert.deepEqual(Array.from(hours["opt-ED0397"]), [20,32,0,12]);
  assert.deepEqual(Array.from(opts.find(row=>row[2]==="ED0428")[3]), ["ED0392"]);
  assert.equal(opts.filter(row=>row[2]==="ED0214").length, 1);
  assert.equal(courses.reduce((sum, row) => sum + row[5], 960), 3004);
});

test("Atuária: TCC em duas etapas, correquisito e estágio não obrigatório", () => {
  const [courses, opts, hours, coreq] = runInNewContext(source + "\n[actuarialCourses, actuarialOptatives, actuarialHoursById, actuarialCorequisites]");
  const rows = new Map(courses.map(row => [row[0], row]));
  assert.deepEqual(Array.from(rows.get("ED0259")[6]), ["ED0258"]);
  assert.deepEqual(Array.from([rows.get("ED0258")[3], rows.get("ED0259")[3]]), [7,8]);
  assert.deepEqual(Array.from(hours.ED0258), [36,36,0,0]);
  assert.deepEqual(Array.from(hours.ED0259), [0,72,0,0]);
  assert.deepEqual(Array.from(coreq.ED0142), ["ED0141"]);
  assert.deepEqual(Array.from(rows.get("ED0142")[6]), ["ED0171"]);
  assert.equal(rows.get("ED0142")[3], rows.get("ED0141")[3]);
  assert.deepEqual(Array.from(opts.find(row => row[2] === "ED0145")[3]), ["ED0242","ED0239"]);
  assert.equal(courses.some(row => /estágio/i.test(row[2])), false);
  assert.deepEqual(Array.from(hours.EXT0009), [0,0,300,0]);
  assert.equal(courses.reduce((sum, row) => sum + row[5], 704), 3000);
});

test("Contábeis: laboratório obrigatório, estágio optativo e TCC", () => {
  const [courses, opts, hours] = runInNewContext(source + "\n[accountingCourses, accountingOptatives, accountingHoursById]");
  const rows = new Map(courses.map(row => [row[0], row]));
  assert.deepEqual(Array.from(rows.get("EH0012")[6]), ["EH0037","EH0004"]);
  assert.deepEqual(Array.from(hours.EH0012), [0,64,0,0]);
  assert.equal(rows.has("EH0047"), false);
  const stage = opts.find(row => row[2] === "EH0047");
  assert.equal(stage[1], 64);
  assert.deepEqual(Array.from(stage[3]), ["EH0033"]);
  assert.deepEqual(Array.from(rows.get("EH0045")[6]), ["EH0038"]);
  assert.deepEqual(Array.from(rows.get("EH0038")[6]), ["EH0035"]);
  assert.equal(rows.get("EH0045")[3], 9);
  assert.deepEqual(Array.from(hours.EXT0016), [0,0,300,0]);
  assert.equal(courses.reduce((sum, row) => sum + row[5], 320), 3000);
});

test("Econômicas: extensão de 301 h, pesquisa e optativas com pré-requisitos", () => {
  const [courses, opts, hours] = runInNewContext(source + "\n[economicsCourses, economicsOptatives, economicsHoursById]");
  const rows = new Map(courses.map(row => [row[0], row]));
  assert.deepEqual(Array.from(rows.get("CEDN0004")[6]), ["EF0029"]);
  assert.equal(rows.get("CEDN0004")[5], 192);
  assert.equal(rows.get("CEDN0004")[3], 8);
  assert.deepEqual(Array.from(hours.EF0029), [48,16,0,0]);
  assert.deepEqual(Array.from(hours.EXT0061), [0,0,301,0]);
  assert.deepEqual(Array.from(hours["opt-IUV0005"]), [0,0,0,64]);
  assert.deepEqual(Array.from(opts.find(row => row[2] === "EE0044")[3]), ["EE0088","EE0091"]);
  assert.deepEqual(Array.from(opts.find(row => row[2] === "EF0009")[3]), ["EF0425","EE0101","EE0102"]);
  assert.equal(courses.some(row => /estágio/i.test(row[2])), false);
  assert.equal(courses.reduce((sum, row) => sum + row[5], 640), 3008);
});

test("Finanças: monografias, extensão e oferta atual", () => {
  const [courses, opts, hours] = runInNewContext(source + "\n[financeCourses, financeOptatives, financeHoursById]");
  const rows = new Map(courses.map(row => [row[0], row]));
  assert.deepEqual(Array.from(rows.get("FNA0034")[6]), ["FNA0004"]);
  assert.deepEqual(Array.from(rows.get("FNA0036")[6]), []);
  assert.deepEqual(Array.from(["FNA0034", "FNA0036"], id => rows.get(id)[5]), [128,192]);
  assert.deepEqual(Array.from(hours.EXT0089), [0,0,320,0]);
  assert.deepEqual(Array.from(hours.FNA0016), [0,248,0,0]);
  assert.deepEqual(Array.from(opts.find(row => row[2] === "FNA0074")[3]), ["FNA0070"]);
  assert.deepEqual(Array.from(hours["opt-FNA0056"]), [32,32,0,0]);
  assert.equal(courses.some(row => /estágio/i.test(row[2])), false);
  assert.equal(courses.reduce((sum, row) => sum + row[5], 448), 3000);
});

test("Secretariado Executivo: estágio, monografia e 244 h de extensão", () => {
  const [courses, opts, hours] = runInNewContext(source + "\n[secretariatCourses, secretariatOptatives, secretariatHoursById]");
  const rows = new Map(courses.map(row => [row[0], row]));
  assert.equal(rows.get("ED0237")[3], 6);
  assert.deepEqual(Array.from(rows.get("ED0237")[6]), ["ED0070","ED0068"]);
  assert.deepEqual(Array.from(hours.ED0237), [40,40,0,0]);
  assert.deepEqual(Array.from(rows.get("ED0226")[6]), ["ED0071","ED0224"]);
  assert.deepEqual(Array.from(hours.ED0226), [64,64,0,0]);
  assert.deepEqual(Array.from(hours.SEC0003), [0,60,0,0]);
  assert.deepEqual(Array.from(hours.EXT0072), [0,0,244,0]);
  assert.deepEqual(Array.from(hours["opt-ICA1474"]), [16,48,0,0]);
  assert.deepEqual(Array.from(hours["opt-IUV0005"]), [0,0,0,64]);
  assert.deepEqual(Array.from(opts.find(row => row[2] === "HC0010")[3]), ["opt-HC0005"]);
  assert.equal(courses.reduce((sum, row) => sum + row[5], 320), 2432);
});

test("Medicina: sete áreas de internato, dois recessos e extensão separada", () => {
  const [required, electives, rot, hours] = runInNewContext(source + "\n[medicineCourses, medicineOptatives, medicineRotationAreas, medicineHoursById]");
  const options = new Map(electives.map(row => ["opt-" + row[2], row]));
  const before = required.filter(row => typeof row[3] === "number" && row[3] <= 8);
  assert.equal(before.length, 55);
  assert.equal(before.reduce((sum, row) => sum + row[5], 0), 4116);
  assert.equal(before.reduce((sum, row) => sum + hours[row[0]][2], 0), 642);
  assert.equal(rot.length, 7);
  assert.equal(new Set(rot.flat()).size, 13);
  for (const a of rot) {
    assert.equal(options.get(a[0])[3].length, 55);
    if (a[1]) assert.equal(options.get(a[0])[1] - options.get(a[1])[1], 160);
  }
  assert.equal(rot.reduce((sum, a) => sum + options.get(a[0])[1], 0) - 320, 3680);
  assert.deepEqual(Array.from(hours.EXT0057), [0,0,160,0]);
  assert.deepEqual(Array.from(hours.EXT0058), [0,0,30,0]);
  assert.deepEqual(Array.from(options.get("opt-SG0394")[3]), ["SG0385","SG0386"]);
  assert.equal(required.reduce((sum, row) => sum + row[5], 3880), 8296);
});

test("Fisioterapia: carga de estágio única, três TCCs e extensão separada", () => {
  const [courses, opts, hours] = runInNewContext(source + "\n[physioCourses, physioOptatives, physioHoursById]");
  const rows = new Map(courses.map(row => [row[0], row]));
  assert.equal(rows.get("FIS0093")[3], 9);
  assert.equal(rows.get("FIS0093")[6].length, 12);
  assert.deepEqual(Array.from(hours.FIS0093), [0,896,0,0]);
  assert.deepEqual(Array.from(rows.get("FIS0075")[6]), ["FIS0072"]);
  assert.deepEqual(Array.from(rows.get("FIS0077")[6]), ["FIS0072"]);
  assert.deepEqual(Array.from(hours.EXT0095), [0,0,373,0]);
  assert.equal(courses.filter(r => r[3] !== "continuous").reduce((n,r) => n + hours[r[0]][2],0), 64);
  assert.deepEqual(Array.from(opts.find(row => row[2] === "FIS0081")[3]), ["FIS0058","FIS0059","FIS0060"]);
  assert.deepEqual(Array.from(hours["opt-FIS0043"]), [8,8,8,8]);
  assert.deepEqual(Array.from(hours["opt-FIS0085"]), [4,18,6,4]);
  assert.equal(courses.reduce((sum,row) => sum + row[5],128), 4357);
});

test("Farmácia: um estágio diferenciado, correquisitos e horas de extensão separadas", () => {
  const [courses, opts, hours, co, stages] = runInNewContext(source + "\n[pharmaCourses, pharmaOptatives, pharmaHoursById, pharmaCorequisites, pharmaFinalStageIds]");
  const rows = new Map(courses.map(row => [row[0], row]));
  assert.equal(stages.length, 6);
  assert.equal(opts.filter(row => row[1] === 416).length, 6);
  assert.deepEqual(Array.from(co.CE0003), ["CE0002"]);
  assert.deepEqual(Array.from(co.SI0018), ["SI0262"]);
  assert.deepEqual(Array.from(co.SI0007), ["SI0008","SI0009"]);
  assert.deepEqual(Array.from(rows.get("SI0022")[6]), ["SI0017"]);
  for (const id of stages) {
    const r = opts.find(row => "opt-" + row[2] === id);
    assert.equal(r[3].length, 59);
    assert.ok(r[3].includes("SI0013") && r[3].includes("SH0946"));
    assert.deepEqual(Array.from(hours[id]), [0,416,0,0]);
  }
  assert.deepEqual(Array.from(hours.EXT0070), [0,0,520,0]);
  assert.deepEqual(Array.from(hours.FMC0002), [0,56,0,0]);
  assert.deepEqual(Array.from(hours["opt-IUV0005"]), [0,0,0,64]);
  assert.equal(courses.reduce((sum,row) => sum + row[5],64 + 416), 5200);
});

test("Odontologia: sete estágios, extensão e dois TCCs", () => {
  const [courses, opts, hours, co] = runInNewContext(source + "\n[dentalCourses, dentalOptatives, dentalHoursById, dentalCorequisites]");
  const byId = new Map(courses.map(row => [row[0], row]));
  assert.equal(["SJ0015","SJ0019","SJ0834","SJ0023","SJ0025","SJ0026","SJ0838"].reduce((n,id) => n + byId.get(id)[5],0), 864);
  assert.deepEqual(Array.from(hours.SJ0838), [0,160,0,0]);
  assert.deepEqual(Array.from(hours.SJ0016), [32,112,16,0]);
  assert.deepEqual(Array.from(hours.SJ0022), [8,0,88,0]);
  assert.deepEqual(Array.from(hours.EXT0037), [0,0,142,0]);
  assert.deepEqual(Array.from(byId.get("SJ0028")[6]), ["SJ0024"]);
  assert.deepEqual(Array.from(co.SJ0007), ["SJ0005","SJ0006"]);
  assert.deepEqual(Array.from(co["opt-SG0004"]), ["SC0002"]);
  assert.deepEqual(Array.from(opts.find(x => x[2] === "SJ0030")[3]), ["SJ0006","SJ0010"]);
  assert.equal(courses.reduce((n,row) => n + row[5],64), 4326);
});

test("Enfermagem: internatos, extensão e atividades complementares", () => {
  const [rows, options, hours] = runInNewContext(source + "\n[nursingCourses, nursingOptatives, nursingHoursById]");
  const byId = new Map(rows.map(row => [row[0], row]));
  assert.equal(rows.filter(row => row[3] !== "continuous").length, 40);
  assert.equal(rows.reduce((n, row) => n + row[5], 128), 4480);
  assert.equal(rows.reduce((n, row) => n + hours[row[0]][2], 0), 458);
  assert.equal(rows.reduce((n, row) => n + hours[row[0]][3], 0), 44);
  assert.deepEqual(Array.from(hours.EXT0080), [0,0,32,0]);
  assert.deepEqual(Array.from(hours.SQ0222), [0,0,96,0]);
  assert.deepEqual(Array.from(hours.SQ0223), [0,0,160,0]);
  assert.deepEqual(Array.from(hours.SQ0220), [0,448,0,0]);
  assert.deepEqual(Array.from(hours.SQ0221), [0,448,0,0]);
  assert.equal(byId.get("SQ0221")[6].at(-1), "ENFR0001");
  assert.deepEqual(Array.from(byId.get("SQ0218")[6]), ["SQ0212"]);
  assert.deepEqual(Array.from(options.find(row => row[2] === "SQ0225")[3]), ["SG0362","SQ0209"]);
});

test("Ciências Ambientais: extensão, estágio e ordem do TCC", () => {
  const [rows, options, hours] = runInNewContext(source + "\n[environmentalScienceCourses, environmentalScienceOptatives, environmentalScienceHoursById]");
  const byId = new Map(rows.map(row => [row[0], row]));
  assert.equal(rows.filter(row => row[3] !== "continuous").length, 36);
  assert.equal(rows.reduce((n, row) => n + row[5], 352), 3200);
  assert.equal(rows.reduce((n, row) => n + hours[row[0]][2], 0), 320);
  assert.deepEqual(Array.from(hours.EXT0083), [0,0,272,0]);
  assert.deepEqual(Array.from(hours.LAB0096), [32,16,16,0]);
  assert.deepEqual(Array.from(hours.LAB0028), [96,96,0,0]);
  assert.deepEqual(Array.from(byId.get("LAB0049")[6]), ["LAB0048"]);
  assert.deepEqual(Array.from(options.find(row => row[2] === "LAB0063")[3]), ["LAB0051","LAB0052"]);
  assert.ok(!options.some(row => row[2] === "ICA1478"));
});

test("Oceanografia: embarque separado, estágio optativo e extensão", () => {
  const [rows, opts, hours] = runInNewContext(source + "\n[oceanCourses, oceanOptatives, oceanHoursById]");
  const byId = new Map(rows.map(row => [row[0], row]));
  assert.equal(rows.filter(row => row[3] !== "continuous").length, 36);
  assert.equal(rows.reduce((n,row) => n + row[5], 480), 3200);
  assert.equal(rows.reduce((n,row) => n + hours[row[0]][2],0), 320);
  assert.deepEqual(Array.from(hours.EXT0081), [0,0,184,0]);
  assert.deepEqual(Array.from(hours.VE0035), [0,100,0,0]);
  assert.deepEqual(Array.from(hours["opt-LAB0093"]), [0,64,0,0]);
  assert.deepEqual(Array.from(hours["opt-LAB0089"]), [36,16,6,6]);
  assert.deepEqual(Array.from(byId.get("LAB0086")[6]), ["VE0050"]);
  assert.deepEqual(Array.from(byId.get("LAB0073")[6]), ["VE0086"]);
  assert.deepEqual(Array.from(opts.filter(o => o[0].endsWith("Oceanografia IV")).map(o => o[1]).sort()), [32,64]);
});

test("Direito diurno: prática jurídica, monografia e catálogo por turno", () => {
  const [rows, opts, hours, unknown] = runInNewContext(source + "\n[lawDayCourses, lawDayOptatives, lawDayHoursById, lawDayUnverifiedElectives]");
  const byId = new Map(rows.map(row => [row[0], row]));
  assert.equal(rows.reduce((n,row) => n + row[5], 416), 3712);
  assert.deepEqual(Array.from(hours.DIR0001), [0,320,0,0]);
  assert.deepEqual(Array.from(hours.DD0137), [0,160,0,0]);
  assert.deepEqual(Array.from(hours.DD0138), [0,160,0,0]);
  assert.deepEqual(Array.from(byId.get("DD0138")[6]), ["DD0137"]);
  assert.deepEqual(Array.from(byId.get("DD0139")[6]), ["DD0135"]);
  assert.ok(!rows.some(row => row[0].startsWith("EXT")));
  assert.deepEqual(Array.from(opts.find(row => row[2]==="DB0114")[3]), ["DD0129","DD0132"]);
  assert.deepEqual(Array.from(hours["opt-PRG0005"]), [0,0,0,64]);
  assert.ok(unknown.includes("DD0161"));
});

test("Direito noturno: remove somente optativas exclusivas do Diurno", () => {
  const [day, night, hours, notices] = runInNewContext(
    source + "\n[lawDayOptatives, lawNightOptatives, lawNightHoursById, lawNightUnverifiedElectives]",
  );
  const nightIds = new Set(night.map(row => row[2]));
  assert.deepEqual(Array.from(day.filter(row => !nightIds.has(row[2])).map(row => row[2])).sort(), ["DB0112", "DD0161"]);
  assert.deepEqual(Array.from(night, row => row[2]), Array.from(day.filter(row => nightIds.has(row[2])), row => row[2]));
  for (const id of ["DB0112", "DD0161"]) {
    assert.ok(!Object.hasOwn(hours, "opt-" + id));
    assert.ok(!notices.includes(id));
    assert.ok(!night.some(row => row[3].includes("opt-" + id)));
  }
  assert.ok(nightIds.has("DB0120"));
});

test("Pedagogia diurna: estágios, extensão separada e TCC anual", () => {
  const [rows, opts, hours] = runInNewContext(source + "\n[pedagogyDayCourses, pedagogyDayOptatives, pedagogyDayHoursById]");
  const byId = new Map(rows.map(row => [row[0], row]));
  const stages = rows.filter(row => row[2].startsWith("Estágio Integrador"));
  assert.equal(stages.length, 7);
  assert.equal(stages.reduce((sum, row) => sum + row[5], 0), 400);
  assert.equal(rows.reduce((sum, row) => sum + row[5], 512), 3200);
  assert.deepEqual(Array.from(hours.PEDDN0003), [0,64,0,0]);
  assert.deepEqual(Array.from(hours.EXT0125), [0,0,320,0]);
  assert.deepEqual(Array.from(hours.PD0139), [32,32,0,0]);
  assert.deepEqual(Array.from(hours["opt-PD0168"]), [32,32,0,0]);
  assert.equal(byId.get("TCC0004")[3], 7);
  assert.deepEqual(Array.from(byId.get("TCC0004")[6]), ["PB0212"]);
  assert.deepEqual(Array.from(byId.get("PD1047")[6]), ["PC0141","PC0142","PC0143","PC0144","PC0145"]);
  assert.equal(opts.filter(row => row[1] === 64).length, 63);
});

test("Pedagogia noturna: diferenças de pré-requisitos, semestre e catálogo", () => {
  const [rows, opts, day] = runInNewContext(source + "\n[pedagogyNightCourses, pedagogyNightOptatives, pedagogyDayOptatives]");
  const byId = new Map(rows.map(row => [row[0], row]));
  assert.deepEqual(Array.from(byId.get("PC0166")[6]), ["PB0186"]);
  assert.deepEqual(Array.from(byId.get("PC0139")[6]), ["PC0166"]);
  assert.deepEqual(Array.from(byId.get("PD0143")[6]), ["PD0187"]);
  assert.deepEqual(Array.from(byId.get("PD0145")[6]), ["PD0187", "PD0144"]);
  assert.deepEqual(Array.from(byId.get("TCC0004")[6]), ["PB0212"]);
  assert.equal(byId.get("TCC0004")[3], 9);
  assert.equal(rows.reduce((n, row) => n + row[5], 512), 3200);
  const nightIds = new Set(opts.map(row => row[2]));
  const dayIds = new Set(day.map(row => row[2]));
  assert.deepEqual(Array.from(nightIds).filter(id => !dayIds.has(id)), ["PB0203","PC0148","PC0149","PD0149","PD0150","PD0151","PD0162","PD0174"]);
  assert.deepEqual(Array.from(dayIds).filter(id => !nightIds.has(id)), ["PB0197","PB0199","PD0152","PD0153","PD0155","PD0158"]);
});

test("Educação Física ABI: etapa comum de quatro semestres e 1.696 h", () => {
  const [rows, hours] = runInNewContext(source + "\n[physicalAbiCourses, physicalAbiHoursById]");
  const semester = n => rows.filter(row => row[3] === n).reduce((acc, row) => acc + row[5], 0);
  assert.deepEqual([1,2,3,4].map(semester), [416,416,448,416]);
  assert.equal(rows.length, 32);
  assert.equal(rows.reduce((n, row) => n + row[6].length, 0), 8);
  assert.deepEqual(Array.from(hours.IEF0323), [52,12,0,0]);
  assert.deepEqual(Array.from(hours.IEF0334), [10,22,0,0]);
  assert.deepEqual(Array.from(rows.find(row => row[0] === "IEF0349")[6]), ["IEF0346"]);
});

test("SMD diurno: 4 + 3 eletivas, três extensões e TCC no oitavo", () => {
  const [rows, opts, hours, groups] = runInNewContext(source + "\n[smdDayCourses, smdDayOptatives, smdDayHoursById, smdDayGroups]");
  const cfg = new Map(rows.map(row => [row[0], row]));
  assert.deepEqual(Array.from(groups, g => [g.ids.length, g.minimum]), [[6,256],[4,192],[7,192]]);
  assert.equal(1216 - groups.reduce((sum, g) => sum + g.minimum, 0), 576);
  assert.equal(rows.reduce((sum, row) => sum + hours[row[0]][2], 0) + 48, 288);
  assert.equal(new Set(groups.flatMap(g => g.ids)).size, 17);
  assert.ok(groups[2].ids.every(id => hours[id][2] === 16 && hours[id].reduce((a,b) => a+b,0) === 64));
  assert.equal(cfg.get("SMD0111")[3], 7);
  assert.equal(cfg.get("SMD0077")[3], 8);
  assert.deepEqual(Array.from(cfg.get("SMD0077")[6]), ["SMD0111"]);
  assert.equal(JSON.stringify(opts.find(row => row[2] === "SMD0050")[3]), '[["opt-SMD0017","opt-SMD0037"]]');
});

test("SMD noturno: catálogo compartilhado, períodos de TCC próprios", () => {
  const [day, night] = runInNewContext(source + "\n[smdDayCourses, smdNightCourses]");
  const byId = new Map(day.map(row => [row[0], row]));
  assert.deepEqual(Array.from(night.filter(row => row[3] !== byId.get(row[0])[3]), row => [row[0], row[3]]),
    [["SMD0111",8],["SMD0077",9]]);
  assert.deepEqual(Array.from(night.find(row => row[0] === "SMD0077")[6]), ["SMD0111"]);
  assert.ok(night.every(row => JSON.stringify(row.slice(4)) === JSON.stringify(byId.get(row[0]).slice(4))));
});

test("Dança licenciatura: oito estágios de 50 h, extensão e TCC", () => {
  const [rows, opts, hours] = runInNewContext(source + "\n[danceLicCourses,danceLicOptatives,danceLicHoursById]");
  const stages = rows.filter(row => row[2].startsWith("Estágio"));
  const byId = new Map(rows.map(row => [row[0],row]));
  assert.equal(stages.length, 8);
  assert.ok(stages.every(row => row[5] === 50));
  assert.deepEqual(Array.from(stages, row => row[3]), [1,2,3,4,5,6,7,8]);
  assert.deepEqual(Array.from(byId.get("ICA3587")[6]), ["ICA3423"]);
  assert.deepEqual(Array.from(byId.get("ICA3593")[6]), ["ICA3591"]);
  assert.deepEqual(Array.from(byId.get("ICA1297")[6]), ["ICA3418"]);
  assert.equal(rows.reduce((sum,row) => sum+hours[row[0]][2],0), 320);
  assert.equal(rows.reduce((sum,row) => sum+row[5],704), 3200);
  assert.ok(opts.some(row => row[2]==="ICA0406"));
  assert.ok(!rows.some(row => /^PB009[012]$/.test(row[0])));
});
