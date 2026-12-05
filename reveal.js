const revealTargets = document.querySelectorAll(
  "main > section, .service-card, .professional-card, .review-card",
);

if (
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -48px 0px" },
  );

  revealTargets.forEach((target) => {
    target.classList.add("reveal-item");
    revealObserver.observe(target);
  });
}
