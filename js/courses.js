(() => {
  const catalog = [
    {
      id: "computacao",
      name: "Engenharia de Computação",
      location: "Fortaleza",
      courses: computingCourses,
      hoursById: computingHoursById,
      hoursFromOlderMatrix: computingHoursFromOlderMatrix,
      optatives: computingOptatives,
      legacyOptatives: computingLegacyOptatives,
      // Keep the original keys so existing plans open without migration.
      storagePrefix: "ecUfc",
      totalMinimum: 3600,
      electiveMinimum: 512,
      freeHours: 128,
    },
    {
      id: "producao",
      name: "Engenharia de Produção",
      location: "Fortaleza",
      courses: productionCourses,
      hoursById: productionHoursById,
      optatives: productionOptatives,
      legacyOptatives: productionLegacyOptatives,
      storagePrefix: "ufcPlanner:producao:2023.1:",
      totalMinimum: 3696,
      electiveMinimum: 320,
      freeHours: 128,
      source: "https://producao.ufc.br/pt/graduacao/estrutura-curricular/",
      sourceNote: " A matriz prevê 3.696 h para integralização, incluindo 320 h de optativas.",
    },
  ];
  const preferenceKey = "ufcPlanner:preferredCourse";
  const promptKey = "ufcPlanner:coursePrompt";
  const get = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
  const set = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
  const startedCourseChoice = get(promptKey) !== null;
  let preferred = catalog.find((c) => c.id === get(preferenceKey));
  // Recognize returning Computação users even if they haven't used the new menu.
  if (!preferred && !startedCourseChoice && (get("ecUfcPlanV1") !== null || get("ecUfcSemesterCount") !== null)) preferred = catalog[0];

  function prefer(course) {
    preferred = course;
    set(preferenceKey, course.id);
  }
  const selected = catalog.find((c) => c.id === new URLSearchParams(location.search).get("curso"));
  const home = document.querySelector("#course-home");
  const planner = document.querySelector("#planner");

  function card(course) {
    const link = document.createElement("a");
    link.className = "course-choice";
    link.dataset.theme = course.id;
    link.href = `?curso=${encodeURIComponent(course.id)}`;
    if (course.location) {
      const meta = document.createElement("small");
      meta.textContent = course.location;
      link.append(meta);
    }
    const title = document.createElement("strong");
    title.textContent = course.name;
    const action = document.createElement("span");
    action.textContent = "Abrir grade →";
    link.append(title, action);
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
    document.title = `Grade Interativa · ${selected.name} UFC`;
    document.querySelector("#planner-banner").dataset.theme = selected.id;
    document.querySelector("#planner-title").textContent = `${selected.name} - Matriz Curricular`;
    document.querySelector("#planner-eyebrow").textContent = selected.location ? `UFC · ${selected.location}` : "UFC";
    if (selected.source) {
      const source = document.createElement("a");
      source.href = selected.source;
      source.textContent = "matriz curricular da UFC";
      document.querySelector(".foot").replaceChildren(
        "Fonte: ", source, ".", selected.sourceNote ?? "",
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
    const declinedKey = `${promptKey}:declined:${selected.id}`;
    if (!preferred && get(declinedKey) === null) {
      // Mark an unanswered first visit before rendering creates the old planner keys.
      set(promptKey, "started");
      const dialog = document.querySelector("#course-prompt");
      document.querySelector("#course-prompt-title").textContent =
        `Seu curso é ${selected.name}?`;
      function answer(yes) {
        if (yes) prefer(selected);
        else set(declinedKey, "true");
        relabel();
      }
      dialog.addEventListener("submit", (event) => answer(event.submitter?.value === "yes"));
      dialog.addEventListener("cancel", (event) => {
        event.preventDefault();
        answer(false);
        dialog.close("no");
      });
      dialog.addEventListener("close", () => {
        (preferred === selected ? pinnedLabel : pinButton).focus();
      }, { once: true });
      dialog.showModal();
    }
    initPlanner(selected);
  }
})();
