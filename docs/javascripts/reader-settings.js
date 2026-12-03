/* Tilgjengelighetsinnstillinger for T-matte. */
(() => {
  "use strict";

  const KEY = "tmatte-reader-settings-v1";
  const defaults = { font: "standard", size: "normal", spacing: "normal", width: "normal", theme: "light", focus: false };
  const options = {
    font: [["standard","Standard"],["atkinson","Atkinson Hyperlegible"]],
    size: [["small","Liten"],["normal","Normal"],["large","Stor"],["xlarge","Ekstra stor"]],
    spacing: [["compact","Kompakt"],["normal","Normal"],["relaxed","Luftig"]],
    width: [["narrow","Smal"],["normal","Normal"],["wide","Bred"]],
    theme: [["light","Lys"],["dark","Mørk"],["contrast","Høy kontrast"]]
  };
  let settings = { ...defaults };

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "{}");
      settings = { ...defaults, ...saved };
    } catch (_) { settings = { ...defaults }; }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch (_) { /* Private browsing may block storage. */ }
  }
  function apply() {
    const root = document.documentElement;
    root.style.setProperty("--reader-font-size", ({small:"0.92rem",normal:"1rem",large:"1.12rem",xlarge:"1.25rem"})[settings.size] || "1rem");
    root.style.setProperty("--reader-line-height", ({compact:"1.4",normal:"1.58",relaxed:"1.82"})[settings.spacing] || "1.58");
    root.style.setProperty("--reader-content-width", ({narrow:"40rem",normal:"48rem",wide:"60rem"})[settings.width] || "48rem");
    root.style.setProperty("--reader-font-family", settings.font === "atkinson" ? '"Atkinson Hyperlegible", Arial, sans-serif' : "inherit");
    root.dataset.mdColorScheme = settings.theme === "dark" ? "slate" : "default";
    root.classList.toggle("reader-high-contrast", settings.theme === "contrast");
    root.classList.toggle("reader-focus", !!settings.focus);
    document.querySelectorAll("[data-reader-setting]").forEach(control => {
      const key = control.dataset.readerSetting;
      if (key in settings && control.type !== "checkbox") control.value = settings[key];
      if (key === "focus") control.checked = !!settings.focus;
    });
  }
  function addFont() {
    if (document.querySelector('link[data-reader-font]')) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap";
    link.dataset.readerFont = "true";
    document.head.append(link);
  }
  function selectField(key, label) {
    const wrap = document.createElement("div");
    wrap.className = "reader-settings__field";
    const id = "reader-setting-" + key;
    const lab = document.createElement("label");
    lab.htmlFor = id;
    lab.textContent = label;
    const select = document.createElement("select");
    select.id = id;
    select.dataset.readerSetting = key;
    options[key].forEach(([value, text]) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = text;
      select.append(option);
    });
    select.addEventListener("change", () => {
      settings[key] = select.value;
      save(); apply();
    });
    wrap.append(lab, select);
    return wrap;
  }
  function initialize() {
    if (document.querySelector(".reader-settings")) return;
    load();
    addFont();

    const root = document.createElement("div");
    root.className = "reader-settings";
    const toggle = document.createElement("button");
    toggle.className = "reader-settings__toggle";
    toggle.type = "button";
    toggle.textContent = "Aa  Leservisning";
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", "reader-settings-panel");

    const panel = document.createElement("section");
    panel.className = "reader-settings__panel";
    panel.id = "reader-settings-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Innstillinger for leservisning");
    panel.hidden = true;
    const heading = document.createElement("h2");
    heading.textContent = "Tilpass lesingen";
    panel.append(heading);
    panel.append(
      selectField("font", "Skrifttype"),
      selectField("size", "Skriftstørrelse"),
      selectField("spacing", "Linjeavstand"),
      selectField("width", "Innholdsbredde"),
      selectField("theme", "Fargetema")
    );

    const focusWrap = document.createElement("div");
    focusWrap.className = "reader-settings__field";
    const focusLabel = document.createElement("label");
    focusLabel.htmlFor = "reader-setting-focus";
    focusLabel.textContent = "Lesemodus – skjul menyer";
    const focus = document.createElement("input");
    focus.type = "checkbox";
    focus.id = "reader-setting-focus";
    focus.dataset.readerSetting = "focus";
    focus.addEventListener("change", () => {
      settings.focus = focus.checked;
      save(); apply();
    });
    focusWrap.append(focusLabel, focus);
    panel.append(focusWrap);

    const actions = document.createElement("div");
    actions.className = "reader-settings__actions";
    const reset = document.createElement("button");
    reset.type = "button";
    reset.textContent = "Tilbakestill";
    reset.addEventListener("click", () => {
      settings = { ...defaults }; save(); apply();
    });
    const close = document.createElement("button");
    close.type = "button";
    close.textContent = "Lukk";
    close.addEventListener("click", () => setOpen(false));
    actions.append(reset, close);
    panel.append(actions);

    const hint = document.createElement("p");
    hint.className = "reader-settings__hint";
    hint.textContent = "Valgene lagres automatisk på denne enheten. Utskrift påvirkes ikke.";
    panel.append(hint);
    toggle.addEventListener("click", () => setOpen(panel.hidden));
    function setOpen(open) {
      panel.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      if (open) panel.querySelector("select").focus();
    }
    root.append(toggle, panel);
    document.body.append(root);
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && !panel.hidden) {
        setOpen(false); toggle.focus();
      }
    });
    apply();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initialize, { once: true });
  else initialize();
})();
