
export function initHero() {
  const slides  = Array.from(document.querySelectorAll('.carousel-slides .slide'));
  const thumbs  = Array.from(document.querySelectorAll('.carousel-thumbs .thumb'));
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  if (!slides.length) return;

  let currentIdx = 0, autoTimer = null;

  function goToSlide(idx) {
    idx = (idx + slides.length) % slides.length;
    slides[currentIdx].classList.remove('active');
    thumbs[currentIdx].classList.remove('active');
    currentIdx = idx;
    slides[currentIdx].classList.add('active');
    thumbs[currentIdx].classList.add('active');
    const zi = document.getElementById('zoomImg');
    if (zi) zi.src = slides[currentIdx].src;
  }

  const startAuto = () => { stopAuto(); autoTimer = setInterval(() => goToSlide(currentIdx + 1), 4000); };
  const stopAuto  = () => { if (autoTimer) { clearInterval(autoTimer); autoTimer = null; } };

  prevBtn && prevBtn.addEventListener('click', () => { stopAuto(); goToSlide(currentIdx - 1); startAuto(); });
  nextBtn && nextBtn.addEventListener('click', () => { stopAuto(); goToSlide(currentIdx + 1); startAuto(); });
  thumbs.forEach(t => t.addEventListener('click', () => { stopAuto(); goToSlide(+t.dataset.index); startAuto(); }));

  const cm = document.getElementById('carouselMain');
  if (cm) {
    let tx = 0;
    cm.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
    cm.addEventListener('touchend',   e => {
      const d = e.changedTouches[0].clientX - tx;
      if (Math.abs(d) > 40) { stopAuto(); goToSlide(currentIdx + (d < 0 ? 1 : -1)); startAuto(); }
    });
  }
  startAuto();

  /* Zoom */
  const zl = document.getElementById('zoomLens');
  const zp = document.getElementById('zoomPreview');
  const zi = document.getElementById('zoomImg');
  if (!cm || !zl || !zp || !zi) return;
  zi.src = slides[0].src;
  const Z = 2.5;

  cm.addEventListener('mouseenter', () => {
    const a = document.querySelector('.carousel-slides .slide.active');
    if (a) zi.src = a.src;
    zl.style.display = zp.style.display = 'block';
  });
  cm.addEventListener('mouseleave', () => { zl.style.display = zp.style.display = 'none'; });
  cm.addEventListener('mousemove', e => {
    const r  = cm.getBoundingClientRect();
    const mx = e.clientX - r.left, my = e.clientY - r.top;
    zl.style.left = Math.max(0, Math.min(mx - zl.offsetWidth  / 2, r.width  - zl.offsetWidth))  + 'px';
    zl.style.top  = Math.max(0, Math.min(my - zl.offsetHeight / 2, r.height - zl.offsetHeight)) + 'px';
    const bgW = r.width * Z, bgH = r.height * Z;
    zi.style.width = bgW + 'px'; zi.style.height = bgH + 'px'; zi.style.objectFit = 'cover';
    zi.style.transform = `translate(${-((mx/r.width)*bgW  - zp.offsetWidth/2)}px,${-((my/r.height)*bgH - zp.offsetHeight/2)}px)`;
  });
}
