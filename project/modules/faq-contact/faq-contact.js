export function initFaqContact() {
  /* FAQ accordion */
  const faqItems = Array.from(document.querySelectorAll('.faq-item'));
  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-q');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach(i=>{ i.classList.remove('open'); const ic=i.querySelector('.faq-icon'); if(ic) ic.textContent='∨'; });
      if(!isOpen){ item.classList.add('open'); const ic=item.querySelector('.faq-icon'); if(ic) ic.textContent='∧'; }
    });
  });

  /* Catalogue */
  const ci = document.getElementById('catEmail');
  const cb = document.getElementById('catBtn');
  if (cb && ci) {
    cb.addEventListener('click', () => {
      if (ci.value.includes('@')) {
        const o=cb.textContent; cb.textContent='✓ Sent!'; cb.style.background='#16a34a';
        setTimeout(()=>{ cb.textContent=o; cb.style.background=''; ci.value=''; },3000);
      } else { ci.style.borderColor='#ef4444'; setTimeout(()=>{ ci.style.borderColor=''; },2000); }
    });
  }

  /* Contact form */
  const cfSubmit = document.getElementById('cfSubmit');
  if (cfSubmit) {
    cfSubmit.addEventListener('click', () => {
      const n=document.getElementById('cfName'), em=document.getElementById('cfEmail');
      if (!n?.value.trim() || !em?.value.includes('@')) {
        cfSubmit.textContent='⚠ Fill required fields'; cfSubmit.style.background='#dc2626';
        setTimeout(()=>{ cfSubmit.textContent='Request Custom Quote'; cfSubmit.style.background=''; },2500);
        return;
      }
      const o=cfSubmit.textContent; cfSubmit.textContent='✓ Quote Requested!'; cfSubmit.style.background='#16a34a';
      setTimeout(()=>{ cfSubmit.textContent=o; cfSubmit.style.background=''; },3000);
    });
  }

  /* Fade-up */
  const obs = new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}});},{threshold:0.1});
  document.querySelectorAll('#module-faq-contact .fade-up').forEach(el=>obs.observe(el));
}
