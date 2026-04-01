export function initSpecs() {
  const rows = Array.from(document.querySelectorAll('.specs-table .fade-up'));
  if (!rows.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  rows.forEach(r => obs.observe(r));
}
