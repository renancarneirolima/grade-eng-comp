(() => {
  const key = "ufcPlanner:appearance";
  const root = document.documentElement;
  const url = new URL(location.href);
  const asked = url.searchParams.get("tema");
  let active = false;
  try { active = localStorage.getItem(key) === "zine"; } catch {}

  function update(next, persist) {
    active = next;
    if (active) root.dataset.uiTheme = "zine";
    else delete root.dataset.uiTheme;
    if (persist) {
      try { localStorage.setItem(key, active ? "zine" : "classico"); } catch {}
    }
  }

  if (asked === "zine" || asked === "classico") {
    update(asked === "zine", true);
    url.searchParams.delete("tema");
    try { history.replaceState(history.state, "", url); } catch {}
  } else {
    update(active, false);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector("#theme-switch");
    const label = button.querySelector(".theme-switch-label");
    function refresh() {
      label.textContent = active ? "Voltar ao clássico" : "Testar o modo Zine";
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
