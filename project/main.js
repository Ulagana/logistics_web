/**
 * main.js — Page Orchestrator
 * ─────────────────────────────────────────────────────────────
 * Strategy: Each module's HTML is fetched at runtime and
 * injected into its mount point. Then the exported init()
 * functions run to wire up interactivity.
 *
 * Module CSS is pre-loaded in index.html <head> for zero FOUC.
 * Module JS is imported as ES modules below.
 * ─────────────────────────────────────────────────────────────
 */

import { initHeader }       from './shared/header.js';
import { initHero }         from './modules/hero/hero.js';
import { initSpecs }        from './modules/specs/specs.js';
import { initFeatures }     from './modules/features/features.js';
import { initFaqContact }   from './modules/faq-contact/faq-contact.js';
import { initApplications } from './modules/applications/applications.js';
import { initProcess }      from './modules/process/process.js';
import { initTestimonials } from './modules/testimonials/testimonials.js';
import { initPortfolio }    from './modules/portfolio/portfolio.js';
import { initResources }    from './modules/resources/resources.js';
import { initContact }      from './modules/contact/contact.js';
import { initFooter }       from './modules/footer/footer.js';

/* ── Module registry: mount-point ID → HTML file ── */
const MODULES = [
  { id: 'module-hero',         file: 'modules/hero/index.html',         init: initHero },
  { id: 'module-specs',        file: 'modules/specs/index.html',        init: initSpecs },
  { id: 'module-features',     file: 'modules/features/index.html',     init: initFeatures },
  { id: 'module-faq-contact',  file: 'modules/faq-contact/index.html',  init: initFaqContact },
  { id: 'module-applications', file: 'modules/applications/index.html', init: initApplications },
  { id: 'module-process',      file: 'modules/process/index.html',      init: initProcess },
  { id: 'module-testimonials', file: 'modules/testimonials/index.html', init: initTestimonials },
  { id: 'module-portfolio',    file: 'modules/portfolio/index.html',    init: initPortfolio },
  { id: 'module-resources',    file: 'modules/resources/index.html',    init: initResources },
  { id: 'module-contact',      file: 'modules/contact/index.html',      init: initContact },
  { id: 'module-footer',       file: 'modules/footer/index.html',       init: initFooter },
];

/* ── Strip tags we don't want re-inserted ── */
function extractBody(rawHTML) {
  const doc = new DOMParser().parseFromString(rawHTML, 'text/html');
  doc.querySelectorAll('script, link[rel="stylesheet"]').forEach(el => el.remove());
  return doc.body.innerHTML;
}

/* ── Load + render all modules ── */
async function loadAllModules() {
  const htmlChunks = await Promise.all(
    MODULES.map(m =>
      fetch(m.file)
        .then(r => r.ok ? r.text() : Promise.reject(r.status))
        .catch(err => `<p style="color:red;padding:20px">Could not load ${m.file} (${err})</p>`)
    )
  );

  /* Inject HTML */
  htmlChunks.forEach((html, i) => {
    const el = document.getElementById(MODULES[i].id);
    if (el) el.innerHTML = extractBody(html);
  });

  /* Shared header (sticky + main nav + breadcrumb) */
  initHeader();

  /* Run each module's init */
  MODULES.forEach(m => {
    try { m.init(); }
    catch (err) { console.warn(`[${m.id}] init error:`, err); }
  });

  /* Hide loader */
  const loader = document.getElementById('page-loader');
  if (loader) {
    loader.classList.add('hidden');
    setTimeout(() => loader.remove(), 500);
  }
}

/* ── Back-to-top ── */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ── Sticky header scroll logic (runs in index context) ── */
function initStickyScroll() {
  window.addEventListener('scroll', () => {
    const sh  = document.getElementById('stickyHeader');
    const cur = window.scrollY;
    if (!sh) return;
    
    // Check if scrolled past first fold
    const firstFold = window.innerHeight;
    if (cur > firstFold) {
      sh.classList.add('visible');
    } else {
      sh.classList.remove('visible');
    }
  }, { passive: true });
}

/* ── Boot ── */
loadAllModules().then(() => {
  initBackToTop();
  initStickyScroll();
});
