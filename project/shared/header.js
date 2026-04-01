/**
 * shared/header.js
 * Exports initHeader() — injected once by main.js into index.html,
 * or called directly when a standalone module page is opened.
 */

export function initHeader() {
  /* Prevent double-injection */
  if (document.getElementById('mainHeader')) return;

  const html = `
    <div class="sticky-header" id="stickyHeader">
      <div class="sticky-inner">
        <a href="index.html" class="logo">
          <img src="modules/Icons/LogoNav.png" alt="Mangalam HDPE Pipes" class="header-logo-img" />
        </a>
        <nav class="sticky-nav">
          <a href="#">About Us</a>
          <a href="#">Products ▾</a>
          <a href="#module-faq-contact" class="btn-contact">Contact Us</a>
        </nav>
      </div>
    </div>

    <header class="main-header" id="mainHeader">
      <div class="header-inner">
        <a href="index.html" class="logo">
          <img src="modules/Icons/LogoNav.png" alt="Mangalam HDPE Pipes" class="header-logo-img" />
        </a>
        <nav class="main-nav">
          <a href="#">About Us</a>
          <a href="#">Products <span class="chevron">▾</span></a>
          <a href="#module-faq-contact" class="btn-contact">Contact Us</a>
        </nav>
        <button class="hamburger" id="hamburger" aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
      </div>
      <div class="mobile-nav" id="mobileNav">
        <a href="#">About Us</a>
        <a href="#">Products</a>
        <a href="#module-faq-contact" class="btn-contact">Contact Us</a>
      </div>
    </header>
  `;

  const wrap = document.getElementById('module-header') || (() => {
    const d = document.createElement('div');
    document.body.prepend(d);
    return d;
  })();
  wrap.innerHTML = html;

  /* Hamburger */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => mobileNav.classList.toggle('open'));
  }
}
