(() => {
  'use strict';
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  toggle.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  toggle.addEventListener('click', () => {
    const dark = root.dataset.theme !== 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    toggle.setAttribute('aria-pressed', String(dark));
    try { localStorage.setItem('gtp-theme', root.dataset.theme); } catch {}
  });

  const menu = document.querySelector('.menu-toggle');
  const nav = document.getElementById('main-nav');
  const menuOpen = () => menu.getAttribute('aria-expanded') === 'true';
  const closeMenu = () => menu.setAttribute('aria-expanded', 'false');
  menu.addEventListener('click', () => menu.setAttribute('aria-expanded', String(!menuOpen())));
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) closeMenu();
  });
  document.addEventListener('focusin', event => {
    if (!nav.contains(event.target) && event.target !== menu) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuOpen()) {
      closeMenu();
      menu.focus();
    }
  });
  window.matchMedia('(max-width: 800px)').addEventListener('change', closeMenu);

  const gallery = document.querySelector('.gallery');
  if (gallery) {
    const slides = gallery.querySelectorAll('figure');
    const [previous, next] = gallery.querySelectorAll('button');
    let index = 0;
    const step = delta => {
      slides[index].hidden = true;
      index = (index + delta + slides.length) % slides.length;
      slides[index].hidden = false;
    };
    previous.addEventListener('click', () => step(-1));
    next.addEventListener('click', () => step(1));
    gallery.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft') step(-1);
      if (event.key === 'ArrowRight') step(1);
    });
    let start;
    gallery.addEventListener('touchstart', event => {
      start = event.touches.length === 1 ? event.touches[0] : null;
    }, { passive: true });
    gallery.addEventListener('touchend', event => {
      if (!start) return;
      const end = event.changedTouches[0];
      const distance = end.clientX - start.clientX;
      if (Math.abs(distance) > Math.max(48, Math.abs(end.clientY - start.clientY))) {
        step(distance < 0 ? 1 : -1);
      }
      start = null;
    });
  }

  const figures = document.querySelectorAll('.paper__fig img');
  if (!figures.length) return;

  const box = document.createElement('dialog');
  box.className = 'lightbox';
  box.setAttribute('aria-label', 'Publication figure');
  box.innerHTML = '<button type="button" class="lightbox__close" aria-label="Close">×</button><figure class="lightbox__fig"><img alt=""><figcaption></figcaption></figure>';
  document.body.appendChild(box);
  const big = box.querySelector('img');
  const caption = box.querySelector('figcaption');
  figures.forEach(img => {
    const open = () => {
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      caption.textContent = img.alt;
      box.showModal();
    };
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.addEventListener('click', open);
    img.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        open();
      }
    });
  });
  box.addEventListener('click', event => {
    if (event.target === box || event.target.closest('button')) box.close();
  });
})();
