(() => {
  const catalog = [
    {
      id: "computacao",
      name: "Engenharia de Computação",
      version: "Matriz curricular",
      courses: computingCourses,
      optatives: computingOptatives,
      // Keep the original keys so existing plans open without migration.
      storagePrefix: "ecUfc",
      freeHours: 192,
    },
    {
      id: "producao",
      name: "Engenharia de Produção",
      version: "Matriz 2023.1",
      courses: productionCourses,
      optatives: productionOptatives,
      storagePrefix: "ufcPlanner:producao:2023.1:",
      freeHours: 128,
      source: "https://producao.ufc.br/pt/graduacao/estrutura-curricular/",
    },
  ];
  const preferenceKey = "ufcPlanner:preferredCourse";
  const get = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
  let preferred = catalog.find((c) => c.id === get(preferenceKey));
  // Recognize returning Computação users even if they haven't used the new menu.
  if (!preferred && get("ecUfcSemesterCount") !== null) preferred = catalog[0];

  function prefer(course) {
    preferred = course;
    try { localStorage.setItem(preferenceKey, course.id); } catch {}
  }
  const selected = catalog.find((c) => c.id === new URLSearchParams(location.search).get("curso"));
  const home = document.querySelector("#course-home");
  const planner = document.querySelector("#planner");

  function card(course) {
    const link = document.createElement("a");
    link.className = "course-choice";
    link.dataset.theme = course.id;
    link.href = `?curso=${encodeURIComponent(course.id)}`;
    const meta = document.createElement("small");
    meta.textContent = `Campus do Pici · ${course.version}`;
    const title = document.createElement("strong");
    title.textContent = course.name;
    const action = document.createElement("span");
    action.textContent = "Abrir grade →";
    link.append(meta, title, action);
    link.addEventListener("click", () => { if (!preferred) prefer(course); });
    return link;
  }

  if (!selected) {
    if (preferred) {
      document.querySelector("#current-course").hidden = false;
      document.querySelector("#current-card").append(card(preferred));
    }
    document.querySelector("#explore-cards").append(
      ...catalog.filter((c) => c !== preferred).map(card),
    );
    home.hidden = false;
  } else {
    if (!preferred) prefer(selected);
    document.title = `Grade Interativa · ${selected.name} UFC`;
    document.querySelector("#planner-banner").dataset.theme = selected.id;
    document.querySelector("#planner-title").textContent = `${selected.name} - Matriz Curricular`;
    if (selected.source) {
      document.querySelector("#planner-eyebrow").textContent = `UFC · Fortaleza · ${selected.version}`;
      const source = document.createElement("a");
      source.href = selected.source;
      source.textContent = "matriz curricular da UFC (2023.1)";
      document.querySelector(".foot").replaceChildren(
        "Fonte: ", source, ". A matriz prevê 3.696 h para integralização, incluindo 320 h de optativas.",
      );
    }
    const pinButton = document.querySelector("#pin-course");
    const pinnedLabel = document.querySelector("#pinned-label");
    relabel();
    pinButton.addEventListener("click", () => {
      prefer(selected);
      relabel();
      pinnedLabel.focus();
    });
    function relabel() {
      pinButton.hidden = preferred === selected;
      pinnedLabel.hidden = preferred !== selected;
      pinnedLabel.tabIndex = -1;
    }
    planner.hidden = false;
    initPlanner(selected);
  }
})();
