import { initAnimations } from './animations.js';
import { initContact } from './contact.js';
import { initNav } from './nav.js';
import { initProjects } from './projects.js';

function initPortfolio() {
  initProjects();
  initNav();
  initContact();
  initAnimations();

  const currentYear = document.getElementById('current-year');
  if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
  }
}

document.addEventListener('DOMContentLoaded', initPortfolio, { once: true });
