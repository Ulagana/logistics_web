export function initTestimonials() {
  const tc = document.getElementById('testiCards');
  if (!tc) return;

  // Touch and Auto-Scroll Logic for Testimonials
  let offset = 0, direction = 1;
  const getW = () => { const card = tc.querySelector('.testi-card'); return card ? card.offsetWidth + 32 : 424; };
  const maxOff = () => { const cards = tc.querySelectorAll('.testi-card'); return Math.max(0, cards.length * getW() - tc.parentElement.offsetWidth); };

  // Automated bouncy scroll interval
  setInterval(() => {
    const mx = maxOff();
    offset += direction * getW();
    if (offset >= mx || offset <= 0) {
      direction *= -1;
      offset = Math.max(0, Math.min(offset, mx));
    }
    tc.style.transform = `translateX(-${offset}px)`;
  }, 3500);

  // Swipe Gestures mapping
  let tx = 0;
  tc.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  tc.addEventListener('touchend', e => {
    const d = e.changedTouches[0].clientX - tx;
    if (Math.abs(d) > 40) {
      offset = d < 0 ? Math.min(maxOff(), offset + getW()) : Math.max(0, offset - getW());
      tc.style.transform = `translateX(-${offset}px)`;
    }
  });

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('#module-testimonials .fade-up').forEach(el => obs.observe(el));
}
