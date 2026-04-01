export function initProcess() {
  const tabBtns = Array.from(document.querySelectorAll('.tab-btn'));
  if (!tabBtns.length) return;

  const pTitle = document.getElementById('processTitle');
  const pDesc  = document.getElementById('processDesc');
  const pList  = document.getElementById('processList');
  const pImg   = document.getElementById('processImg');

  const STEPS = [
    { title:'High-Grade Raw Material Selection', desc:'Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.', points:['PE100 grade material','Optimal molecular weight distribution'], img:'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80' },
    { title:'Precision Extrusion', desc:'Our state-of-the-art extruder melts and homogenizes the raw material, pushing it through a precision die to form the pipe profile.', points:['Temperature-controlled zones','Consistent melt pressure'], img:'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80' },
    { title:'Controlled Cooling', desc:'Pipes are cooled in a calibrated water bath ensuring dimensional stability and structural integrity.', points:['Water bath cooling tanks','Consistent temperature control'], img:'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=600&q=80' },
    { title:'Precision Sizing', desc:'Vacuum calibration sleeves ensure the pipe achieves exact outer diameter as it exits the die.', points:['Vacuum calibration sleeves','Automated measurement feedback'], img:'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80' },
    { title:'Rigorous Quality Control', desc:'Every pipe passes through multiple inline and offline quality checks ensuring compliance with international standards.', points:['Dimensional inspection','Pressure testing to PN rating'], img:'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&q=80' },
    { title:'Identification Marking', desc:'Indelible ink-jet printing marks each pipe with diameter, pressure rating, manufacturing date, and certification details.', points:['Continuous ink-jet marking','Full traceability per batch'], img:'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80' },
    { title:'Precision Cutting', desc:'Pipes are cut to specified lengths with automated planetary cutters ensuring burr-free, square ends.', points:['Automatic length cutting','Burr-free ends for easy joining'], img:'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80' },
    { title:'Final Packaging', desc:'Finished pipes are packaged in protective wrapping or bundled for easy transport and long-term storage.', points:['UV-protective shrink wrap','Bundle strapping for easy handling'], img:'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=600&q=80' },
  ];

  let cur = 0;
  function setTab(idx) {
    tabBtns[cur].classList.remove('active');
    cur = (idx + STEPS.length) % STEPS.length;
    tabBtns[cur].classList.add('active');
    const s = STEPS[cur];
    if (pTitle) pTitle.textContent = s.title;
    if (pDesc)  pDesc.textContent  = s.desc;
    if (pList)  pList.innerHTML    = s.points.map(p => `<li><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect width="24" height="24" rx="12" fill="#E8EBFC"/><path d="M16 9L10.5 14.5L8 12" stroke="#2B3990" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>${p}</span></li>`).join('');
    if (pImg)   { pImg.style.opacity='0'; setTimeout(()=>{ pImg.src=s.img; pImg.style.opacity='1'; },150); }
  }
  tabBtns.forEach((b,i) => b.addEventListener('click', () => setTab(i)));
  const pp = document.getElementById('procPrev');
  const pn = document.getElementById('procNext');
  if (pp) pp.addEventListener('click', () => setTab(cur - 1));
  if (pn) pn.addEventListener('click', () => setTab(cur + 1));
}
