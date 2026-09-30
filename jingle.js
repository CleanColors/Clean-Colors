/* ============================================================
   JINGLE — Clean Colors (botón flotante de play/pausa)
   ------------------------------------------------------------
   Publicado el 30-sep-2026. Autocontenido: pone su propio estilo
   y su propio botón; no toca styles.css (regla 2 del sitio).
   · Suena SÓLO cuando el visitante le da play (decisión de Toño;
     además los navegadores bloquean el audio automático).
   · El audio no se descarga hasta el primer play (preload none):
     no pesa en la carga de la página.
   · Va abajo a la IZQUIERDA para no chocar con el botón flotante
     de WhatsApp, que vive abajo a la derecha.
   · Audio: /jingle-clean-colors.mp3 = estrofa + coro, 0:12–1:12 del
     máster (60 s). Para cambiarlo, se sustituye el MP3 y ya.
   ============================================================ */
(function () {
  "use strict";
  if (window.__ccJingle) return; window.__ccJingle = true;

  var css =
    "#cc-jingle{position:fixed;left:1.5rem;bottom:1.5rem;z-index:998;display:flex;align-items:center;gap:.7rem;" +
    "background:linear-gradient(135deg,#0A1E30,#1277A8);color:#fff;border:2px solid #00C9AE;border-radius:50px;" +
    "padding:.45rem 1.15rem .45rem .45rem;font:700 .92rem/1.1 'DM Sans',system-ui,sans-serif;cursor:pointer;" +
    "box-shadow:0 8px 26px rgba(10,30,48,.35);transition:transform .2s,box-shadow .2s;overflow:hidden;-webkit-tap-highlight-color:transparent}" +
    "#cc-jingle:hover{transform:translateY(-2px);box-shadow:0 12px 30px rgba(10,30,48,.45)}" +
    "#cc-jingle:focus-visible{outline:3px solid #FFC72C;outline-offset:3px}" +
    "#cc-jingle .ccj-ico{width:42px;height:42px;border-radius:50%;background:#00C9AE;display:flex;align-items:center;justify-content:center;flex:0 0 42px}" +
    "#cc-jingle .ccj-ico svg{width:18px;height:18px;fill:#0A1E30}" +
    "#cc-jingle .ccj-txt{display:flex;flex-direction:column;gap:.15rem;text-align:left}" +
    "#cc-jingle .ccj-sub{font-weight:500;font-size:.72rem;color:rgba(255,255,255,.7)}" +
    "#cc-jingle .ccj-eq{display:none;align-items:flex-end;gap:3px;height:16px;margin-left:.2rem}" +
    "#cc-jingle .ccj-eq i{width:3px;background:#00C9AE;border-radius:2px;animation:ccjEq .9s ease-in-out infinite}" +
    "#cc-jingle .ccj-eq i:nth-child(2){animation-delay:.2s}#cc-jingle .ccj-eq i:nth-child(3){animation-delay:.4s}#cc-jingle .ccj-eq i:nth-child(4){animation-delay:.1s}" +
    "#cc-jingle.ccj-on .ccj-eq{display:flex}" +
    "#cc-jingle .ccj-bar{position:absolute;left:0;bottom:0;height:3px;width:0;background:#FFC72C;transition:width .25s linear}" +
    "@keyframes ccjEq{0%,100%{height:4px}50%{height:16px}}" +
    "@media (max-width:600px){#cc-jingle{left:1rem;bottom:1rem;padding:.4rem .95rem .4rem .4rem;font-size:.85rem}" +
    "#cc-jingle .ccj-ico{width:38px;height:38px;flex-basis:38px}#cc-jingle .ccj-sub{display:none}}" +
    "@media (prefers-reduced-motion:reduce){#cc-jingle .ccj-eq i{animation:none;height:10px}}" +
    "@media print{#cc-jingle{display:none}}";

  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg>';
  var PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z"/></svg>';

  function init() {
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

    var audio = new Audio(); audio.preload = "none"; audio.src = window.CC_JINGLE_SRC || "/jingle-clean-colors.mp3";

    var btn = document.createElement("button");
    btn.id = "cc-jingle"; btn.type = "button";
    btn.setAttribute("aria-label", "Reproducir el jingle de Clean Colors");
    btn.innerHTML =
      '<span class="ccj-ico">' + PLAY + '</span>' +
      '<span class="ccj-txt"><span class="ccj-main">Escucha nuestro jingle</span><span class="ccj-sub">Clean Colors · 1 min</span></span>' +
      '<span class="ccj-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' +
      '<span class="ccj-bar" aria-hidden="true"></span>';
    document.body.appendChild(btn);

    var ico = btn.querySelector(".ccj-ico"), main = btn.querySelector(".ccj-main"), bar = btn.querySelector(".ccj-bar");

    function pinta(on) {
      btn.classList.toggle("ccj-on", on);
      ico.innerHTML = on ? PAUSE : PLAY;
      main.textContent = on ? "Sonando…" : "Escucha nuestro jingle";
      btn.setAttribute("aria-label", on ? "Pausar el jingle" : "Reproducir el jingle de Clean Colors");
    }
    btn.addEventListener("click", function () {
      if (audio.paused) {
        var p = audio.play(); if (p && p.catch) p.catch(function () { pinta(false); });
        if (window.gtag) window.gtag("event", "jingle_play", { page_path: location.pathname });
      } else { audio.pause(); }
    });
    audio.addEventListener("play", function () { pinta(true); });
    audio.addEventListener("pause", function () { pinta(false); });
    audio.addEventListener("ended", function () { pinta(false); bar.style.width = "0"; audio.currentTime = 0; });
    audio.addEventListener("timeupdate", function () {
      if (audio.duration) bar.style.width = (audio.currentTime / audio.duration * 100) + "%";
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
