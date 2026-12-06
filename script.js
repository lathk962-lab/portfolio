const cards = document.querySelectorAll(".project-card");


cards.forEach((card) => {
  card.addEventListener("mouseenter", () => card.classList.add("is-active"));
  card.addEventListener("mouseleave", () => card.classList.remove("is-active"));

});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); 
      }
    });
  },
  { threshold: 0.15 }
);

cards.forEach((card) => observer.observe(card));

document.querySelectorAll(".image-grid figure").forEach((figure) => observer.observe(figure));
