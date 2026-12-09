// The projection layout keeps the demo's Reveal.js deck structure and linear navigation.
const readingView = window.matchMedia("(max-width: 600px) and (orientation: portrait)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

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
