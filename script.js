const skillCards = document.querySelectorAll(".skill-card");
const reduceMotion = window.matchMedia
  && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (skillCards.length && !reduceMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        activeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  skillCards.forEach((card) => {
    card.classList.add("will-reveal");
    observer.observe(card);
  });
}
