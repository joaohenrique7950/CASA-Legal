const theme = document.querySelector(".theme-button");
const systemTheme = matchMedia("(prefers-color-scheme: dark)");
const themeKey = "casa-theme";

function updateThemeButton() {
  const selected = document.documentElement.dataset.theme;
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

const video = document.querySelector("#casa-film");

if (video) {
  const controls = document.querySelector(".film-controls");
  const play = controls.querySelector(".film-play");
  const sound = controls.querySelector(".film-sound");
  const message = document.querySelector(".film-message");
  const poster = document.querySelector(".film-poster");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const desktop = matchMedia("(min-width: 56.25rem) and (hover: hover) and (pointer: fine)");
  let inView = false;
  let allowAutoplay = true;
  let unavailable = false;

  function updateControls() {
    play.textContent = unavailable || video.paused ? "Reproduzir" : "Pausar";
    sound.textContent = video.muted ? "Ativar som" : "Silenciar";
  }

  function showUnavailable() {
    unavailable = true;
    allowAutoplay = false;
    video.pause();
    video.hidden = true;
    poster.hidden = false;
    message.textContent = "O vídeo não carregou. Tente reproduzir novamente ou leia a descrição abaixo.";
    updateControls();
  }

  async function startPlayback(automatic) {
    message.textContent = "";

    if (unavailable) {
      video.hidden = false;
      poster.hidden = true;
      unavailable = false;
      video.load();
    }

    if (automatic) video.muted = true;

    try {
      await video.play();
    } catch (error) {
      if (error.name !== "AbortError") {
        if (automatic) {
          allowAutoplay = false;
        } else if (!unavailable) {
          showUnavailable();
        }
      }
    } finally {
      updateControls();
    }
  }

  function syncPlayback() {
    const mayAutoplay = desktop.matches && !motion.matches && !navigator.connection?.saveData;

    if (document.hidden || !inView || (allowAutoplay && !mayAutoplay)) {
      video.pause();
    } else if (allowAutoplay && video.paused) {
      startPlayback(true);
    }
  }

  play.addEventListener("click", () => {
    allowAutoplay = false;
    if (unavailable || video.paused) {
      startPlayback(false);
    } else {
      video.pause();
    }
  });

  sound.addEventListener("click", () => {
    allowAutoplay = false;
    video.muted = !video.muted;
  });

  for (const event of ["play", "pause", "volumechange"]) {
    video.addEventListener(event, updateControls);
  }

  video.addEventListener("ended", () => {
    allowAutoplay = false;
    updateControls();
  });

  video.addEventListener("error", showUnavailable);
  video.querySelector("source")?.addEventListener("error", showUnavailable);
  document.addEventListener("visibilitychange", syncPlayback);
  motion.addEventListener("change", syncPlayback);
  desktop.addEventListener("change", syncPlayback);
  navigator.connection?.addEventListener("change", syncPlayback);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= .2;
      syncPlayback();
    }, { threshold: .2 });
    observer.observe(document.querySelector(".film-window"));
  } else {
    inView = true;
    allowAutoplay = false;
  }

  video.controls = false;
  controls.hidden = false;
  updateControls();
}
