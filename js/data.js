/* ==========================================================================
   js/data.js
   Project, filter, and skill data
   ========================================================================== */

export const PROJECT_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'front-end', label: 'Front-End' },
  { id: 'node', label: 'Node.js' }
];

export const PROJECTS = [
  {
    title: "Frankie's Bite",
    category: 'front-end',
    summary:
      'Responsive food ordering web application featuring Naira pricing, category filtering, an interactive cart, and direct WhatsApp checkout.',
    tags: ['HTML', 'CSS', 'JavaScript', 'WhatsApp Checkout'],
    liveUrl: 'https://ifedinma67.github.io/frankie-s-bite/',
    ctaLabel: 'Live Demo'
  },
  {
    title: 'API & Booking Starter (Node.js)',
    category: 'node',
    summary:
      'Structured Express/Node.js service blueprint for inquiry routing, validation, and booking workflows ready for deployment.',
    tags: ['Node.js', 'REST API', 'Validation'],
    liveUrl: '#contact',
    ctaLabel: 'Request Details'
  },
  {
    title: 'Groove & Rudiment Practice Log',
    category: 'front-end',
    summary:
      'Minimalist session tracker designed for tempo notes, African praise groove ideas, and live set preparation.',
    tags: ['UI Design', 'JavaScript', 'Responsive'],
    liveUrl: '#music',
    ctaLabel: 'Explore Music'
  }
];

export const SKILLS = [
  {
    title: 'Front-End Web',
    items: ['Semantic HTML5', 'Modular CSS & Grid', 'Vanilla JavaScript (ES Modules)', 'Responsive UI']
  },
  {
    title: 'Back-End (JavaScript)',
    items: ['Node.js', 'REST API Design', 'Form & Inquiry Workflows', 'Git & GitHub Pages']
  },
  {
    title: 'Percussion & Live Craft',
    items: ['Drum Kit & Rudiments', 'Bongo & Conga', 'African Praise Grooves', 'Session & Stage Readiness']
  }
];