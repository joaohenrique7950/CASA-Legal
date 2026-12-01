const theme = document.querySelector(".theme-button");
const systemTheme = matchMedia("(prefers-color-scheme: dark)");
const themeKey = "casa-theme";

function updateThemeButton() {
  const selected = document.documentElement.dataset.theme;
  const brandSource = document.querySelector(".brand picture source");
  if (brandSource) {
    brandSource.media = selected === "dark" ? "all" : selected === "light" ? "not all" : systemTheme.media;
  }
  const isDark = selected ? selected === "dark" : systemTheme.matches;
  theme.setAttribute("aria-pressed", String(isDark));
  return isDark;
}

if (theme) {
  try {
    const selected = localStorage.getItem(themeKey);
    if (selected === "light" || selected === "dark") {
      document.documentElement.dataset.theme = selected;
    }
  } catch {
    // The theme can still change when browser storage is unavailable.
  }

  updateThemeButton();
  theme.hidden = false;
  systemTheme.addEventListener("change", updateThemeButton);

  theme.addEventListener("click", () => {
    const selected = updateThemeButton() ? "light" : "dark";
    document.documentElement.dataset.theme = selected;
    updateThemeButton();
    try {
      localStorage.setItem(themeKey, selected);
    } catch {
      // Keep the selection for this page.
    }
  });
}

const nav = document.querySelector("#main-nav");
const menu = document.querySelector(".mobile-menu");
const narrow = matchMedia("(max-width: 46rem)");

function setMenuOpen(open) {
  nav.toggleAttribute("data-open", open);
  menu.setAttribute("aria-expanded", String(open));
}

if (nav && menu) {
  function updateNavigation() {
    setMenuOpen(false);
    menu.hidden = !narrow.matches;
  }

  nav.setAttribute("data-enhanced", "");
  updateNavigation();
  narrow.addEventListener("change", updateNavigation);

  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    setMenuOpen(open);
    if (open) nav.querySelector("a")?.focus();
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenuOpen(false);
  });

  document.querySelector(".site-header").addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.hasAttribute("data-open")) {
      setMenuOpen(false);
      menu.focus();
    }
  });
}
