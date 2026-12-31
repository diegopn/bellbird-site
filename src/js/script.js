const root = document.documentElement;
const nav = document.querySelector("#main-nav");
const menu = document.querySelector("[data-menu-toggle]");
const theme = document.querySelector("[data-theme-toggle]");
const themeColor = document.querySelector('meta[name="theme-color"]');
const locale = root.lang.toLowerCase().startsWith("pt") ? "pt" : root.lang.toLowerCase().startsWith("es") ? "es" : "en";
const labels = {
  pt: { dark: "Ativar tema escuro", light: "Ativar tema claro", open: "Abrir menu", close: "Fechar menu" },
  en: { dark: "Enable dark theme", light: "Enable light theme", open: "Open menu", close: "Close menu" },
  es: { dark: "Activar tema oscuro", light: "Activar tema claro", open: "Abrir menú", close: "Cerrar menú" }
}[locale];

function setTheme(value, save = true) {
  const dark = value === "dark";
  root.dataset.theme = dark ? "dark" : "light";
  theme.setAttribute("aria-pressed", String(dark));
  theme.setAttribute("aria-label", dark ? labels.light : labels.dark);
  theme.title = dark ? labels.light : labels.dark;
  themeColor.content = dark ? "#101c2b" : "#fbfdff";
  if (save) {
    try { localStorage.setItem("bellbird-theme", root.dataset.theme); } catch {}
  }
}

function closeMenu() {
  nav.classList.remove("is-open");
  menu.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-label", labels.open);
}

menu.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? labels.close : labels.open);
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
theme.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));
let saved;
try { saved = localStorage.getItem("bellbird-theme"); } catch {}
setTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"), false);

const switcher = document.querySelector("[data-current-sections]");
if (switcher) {
  const sections = JSON.parse(switcher.dataset.currentSections);
  const links = [...switcher.querySelectorAll("[data-section-anchors]")];
  const destinations = links.map(link => new URL(link.href));
  const updateLanguageLinks = () => {
    const section = Object.keys(sections).find(key => sections[key] === location.hash);
    links.forEach((link, index) => {
      const anchors = JSON.parse(link.dataset.sectionAnchors);
      destinations[index].hash = section ? anchors[section] : "";
      link.href = destinations[index].href;
    });
  };
  updateLanguageLinks();
  window.addEventListener("hashchange", updateLanguageLinks);
}

document.querySelectorAll("[data-screenshot-rotator]").forEach(preview => {
  const shots = [...preview.querySelectorAll("[data-screenshot]")];
  const count = preview.querySelector("[data-preview-count]");
  let active = 0;
  function show(index) {
    shots[active].classList.remove("is-active");
    shots[active].setAttribute("aria-hidden", "true");
    active = (index + shots.length) % shots.length;
    shots[active].classList.add("is-active");
    shots[active].removeAttribute("aria-hidden");
    count.textContent = (active + 1) + " / " + shots.length;
  }
  preview.querySelector("[data-preview-prev]").addEventListener("click", () => show(active - 1));
  preview.querySelector("[data-preview-next]").addEventListener("click", () => show(active + 1));
});
