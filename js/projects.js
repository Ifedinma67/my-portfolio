/* ==========================================================================
   js/projects.js
   Renders project cards, skills, and working category filters
   ========================================================================== */

import { PROJECT_FILTERS, PROJECTS, SKILLS } from './data.js';

function createFilterButton(filter, isActive) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = isActive ? 'filter-btn is-active' : 'filter-btn';
  button.dataset.filter = filter.id;
  button.setAttribute('aria-pressed', String(isActive));
  button.textContent = filter.label;
  return button;
}

function createProjectCard(project) {
  const article = document.createElement('article');
  article.className = 'project-card reveal is-visible';

  const header = document.createElement('div');
  const title = document.createElement('h3');
  title.textContent = project.title;

  const summary = document.createElement('p');
  summary.textContent = project.summary;

  const tagsList = document.createElement('ul');
  tagsList.className = 'project-tags';
  project.tags.forEach((tagText) => {
    const item = document.createElement('li');
    item.className = 'tag';
    item.textContent = tagText;
    tagsList.appendChild(item);
  });

  header.append(title, summary, tagsList);

  const link = document.createElement('a');
  link.className = 'btn btn-outline project-link';
  link.href = project.liveUrl;
  link.textContent = project.ctaLabel;

  if (project.liveUrl.startsWith('http')) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }

  article.append(header, link);
  return article;
}

function createSkillCard(skill) {
  const article = document.createElement('article');
  article.className = 'skill-card reveal';

  const title = document.createElement('h3');
  title.textContent = skill.title;

  const list = document.createElement('ul');
  skill.items.forEach((itemText) => {
    const item = document.createElement('li');
    item.textContent = itemText;
    list.appendChild(item);
  });

  article.append(title, list);
  return article;
}

export function initProjects() {
  const filtersContainer = document.getElementById('project-filters');
  const gridContainer = document.getElementById('projects-grid');
  const skillsContainer = document.getElementById('skills-grid');

  if (skillsContainer) {
    skillsContainer.replaceChildren(...SKILLS.map(createSkillCard));
  }

  let activeCategory = 'all';

  if (!filtersContainer || !gridContainer) {
    return;
  }

  function renderCards() {
    const filtered =
      activeCategory === 'all'
        ? PROJECTS
        : PROJECTS.filter((project) => project.category === activeCategory);

    gridContainer.replaceChildren(...filtered.map(createProjectCard));
  }

  function renderFilters() {
    const buttons = PROJECT_FILTERS.map((filter) =>
      createFilterButton(filter, filter.id === activeCategory)
    );

    filtersContainer.replaceChildren(...buttons);

    filtersContainer.querySelectorAll('.filter-btn').forEach((button) => {
      button.addEventListener('click', () => {
        activeCategory = button.dataset.filter || 'all';
        renderFilters();
        renderCards();
      });
    });
  }

  renderFilters();
  renderCards();
}