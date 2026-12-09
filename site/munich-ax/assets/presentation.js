// The projection layout keeps the demo's Reveal.js deck structure and linear navigation.
const readingView = window.matchMedia("(max-width: 600px) and (orientation: portrait), (max-width: 900px) and (max-height: 600px) and (pointer: coarse)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// Reveal sets inline layout and visibility state; reload when changing modes so
// rotating or resizing cannot leave the reading view with a locked deck.
readingView.addEventListener("change", () => window.location.reload());

if (readingView.matches) {
  const qrStages = [...document.querySelectorAll(".slide-qr-stage")];

  function updateCornerQr() {
    const hasStageQr = qrStages.some(stage => {
      const { top, bottom } = stage.getBoundingClientRect();
      return top < window.innerHeight && bottom > 0;
    });
    document.documentElement.classList.toggle("reading-slide-qr", hasStageQr);
  }

  // Open the same named Reveal section in the scrolling layout.
  function followSlideLink() {
    const [, slideId] = window.location.hash.match(/^#\/([a-z][\w-]*)(?:\/|$)/i) ?? [];
    const targetId = window.location.hash === "#/data/0" ? "qr-stage-data-agents" : slideId;
    if (targetId) document.getElementById(targetId)?.scrollIntoView();
    updateCornerQr();
  }

  window.addEventListener("scroll", updateCornerQr, { passive: true });
  followSlideLink();
  window.addEventListener("hashchange", followSlideLink);
}

if (!readingView.matches && typeof Reveal !== "undefined") {
  document.documentElement.classList.add("deck-mode");

  Reveal.initialize({
    width: 1280,
    height: 720,
    margin: 0.075,
    controls: true,
    controlsTutorial: false,
    progress: true,
    navigationMode: "linear",
    slideNumber: "c/t",
    hash: true,
    loop: false,
    autoSlide: 0,
    mouseWheel: false,
    transition: reducedMotion.matches ? "none" : "fade",
  }).catch(() => document.documentElement.classList.remove("deck-mode"));

  function canNavigateWithMouse(event) {
    return Reveal.isReady() && !Reveal.isOverview() && !event.defaultPrevented &&
      (!event.pointerType || event.pointerType === "mouse") &&
      !event.target.closest("a, button, .controls, .progress");
  }

  document.addEventListener("click", event => {
    if (event.button === 0 && event.detail > 0 && canNavigateWithMouse(event)) {
      Reveal.next();
    }
  });

  document.addEventListener("contextmenu", event => {
    if (event.button === 2 && canNavigateWithMouse(event)) {
      event.preventDefault();
      Reveal.prev();
    }
  });

  reducedMotion.addEventListener("change", event => {
    Reveal.configure({ transition: event.matches ? "none" : "fade" });
  });
}
