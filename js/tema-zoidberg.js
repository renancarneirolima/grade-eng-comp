(() => {
  const key = "ufcPlanner:appearance";
  const root = document.documentElement;
  const url = new URL(location.href);
  const asked = url.searchParams.get("tema");
  let active = false;
  try { active = localStorage.getItem(key) === "zoidberg"; } catch {}
  function setTheme(next, save = false) {
    active = next;
    if (active) root.dataset.uiTheme = "zoidberg";
    else delete root.dataset.uiTheme;
    if (save) {
      try { localStorage.setItem(key, active ? "zoidberg" : "classico"); } catch {}
    }
  }
  if (asked === "zoidberg" || asked === "classico") {
    setTheme(asked === "zoidberg", true);
    url.searchParams.delete("tema");
    try { history.replaceState(history.state, "", url); } catch {}
  } else {
    setTheme(active);
  }
  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector("#theme-switch");
    const label = button.querySelector(".theme-switch-label");
    function refresh() {
      label.textContent = active ? "Voltar ao visual clássico" : "Testar o tema Zoidberg";
    }
    refresh();
    button.hidden = false;
    button.addEventListener("click", (event) => {
      setTheme(!active, true);
      refresh();
      if (!active && event.detail === 0) {
        // The control returns to the footer in classic mode. Keep it in view for keyboard users.
        button.scrollIntoView({ block: "nearest" });
      }
    });
  }, { once: true });
})();
