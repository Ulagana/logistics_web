export function initFeatures() {
  const cards = Array.from(document.querySelectorAll('.feature-card'));
  if (!cards.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  cards.forEach(c => obs.observe(c));
}
