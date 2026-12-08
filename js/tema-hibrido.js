(() => {
  const key = "ufcPlanner:appearance";
  const root = document.documentElement;
  const url = new URL(location.href);
  const asked = url.searchParams.get("tema");
  let active = false;
  try { active = ["hibrido", "zine"].includes(localStorage.getItem(key)); } catch {}

  function update(next, persist) {
    active = next;
    if (active) root.dataset.uiTheme = "hibrido";
    else delete root.dataset.uiTheme;
    if (persist) {
      try { localStorage.setItem(key, active ? "hibrido" : "classico"); } catch {}
    }
  }

  if (["hibrido", "zine", "classico"].includes(asked)) {
    update(asked !== "classico", true);
    url.searchParams.delete("tema");
    try { history.replaceState(history.state, "", url); } catch {}
  } else {
    update(active, false);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector("#theme-switch");
    const label = button.querySelector(".theme-switch-label");
    function refresh() {
      label.textContent = active ? "Voltar ao clássico" : "Testar o visual híbrido";
    }
    refresh();
    button.hidden = false;
    button.addEventListener("click", (event) => {
      update(!active, true);
      refresh();
      if (active) {
        button.scrollIntoView({ block: "start" });
      } else if (event.detail === 0) {
        document.querySelector("#planner:not([hidden]) h1, #course-home:not([hidden]) h1")?.focus();
      }
    });
  }, { once: true });
})();
