/* ==========================================================================
   Botón de la portada — Santiago Colmenares
   El nombre es un botón: cada clic eleva las olas de la portada, que caen con
   otro color, cambia el acento de toda la página (botones, barras, enlaces y
   brillos), el fondo de la sección y hace saltar el título con el mismo tono.
   El color se queda hasta recargar la página (no se guarda).
   ========================================================================== */
(function () {
  "use strict";

  const button = document.getElementById("hero-name");
  const section = document.getElementById("opening");
  if (!button || !section) return;
  const root = document.documentElement;

  /* 1. Señales: la violeta original y cuatro más ----------------------------- */
  // accent, deep y soft reemplazan --violet, --violet-deep y --violet-soft (texto blanco
  // sobre accent y deep con contraste AA); deep y soft tiñen las olas; bg es el fondo de la sección.
  const SIGNALS = [
    { name: "violeta", accent: "#6f42c1", deep: "#593196", soft: "#b197fc", bg: "#0a0a0a" },
    { name: "coral", accent: "#c2335f", deep: "#a3284f", soft: "#ff8fab", bg: "#120a0d" },
    { name: "turquesa", accent: "#0f7b80", deep: "#0f6e74", soft: "#62e6dc", bg: "#08100f" },
    { name: "ámbar", accent: "#a65c0e", deep: "#8f4d0c", soft: "#ffc46b", bg: "#110d08" },
    { name: "lima", accent: "#4c7f16", deep: "#3f6e12", soft: "#c3f07a", bg: "#0c100a" }
  ];
  let current = 0;

  /* 2. Acento de la página, fondo de la sección y olas ----------------------- */
  function apply(signal) {
    root.style.setProperty("--violet", signal.accent);
    root.style.setProperty("--violet-deep", signal.deep);
    root.style.setProperty("--violet-soft", signal.soft);
    section.style.backgroundColor = signal.bg;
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
