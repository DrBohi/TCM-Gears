const animatedSections = document.querySelectorAll(".pillar, .final-system");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    root: null,
    threshold: 0.38,
    rootMargin: "-8% 0px -8% 0px",
  },
);

animatedSections.forEach((section) => observer.observe(section));
