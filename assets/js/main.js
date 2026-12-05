'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initReveal();
  initParallax();
  initAccordion();
  initGalleryFilter();
  initLightbox();
  setActiveNavLink();
});

/* ── Nav: transparent → solid after 80px scroll ── */
function initNav() {
  const nav = document.getElementById('main-nav');
  if (!nav) return;

  const logo = nav.querySelector('.nav__logo-image');
  const toggle = document.getElementById('nav-toggle');
  const mobileNav = document.getElementById('nav-mobile');
  const overlay = document.getElementById('nav-overlay');

  function updateLogo() {
    if (!logo) return;

    const prefersLightSurface = nav.classList.contains('nav--light') && !nav.classList.contains('nav--solid');
    logo.src = prefersLightSurface ? logo.dataset.logoLight : logo.dataset.logoDark;
  }

  function updateNav() {
    if (window.scrollY > 80) {
      nav.classList.remove('nav--transparent');
      nav.classList.add('nav--solid');
    } else {
      nav.classList.remove('nav--solid');
      nav.classList.add('nav--transparent');
    }

    updateLogo();
  }

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => { updateNav(); ticking = false; });
      ticking = true;
    }
  }, { passive: true });

  updateNav();

  if (toggle && mobileNav && overlay) {
    const openNav = () => {
      toggle.classList.add('open');
      mobileNav.classList.add('open');
      overlay.classList.add('open');
      document.body.classList.add('nav-open');
      toggle.setAttribute('aria-expanded', 'true');
    };
    const closeNav = () => {
      toggle.classList.remove('open');
      mobileNav.classList.remove('open');
      overlay.classList.remove('open');
      document.body.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', () =>
      mobileNav.classList.contains('open') ? closeNav() : openNav()
    );
    overlay.addEventListener('click', closeNav);

    document.querySelectorAll('.nav__mobile-link').forEach(link =>
      link.addEventListener('click', closeNav)
    );

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeNav();
    });
  }
}

/* ── IntersectionObserver reveal ── */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
}

/* ── Parallax — homepage hero only ── */
function initParallax() {
  const hero = document.querySelector('.hero--parallax');
  if (!hero) return;
  const bg = hero.querySelector('.hero__bg');
  if (!bg) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        bg.style.transform = `translateY(${window.scrollY * 0.3}px)`;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* ── FAQ accordion ── */
function initAccordion() {
  const items = document.querySelectorAll('.accordion__item');
  if (!items.length) return;

  items.forEach(item => {
    const trigger = item.querySelector('.accordion__trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      items.forEach(i => {
        i.classList.remove('open');
        i.querySelector('.accordion__trigger').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ── Gallery filter ── */
function initGalleryFilter() {
  const filterBtns = document.querySelectorAll('[data-filter]');
  const galleryItems = document.querySelectorAll('[data-category]');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      galleryItems.forEach(item => {
        if (filter === 'all' || item.getAttribute('data-category') === filter) {
          item.style.display = '';
          setTimeout(() => item.classList.add('visible'), 10);
        } else {
          item.classList.remove('visible');
          item.style.display = 'none';
        }
      });
    });
  });
}

/* ── GLightbox init (gallery page only) ── */
function initLightbox() {
  if (typeof GLightbox === 'undefined') return;
  GLightbox({
    touchNavigation: true,
    loop: true,
    autoplayVideos: false,
    openEffect: 'fade',
    closeEffect: 'fade'
  });
}

/* ── Active nav link ── */
function setActiveNavLink() {
  const path = window.location.pathname;
  const file = path.split('/').pop() || 'index.html';

  document.querySelectorAll('.nav__link, .nav__mobile-link').forEach(link => {
    const href = link.getAttribute('href') || '';
    const linkFile = href.split('/').pop() || 'index.html';

    const isHome = (file === '' || file === 'index.html') &&
                   (href === '/' || href === 'index.html' || href === '../index.html' || href === './');
    const isMatch = linkFile === file;
    const isDirMatch = href.includes('design-direction') && path.includes('design-direction');

    if (isHome || isMatch || isDirMatch) {
      link.classList.add('active');
    }
  });
}
