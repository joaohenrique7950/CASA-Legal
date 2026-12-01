(()=>{
 const body=document.body, nav=document.getElementById("main-nav"), toggle=document.querySelector(".mobile-menu"), theme=document.querySelector(".theme-button");
 document.querySelectorAll("[data-nav]").forEach(a=>{if(a.dataset.nav===body.dataset.page)a.setAttribute("aria-current","page")});
 const small=()=>window.matchMedia("(max-width:800px)").matches;
 function adjustNav(){if(!nav)return;nav.hidden=small();if(toggle){toggle.setAttribute("aria-expanded",String(!nav.hidden));toggle.setAttribute("aria-label",nav.hidden?"Abrir menu":"Fechar menu")}}
 adjustNav();window.addEventListener("resize",adjustNav,{passive:true});
 if(toggle&&nav)toggle.addEventListener("click",()=>{nav.hidden=!nav.hidden;toggle.setAttribute("aria-expanded",String(!nav.hidden));toggle.setAttribute("aria-label",nav.hidden?"Abrir menu":"Fechar menu")});
 if(theme)theme.addEventListener("click",()=>{const dark=body.dataset.theme==="dark"||(body.dataset.theme!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);body.dataset.theme=dark?"light":"dark";theme.setAttribute("aria-pressed",String(!dark))});
 const video=document.querySelector("#casa-promo"), frame=document.querySelector(".video-frame"),play=document.querySelector(".video-play");
 if(video&&frame&&play){
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  video.addEventListener("loadedmetadata",()=>{frame.classList.add("has-video");play.hidden=false;video.muted=true;video.playsInline=true;
    if(!reduced && !small()){video.play().catch(()=>{})}
    updatePlay();
  });
  const updatePlay=()=>{play.querySelector("span").textContent=video.paused?"▶":"Ⅱ";play.setAttribute("aria-label",video.paused?"Reproduzir vídeo":"Pausar vídeo")};
  play.addEventListener("click",()=>{if(video.paused){video.play().catch(()=>{})}else video.pause();updatePlay()});
  video.addEventListener("pause",updatePlay);video.addEventListener("play",updatePlay);
  document.addEventListener("visibilitychange",()=>{if(document.hidden&&!video.paused)video.pause()});
  if(!("IntersectionObserver" in window))return;
  const observer=new IntersectionObserver(entries=>{if(!entries[0].isIntersecting&&!video.paused)video.pause()},{threshold:.1});observer.observe(frame);
 }
})();
