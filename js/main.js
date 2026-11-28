/* ==========================================================================
   Botón de la portada — Santiago Colmenares
   El nombre es un botón: cada clic eleva las olas de la portada, que caen con
   otro color, cambia el fondo de la sección y hace saltar el título con el
   mismo tono. El color se queda hasta recargar la página (no se guarda).
   ========================================================================== */
(function () {
  "use strict";

  const button = document.getElementById("hero-name");
  const section = document.getElementById("opening");
  if (!button || !section) return;

  /* 1. Señales: la violeta original y cuatro más ----------------------------- */
  // deep y soft tiñen las olas; bg es el fondo de la sección; glow, el halo sin WebGL.
  const SIGNALS = [
    { name: "violeta", deep: "#593196", soft: "#b197fc", bg: "#0a0a0a", glow: "rgba(111, 66, 193, 0.5)" },
    { name: "coral", deep: "#a3284f", soft: "#ff8fab", bg: "#120a0d", glow: "rgba(214, 64, 112, 0.45)" },
    { name: "turquesa", deep: "#0f6e74", soft: "#62e6dc", bg: "#08100f", glow: "rgba(32, 170, 170, 0.42)" },
    { name: "ámbar", deep: "#8f4d0c", soft: "#ffc46b", bg: "#110d08", glow: "rgba(222, 137, 38, 0.42)" },
    { name: "lima", deep: "#3f6e12", soft: "#c3f07a", bg: "#0c100a", glow: "rgba(130, 196, 52, 0.4)" }
  ];
  let current = 0;

  /* 2. Fondo de la sección, tono del título y olas --------------------------- */
  function apply(signal) {
    section.style.backgroundColor = signal.bg;
    section.style.setProperty("--signal-soft", signal.soft);
    section.style.setProperty("--signal-glow", signal.glow);
    section.dataset.signal = signal.name;
    if (window.heroSignal) window.heroSignal.retint(signal);
  }

  /* 3. Salto del título: cada palabra sube con su máscara y se asienta ------- */
  function hop() {
    if (window.siteMotion && window.siteMotion.reduced) return;
    button.classList.remove("is-hopping");
    void button.offsetWidth; // reinicia la animación si se hace clic seguido
    button.classList.add("is-hopping");
  }

  button.addEventListener("click", () => {
    current = (current + 1) % SIGNALS.length;
    apply(SIGNALS[current]);
    hop();
  });
})();
