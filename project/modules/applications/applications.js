export function initApplications() {
  const appCards = document.getElementById('appCards');
  if (!appCards) return;
  const appPrev = document.getElementById('appPrev');
  const appNext = document.getElementById('appNext');
  let offset = 0;
  const getW   = () => { const c = appCards.querySelector('.app-card'); return c ? c.offsetWidth + 20 : 280; };
  const maxOff = () => { const cards = appCards.querySelectorAll('.app-card'); return Math.max(0, cards.length * getW() - appCards.parentElement.offsetWidth); };
  if (appPrev) appPrev.addEventListener('click', () => { offset = Math.max(0, offset - getW()); appCards.style.transform = `translateX(-${offset}px)`; });
  if (appNext) appNext.addEventListener('click', () => { offset = Math.min(maxOff(), offset + getW()); appCards.style.transform = `translateX(-${offset}px)`; });
  let tx = 0;
  appCards.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive:true });
  appCards.addEventListener('touchend',   e => {
    const d = e.changedTouches[0].clientX - tx;
    if (Math.abs(d)>40) { offset = d<0 ? Math.min(maxOff(),offset+getW()) : Math.max(0,offset-getW()); appCards.style.transform=`translateX(-${offset}px)`; }
  });

// Testimonials code handled independently in testimonials.js

  const obs = new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}});},{threshold:0.12});
  document.querySelectorAll('#module-applications .fade-up').forEach(el=>obs.observe(el));
}
