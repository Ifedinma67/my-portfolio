/* ==========================================================================
   js/nav.js
   Header scroll state, mobile drawer, and active section highlighting
   ========================================================================== */

export function initNav() {
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('nav-toggle') || document.querySelector('.nav-toggle');
  const menu = document.getElementById('nav-menu') || document.querySelector('.nav-menu');
  const links = menu ? Array.from(menu.querySelectorAll('a[href^="#"]')) : [];
  const sections = links
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  function setMenuState(isOpen) {
    if (!menu || !toggle) {
      return;
    }
    menu.classList.toggle('is-open', isOpen);
    toggle.classList.toggle('is-open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  }

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const isOpen = !menu.classList.contains('is-open');
      setMenuState(isOpen);
    });

    links.forEach((link) => {
      link.addEventListener('click', () => {
        setMenuState(false);
      });
    });

    document.addEventListener('click', (event) => {
      if (!menu.contains(event.target) && !toggle.contains(event.target)) {
        setMenuState(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        setMenuState(false);
      }
    });
  }

  function updateHeaderState() {
    if (!header) {
      return;
    }
    header.classList.toggle('is-scrolled', window.scrollY > 16);
  }

  function updateActiveLink() {
    if (!sections.length || !links.length) {
      return;
    }

    const offset = (header ? header.offsetHeight : 76) + 40;
    let currentId = '';

    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - offset) {
        currentId = section.id;
      }
    });

    links.forEach((link) => {
      const targetId = link.getAttribute('href').slice(1);
      link.classList.toggle('is-active', targetId === currentId);
    });
  }

  updateHeaderState();
  updateActiveLink();

  window.addEventListener('scroll', () => {
    updateHeaderState();
    updateActiveLink();
  }, { passive: true });
}