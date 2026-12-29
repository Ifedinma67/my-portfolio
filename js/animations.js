/* ==========================================================================
   js/animations.js
   Scroll reveals, reduced-motion handling, and image fallback support
   ========================================================================== */

function revealElement(el) {
  el.classList.add('is-visible');
}

function initImageFallbacks() {
  document.querySelectorAll('img[data-fallback]').forEach((img) => {
    const fallbackSrc = img.dataset.fallback;
    if (!fallbackSrc) {
      return;
    }

    const applyFallback = () => {
      if (img.dataset.fallbackApplied === 'true') {
        return;
      }
      img.dataset.fallbackApplied = 'true';
      img.src = fallbackSrc;
    };

    img.addEventListener('error', applyFallback, { once: true });

    if (img.complete && img.naturalWidth === 0) {
      applyFallback();
    }
  });
}

export function initAnimations() {
  initImageFallbacks();

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = Array.from(document.querySelectorAll('.reveal'));

  if (!targets.length) {
    return;
  }

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    targets.forEach(revealElement);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          revealElement(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -24px 0px'
    }
  );

  targets.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      revealElement(el);
      observer.unobserve(el);
    } else {
      observer.observe(el);
    }
  });
}