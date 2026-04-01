export function initPortfolio() {
  // Animate cards into view when they enter the viewport
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('#module-portfolio .fade-up').forEach(el => obs.observe(el));
}
