(() => {
  'use strict';
  const root = document.documentElement;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- light / dark ---------- */
  const toggle = $('#themeToggle');
  const setTheme = theme => {
    root.dataset.theme = theme;
    if (toggle) toggle.setAttribute('aria-pressed', String(theme === 'dark'));
    try { localStorage.setItem('gtp-theme', theme); } catch (e) { /* storage may be unavailable */ }
  };
  if (toggle) {
    toggle.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
    toggle.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
  }

  /* ---------- reveal on scroll ---------- */
  const items = $$('[data-reveal]');
  if (calm || !('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('is-in'));
  } else {
    const watcher = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        watcher.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
    items.forEach(el => watcher.observe(el));
  }

  /* ---------- headings: words rise in one after another ---------- */
  const headings = $$('.hero__title, .display');
  headings.forEach(heading => {
    const words = [];
    const walk = node => {
      Array.from(node.childNodes).forEach(child => {
        if (child.nodeType === Node.TEXT_NODE) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const span = document.createElement('span');
            span.className = 'word';
            span.textContent = part;
            frag.appendChild(span);
            words.push(span);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          walk(child);
        }
      });
    };
    walk(heading);
    words.forEach((word, i) => word.style.setProperty('--i', i));
    heading.classList.add('is-split');
  });
  if (calm || !('IntersectionObserver' in window)) {
    headings.forEach(h => h.classList.add('is-in'));
  } else {
    const headingWatch = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        headingWatch.unobserve(entry.target);
      });
    }, { threshold: 0.15 });
    headings.forEach(h => headingWatch.observe(h));
  }

  /* ---------- hero: the research statement typed as code ---------- */
  const code = $('#heroCode');
  if (code && !calm) {
    const lines = $$('.ln', code);
    const texts = lines.map(line => line.textContent);
    const caret = document.createElement('span');
    caret.className = 'caret';
    lines.forEach(line => { line.textContent = ''; });
    let row = 0, col = 0;
    const step = () => {
      if (row >= lines.length) { caret.remove(); return; }
      if (col < texts[row].length) {
        col += 1;
        lines[row].textContent = texts[row].slice(0, col);
      } else {
        row += 1;
        col = 0;
      }
      if (row < lines.length) lines[row].appendChild(caret); else caret.remove();
      window.setTimeout(step, col === 0 ? 150 : 12);
    };
    window.setTimeout(step, 500);
  }

  /* ---------- hero: slow gene-regulatory-network drift ---------- */
  const canvas = $('#heroNet');
  const hero = $('.hero');
  if (canvas && hero) {
    const ctx = canvas.getContext('2d');
    const TAU = Math.PI * 2;
    const rand = (a, b) => a + Math.random() * (b - a);
    const nodes = [];
    const edges = [];
    let w = 0, h = 0, orbit = 0, tick = 0, visible = true;
    let colors = { node: '#0e7c76', edge: '#0d2a2c' };

    const seed = () => {
      nodes.length = 0;
      edges.length = 0;
      const count = w < 700 ? 70 : 180;
      for (let i = 0; i < count; i += 1) {
        const ring = i < count * 0.2 ? 0 : i < count * 0.58 ? 1 : 2;
        nodes.push({
          ring,
          scale: ring === 0 ? rand(0.06, 0.34) : ring === 1 ? rand(0.35, 0.7) : rand(0.72, 1.04),
          angle: rand(0, TAU),
          wobble: rand(-18, 18),
          size: ring === 0 ? rand(2, 3.8) : ring === 1 ? rand(1.2, 2.5) : rand(0.8, 1.8),
          phase: rand(0, TAU),
          speed: rand(0.00014, 0.0007) * (ring === 0 ? 0.75 : ring === 1 ? 1 : 1.2),
          x: 0,
          y: 0
        });
      }
      for (let i = 0; i < count; i += 1) {
        const near = [];
        for (let j = 0; j < count; j += 1) {
          if (i === j) continue;
          const a = nodes[i], b = nodes[j];
          const dx = Math.cos(a.angle) * a.scale - Math.cos(b.angle) * b.scale;
          const dy = Math.sin(a.angle) * a.scale - Math.sin(b.angle) * b.scale;
          near.push([dx * dx + dy * dy, j]);
        }
        near.sort((p, q) => p[0] - q[0]);
        for (let k = 0; k < 7; k += 1) {
          if (near[k][1] > i) edges.push({ a: i, b: near[k][1], phase: rand(0, TAU), bright: Math.random() < 0.16 });
        }
      }
    };

    const fit = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      orbit = Math.min(w, h) * 0.46;
      seed();
    };

    const readColors = () => {
      const cs = getComputedStyle(root);
      colors = {
        node: cs.getPropertyValue('--net-node').trim() || colors.node,
        edge: cs.getPropertyValue('--net-edge').trim() || colors.edge
      };
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const cx = w < 980 ? w * 0.5 : w * 0.72, cy = h * 0.5, turn = tick * 0.00012;
      for (const n of nodes) {
        n.angle += n.speed;
        const theta = n.angle + turn * (n.ring === 0 ? 1.45 : n.ring === 1 ? 1 : 0.72);
        const ex = orbit * (1.24 - n.ring * 0.1), ey = orbit * (0.8 - n.ring * 0.08);
        const noise = Math.sin(tick * 0.001 + n.phase) * n.wobble;
        n.x = cx + Math.cos(theta) * ex * n.scale + Math.cos(theta * 3.1) * noise;
        n.y = cy + Math.sin(theta) * ey * n.scale + Math.sin(theta * 2.2) * noise * 0.52;
      }
      ctx.lineWidth = 0.8;
      for (const e of edges) {
        const a = nodes[e.a], b = nodes[e.b];
        const dx = b.x - a.x, dy = b.y - a.y, dist = Math.hypot(dx, dy);
        if (dist > orbit * 0.42) continue;
        const shimmer = (Math.sin(tick * 0.002 + e.phase) + 1) * 0.5;
        ctx.globalAlpha = e.bright ? 0.2 + shimmer * 0.14 : 0.06 + shimmer * 0.06;
        ctx.strokeStyle = e.bright ? colors.node : colors.edge;
        ctx.setLineDash(e.bright ? [5, 8] : [2, 8]);
        ctx.lineDashOffset = -tick * 0.03;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        const bend = Math.sin(e.phase + tick * 0.001) * 12;
        ctx.quadraticCurveTo((a.x + b.x) / 2 - dy / dist * bend, (a.y + b.y) / 2 + dx / dist * bend, b.x, b.y);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      nodes.forEach((n, i) => {
        const pulse = (Math.sin(tick * 0.003 + n.phase) + 1) * 0.5;
        const hot = i % 17 === 0 || n.ring === 0;
        ctx.globalAlpha = hot ? 0.55 + pulse * 0.2 : 0.2 + pulse * 0.12;
        ctx.fillStyle = hot ? colors.node : colors.edge;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.size + pulse * 0.5, 0, TAU);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    };

    const frame = () => {
      requestAnimationFrame(frame);
      if (!visible) return;
      tick += 1;
      draw();
    };

    fit();
    readColors();
    window.addEventListener('resize', fit);
    new MutationObserver(readColors).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(hero);
    }
    if (calm) { tick = 400; draw(); } else { requestAnimationFrame(frame); }
  }

  /* ---------- figure lightbox ---------- */
  const figures = $$('.paper__fig img, .theme__fig img');
  if (figures.length) {
    const box = document.createElement('div');
    box.className = 'lightbox';
    box.hidden = true;
    box.innerHTML = '<button type="button" class="lightbox__close" aria-label="Close">×</button><figure class="lightbox__fig"><img alt=""><figcaption></figcaption></figure>';
    document.body.appendChild(box);
    const big = $('img', box), caption = $('figcaption', box), closeBtn = $('.lightbox__close', box);
    let restore = null;
    const open = img => {
      restore = document.activeElement;
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      caption.textContent = img.alt;
      box.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    };
    const close = () => {
      box.hidden = true;
      document.body.style.overflow = '';
      if (restore) restore.focus();
    };
    figures.forEach(img => {
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.addEventListener('click', () => open(img));
      img.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(img); }
      });
    });
    closeBtn.addEventListener('click', close);
    box.addEventListener('click', e => { if (e.target === box) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) close(); });
  }
})();
