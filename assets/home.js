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
    const isPlaying = !unavailable && !video.paused;
    play.toggleAttribute("data-playing", isPlaying);
    play.querySelector(".film-label").textContent = isPlaying ? "Pausar" : "Reproduzir";
    sound.textContent = video.muted ? "Ativar som" : "Silenciar";
  }

  function showUnavailable() {
    unavailable = true;
    allowAutoplay = false;
    video.pause();
    video.hidden = true;
    poster.hidden = false;
    message.textContent = "O vídeo não carregou. Tente reproduzir novamente.";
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

const gallery = document.querySelector("[data-demo]");

if (gallery) {
  const panels = [...gallery.querySelectorAll(".demo-slide")];
  const selectors = [...gallery.querySelectorAll(".demo-tabs button")];
  const controls = gallery.querySelector(".demo-controls");
  const status = gallery.querySelector("[data-demo-status]");
  const counter = gallery.querySelector("[data-demo-current]");
  let selected = 0;
  let requested = 0;
  let requestId = 0;

  function showPanel(index, announce) {
    selected = index;
    panels.forEach((panel, position) => {
      panel.hidden = position !== selected;
      panel.toggleAttribute("data-current", position === selected);
      selectors[position].setAttribute("aria-pressed", String(position === selected));
    });

    counter.textContent = String(selected + 1).padStart(2, "0");
    if (announce) {
      const label = panels[selected].querySelector(".demo-kicker").textContent;
      status.textContent = `Tela ${selected + 1} de ${panels.length}: ${label}`;
    }
  }

  async function selectPanel(index, moveFocus = false) {
    const target = (index + panels.length) % panels.length;
    const currentRequest = ++requestId;
    requested = target;
    if (moveFocus) selectors[target].focus();

    const panel = panels[target];
    let image = panel.querySelector("img");
    if (!image) {
      const template = panel.querySelector("template");
      image = template.content.querySelector("img").cloneNode();
      image.loading = "eager";
      template.after(image);
    }

    try {
      if (target !== selected && (!image.complete || !image.naturalWidth)) {
        gallery.setAttribute("data-loading", "");
        await image.decode();
      }
      if (requestId === currentRequest) showPanel(target, true);
    } catch {
      if (requestId === currentRequest) {
        requested = selected;
        if (image.previousElementSibling?.tagName === "TEMPLATE") image.remove();
        status.textContent = "A próxima tela não carregou. Tente novamente.";
      }
    } finally {
      if (requestId === currentRequest) gallery.removeAttribute("data-loading");
    }
  }

  selectors.forEach((button, index) => {
    button.addEventListener("click", () => selectPanel(index));
  });

  const directions = gallery.querySelector(".demo-arrows");
  directions.querySelectorAll("[data-step]").forEach((button) => {
    button.addEventListener("click", () => selectPanel(requested + Number(button.dataset.step)));
  });

  gallery.querySelector(".demo-tabs").addEventListener("keydown", (event) => {
    const index = selectors.indexOf(event.target);
    const positions = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: panels.length - 1 };
    if (index === -1 || !Object.hasOwn(positions, event.key)) return;
    event.preventDefault();
    selectPanel(positions[event.key], true);
  });

  showPanel(0, false);
  gallery.dataset.ready = "";
  controls.hidden = false;
  directions.hidden = false;
}

const PLAY_STORE_URL = null;
const store = document.querySelector("[data-store]");
const playStorePattern = /^https:\/\/play\.google\.com\/store\/apps\/details\?id=[a-zA-Z][\w]*(?:\.[a-zA-Z][\w]*)+$/;

if (store && playStorePattern.test(PLAY_STORE_URL ?? "")) {
  const original = store.querySelector(".store-badge");
  const link = document.createElement("a");
  link.className = original.className;
  link.href = PLAY_STORE_URL;
  link.setAttribute("aria-label", "Baixar o CASA na Google Play");
  link.rel = "noopener noreferrer";
  link.append(original.querySelector("img"));
  original.replaceWith(link);
  store.querySelector(".store-status").hidden = true;
}
