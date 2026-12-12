(() => {
  'use strict';

  /* Virtual cell: a schematic, animated model on the home page.
     Inside the cell: ATAC (open chromatin) -> transcriptome (mRNA) -> proteome -> metabolome.
     Around the cell: a ring of documents (literature knowledge) feeding in, and a marker
     that circles the cell once per analysis cycle (load, measure, infer, perturb, explain).
     The drawing is an illustration, not data. It carries no text: the legend under it
     names the layers, and the legend is what the visitor reads. */

  const root = document.documentElement;
  const canvas = document.getElementById('vcellCanvas');
  const section = document.getElementById('virtual-cell');
  if (!canvas || !section) return;

  const ctx = canvas.getContext('2d');
  const TAU = Math.PI * 2;
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const STEPS = 5;
  const STEP_TIME = 2.4;
  const LAYERS = ['atac', 'rna', 'protein', 'metabolite', 'literature', 'analysis'];
  const CAPTIONS = {
    atac: '01 ATAC. Where the chromatin is open, and which genes can be transcribed.',
    rna: '02 Transcriptome. The mRNA that the open chromatin produces.',
    protein: '03 Proteome. The proteins translated from those transcripts.',
    metabolite: '04 Metabolome. The small molecules that those proteins act on.',
    literature: '05 Literature. What published work already knows, feeding into the model.',
    analysis: '06 Automated analysis. A loop that loads the cell, measures it, infers the network, perturbs a gene and explains the result.'
  };
  const HALO = 10;
  const PATH_ANGLES = [0.3, 0.58, 0.86, 1.14, 1.42, 1.7];

  /* ---------- helpers ---------- */
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, u) => a + (b - a) * u;
  const smooth = u => { const x = clamp(u, 0, 1); return x * x * (3 - 2 * x); };
  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const range = (a, b) => a + rnd() * (b - a);
  const hexToRgb = hex => {
    const h = hex.replace('#', '');
    const full = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
    const n = parseInt(full, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };

  /* ---------- colours (follow the page theme) ---------- */
  let C = null;
  const readColors = () => {
    const cs = getComputedStyle(root);
    const rgb = {};
    ['bg', 'ink', 'ink-2', 'ink-3', 'faint', 'line', 'accent', 'accent-2', 'ochre'].forEach(name => {
      rgb[name] = hexToRgb(cs.getPropertyValue('--' + name).trim() || '#000000');
    });
    C = { rgb, dark: root.dataset.theme === 'dark' };
  };
  const col = (name, a) => { const c = C.rgb[name]; return `rgba(${c[0]},${c[1]},${c[2]},${clamp(a, 0, 1)})`; };

  /* ---------- state ---------- */
  let L = null, scale = 1, dpr = 1;
  let time = 20, stage = 1, stageT = STEP_TIME * 0.45;
  let perturb = 0, pulse = 0, hover = null, locked = null, focus = null;
  let intro = calm ? 1 : 0, started = calm;
  const I = { cell: 1, inner: 1, cols: 1 };
  let parX = 0, parY = 0, parTX = 0, parTY = 0;
  const ripples = [];
  const alpha = {};
  LAYERS.forEach(k => { alpha[k] = 1; });

  const loci = [
    { a: -2.55, base: 0.5, w: 0.42, p: 0.3 },
    { a: -1.35, base: 0.32, w: 0.31, p: 2.1 },
    { a: -0.12, base: 0.4, w: 0.38, p: 3.6, gene: true },
    { a: 1.3, base: 0.3, w: 0.27, p: 4.9 },
    { a: 2.5, base: 0.55, w: 0.46, p: 5.7 }
  ];
  loci.forEach((l, i) => { l.i = i; l.open = l.base; l.x = 0; l.y = 0; });
  const proteins = Array.from({ length: 30 }, () => ({
    a: range(0, TAU), r: range(0, 1), ph: range(0, TAU),
    sp: range(0.02, 0.06) * (rnd() < 0.5 ? -1 : 1), size: range(4.8, 6.2), x: 0, y: 0
  }));
  const tfs = [
    { locus: 0, ha: -2.75, w: 0.33, ph: 0.4, u: 0, bound: 0, x: 0, y: 0 },
    { locus: 4, ha: 2.75, w: 0.27, ph: 2.6, u: 0, bound: 0, x: 0, y: 0 }
  ];
  let pathNodes = [];

  /* ---------- geometry ---------- */
  const fit = () => {
    const cw = canvas.parentElement.clientWidth;
    if (!cw) return;
    const W = cw >= 700 ? 880 : clamp(880 - (700 - cw) * 0.5, 620, 880);
    L = { W, H: 620, cx: W / 2, cy: 310, R: 212, nR: 94, halo: 58, orbit: 24, nx: W / 2 - 6, ny: 306 };
    scale = cw / L.W;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const ch = Math.round(L.H * scale);
    canvas.style.height = ch + 'px';
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
    ctx.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
    pathNodes = PATH_ANGLES.map(th => ({ th, x: L.cx + Math.cos(th) * L.R * 0.8, y: L.cy + Math.sin(th) * L.R * 0.8 }));
    update(0);
    draw();
  };

  /* ---------- simulation ---------- */
  const wobble = (th, t, s, amp) => 1 + amp * (0.5 * Math.sin(3 * th + t * 0.45 + s) + 0.3 * Math.sin(5 * th - t * 0.6 + s * 1.7) + 0.2 * Math.sin(8 * th + t * 0.8 + s * 2.3));
  const edge = th => L.R * wobble(th, time, 1.3, 0.032);

  const update = dt => {
    time += dt;
    stageT += dt;
    if (stageT >= STEP_TIME) { stageT -= STEP_TIME; setStage((stage + 1) % STEPS); }
    if (started && intro < 1) intro = Math.min(1, intro + dt / 2.6);
    const ease = u => 1 - Math.pow(1 - clamp(u, 0, 1), 3);
    I.cell = ease(intro / 0.6);
    I.inner = ease((intro - 0.2) / 0.55);
    I.cols = ease((intro - 0.45) / 0.55);
    parX += (parTX - parX) * Math.min(1, dt * 5);
    parY += (parTY - parY) * Math.min(1, dt * 5);
    perturb = Math.max(0, perturb - dt * 0.15);
    pulse = Math.max(0, pulse - dt * 1.3);
    LAYERS.forEach(k => { alpha[k] += ((focus && focus !== k ? 0.14 : 1) - alpha[k]) * Math.min(1, dt * 9); });
    for (let i = ripples.length - 1; i >= 0; i -= 1) {
      ripples[i].age += dt;
      if (ripples[i].age > 2) ripples.splice(i, 1);
    }
    tfs.forEach(tf => {
      tf.u = 0.5 + 0.5 * Math.sin(time * tf.w + tf.ph);
      const e = smooth(tf.u), l = loci[tf.locus];
      const hx = L.cx + Math.cos(tf.ha) * L.R * 0.62, hy = L.cy + Math.sin(tf.ha) * L.R * 0.62;
      tf.x = lerp(hx, l.x, e);
      tf.y = lerp(hy, l.y, e) - Math.sin(e * Math.PI) * 14;
      tf.bound = smooth((tf.u - 0.7) / 0.3);
    });
    loci.forEach(l => {
      let o = l.base + 0.24 * Math.sin(time * l.w + l.p);
      tfs.forEach(tf => { if (tf.locus === l.i) o += 0.3 * tf.bound; });
      if (l.gene) o += perturb * 0.55 + pulse * 0.4;
      l.open = clamp(o, 0.06, 1);
      l.x = L.nx + Math.cos(l.a) * L.nR * 0.76;
      l.y = L.ny + Math.sin(l.a) * L.nR * 0.76;
    });
    proteins.forEach(p => {
      p.a += p.sp * dt * (1 + perturb * 1.5);
      const rad = lerp(L.nR + 40, L.R - 42, p.r);
      p.x = L.cx + Math.cos(p.a) * rad + 5 * Math.sin(time * 0.5 + p.ph);
      p.y = L.cy + Math.sin(p.a) * rad + 5 * Math.cos(time * 0.43 + p.ph);
    });
  };

  const setStage = i => {
    stage = i;
    if (i === 3) { perturb = Math.max(perturb, 0.85); pulse = 1; ripples.push({ age: 0 }); }
  };

  /* ---------- drawing primitives ---------- */
  const blobPath = (cx, cy, r, t, s, amp, steps) => {
    const n = steps || 64, pts = [];
    for (let i = 0; i < n; i += 1) {
      const th = (i / n) * TAU, rr = r * wobble(th, t, s, amp);
      pts.push([cx + Math.cos(th) * rr, cy + Math.sin(th) * rr]);
    }
    ctx.beginPath();
    const last = pts[n - 1];
    ctx.moveTo((last[0] + pts[0][0]) / 2, (last[1] + pts[0][1]) / 2);
    for (let i = 0; i < n; i += 1) {
      const p = pts[i], q = pts[(i + 1) % n];
      ctx.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
    }
    ctx.closePath();
  };
  const roundRect = (x, y, w, h, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h); ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r); ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  };
  const hexagon = (x, y, r, rot) => {
    ctx.beginPath();
    for (let i = 0; i < 6; i += 1) {
      const th = rot + i * TAU / 6, px = x + Math.cos(th) * r, py = y + Math.sin(th) * r;
      if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py);
    }
    ctx.closePath();
  };
  const dot = (x, y, r, color) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = color; ctx.fill(); };
  const proteinShape = (x, y, s, ph, a, hot) => {
    blobPath(x, y, s, time * 0.5 + ph, ph, 0.17, 14);
    ctx.fillStyle = hot ? col('accent', 0.24 * a) : col('bg', 0.94 * a);
    ctx.fill();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = hot ? col('accent', 0.95 * a) : col('ink', 0.85 * a);
    ctx.stroke();
    if (!hot) dot(x + s * 0.2, y - s * 0.1, s * 0.24, col('accent', 0.85 * a));
  };

  /* ---------- inside the cell ---------- */
  const drawCell = base => {
    const g = ctx.createRadialGradient(L.cx, L.cy, L.nR * 0.4, L.cx, L.cy, L.R * 1.06);
    g.addColorStop(0, col('accent', (C.dark ? 0.16 : 0.11) * base));
    g.addColorStop(1, col('accent', (C.dark ? 0.05 : 0.03) * base));
    blobPath(L.cx, L.cy, L.R, time, 1.3, 0.032);
    ctx.fillStyle = g; ctx.fill();
    ctx.lineWidth = 1.8; ctx.strokeStyle = col('ink', 0.95 * base); ctx.stroke();
    blobPath(L.cx, L.cy, L.R - 8, time, 1.3, 0.032);
    ctx.lineWidth = 1.2; ctx.strokeStyle = col('ink', 0.38 * base);
    ctx.setLineDash([2, 8]); ctx.lineDashOffset = -time * 9; ctx.stroke(); ctx.setLineDash([]);
  };

  const drawNucleus = base => {
    blobPath(L.nx, L.ny, L.nR, time * 0.8, 4.1, 0.035);
    ctx.fillStyle = col('accent', (C.dark ? 0.14 : 0.1) * base); ctx.fill();
    ctx.lineWidth = 1.4; ctx.strokeStyle = col('ink', 0.9 * base); ctx.stroke();
    blobPath(L.nx, L.ny, L.nR - 6, time * 0.8, 4.1, 0.035);
    ctx.lineWidth = 1; ctx.strokeStyle = col('ink', 0.3 * base);
    ctx.setLineDash([1.5, 9]); ctx.lineDashOffset = time * 6; ctx.stroke(); ctx.setLineDash([]);
  };

  const drawChromatin = k => {
    const a = alpha.atac * k;
    ctx.lineWidth = 0.9; ctx.strokeStyle = col('ink-3', 0.34 * a);
    [[0.76, 2.2, 0.05], [0.44, 5.4, 0.1]].forEach(([r, s, amp], i) => {
      ctx.save();
      ctx.translate(L.nx, L.ny); ctx.rotate(time * 0.03 * (i % 2 ? -1 : 1) + i); ctx.translate(-L.nx, -L.ny);
      blobPath(L.nx, L.ny, L.nR * r, time * 0.5, s, amp, 48);
      ctx.stroke();
      ctx.restore();
    });
    loci.forEach(l => {
      const th = l.a, o = l.open;
      ctx.beginPath(); ctx.arc(L.nx, L.ny, L.nR * 0.76, th - 0.17, th + 0.17);
      ctx.lineWidth = 3.2; ctx.lineCap = 'round'; ctx.strokeStyle = col('accent', (0.3 + 0.7 * o) * a); ctx.stroke();
      ctx.lineCap = 'butt';
      const rb = L.nR + 12;
      ctx.beginPath(); ctx.arc(L.nx, L.ny, rb, th - 0.24, th + 0.24);
      ctx.lineWidth = 1; ctx.strokeStyle = col('accent', 0.4 * a); ctx.stroke();
      for (let i = 0; i < 9; i += 1) {
        const u = (i - 4) / 4, shape = Math.exp(-u * u * 2.4);
        const jitter = 0.75 + 0.25 * Math.sin(time * 2.1 + i * 1.7 + l.p);
        const h = 3 + 19 * o * shape * jitter, ang = th + u * 0.22;
        ctx.beginPath();
        ctx.moveTo(L.nx + Math.cos(ang) * rb, L.ny + Math.sin(ang) * rb);
        ctx.lineTo(L.nx + Math.cos(ang) * (rb + h), L.ny + Math.sin(ang) * (rb + h));
        ctx.lineWidth = 1.7; ctx.strokeStyle = col('accent', (0.5 + 0.5 * o) * a); ctx.stroke();
      }
      if (C.dark) dot(l.x, l.y, 7, col('accent', 0.2 * a * o));
      dot(l.x, l.y, 3.4, col('accent', a));
    });
  };

  const drawNetwork = k => {
    const a = alpha.analysis * k;
    [[0, 2], [4, 2], [2, 3]].forEach(([i, j], n) => {
      const p = loci[i], q = loci[j];
      const cxp = lerp((p.x + q.x) / 2, L.nx, 0.55), cyp = lerp((p.y + q.y) / 2, L.ny, 0.55);
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.quadraticCurveTo(cxp, cyp, q.x, q.y);
      ctx.lineWidth = 1.1; ctx.strokeStyle = col('accent', 0.5 * a);
      ctx.setLineDash([3, 5]); ctx.lineDashOffset = -time * 10; ctx.stroke(); ctx.setLineDash([]);
      const u = (time * 0.35 + n * 0.37) % 1, v = 1 - u;
      dot(v * v * p.x + 2 * v * u * cxp + u * u * q.x, v * v * p.y + 2 * v * u * cyp + u * u * q.y, 2, col('accent', 0.95 * a));
    });
  };

  const drawTranscripts = k => {
    const a = alpha.rna * k;
    ctx.lineWidth = 1.5; ctx.lineCap = 'round';
    loci.forEach((l, li) => {
      const tx = L.cx + Math.cos(l.a) * L.R * 0.64, ty = L.cy + Math.sin(l.a) * L.R * 0.64;
      const ang = Math.atan2(ty - l.y, tx - l.x);
      for (let n = 0; n < 4; n += 1) {
        const vis = clamp(l.open * 2.6 + 1.4 - n, 0, 1);
        if (vis <= 0.01) continue;
        const u = (time * 0.085 + n / 4 + li * 0.23) % 1, e = smooth(u);
        const side = Math.sin(time * 0.9 + n * 2.1 + li) * 6;
        const px = lerp(l.x, tx, e) + Math.cos(ang + Math.PI / 2) * side;
        const py = lerp(l.y, ty, e) + Math.sin(ang + Math.PI / 2) * side;
        const fade = Math.min(1, u * 6, (1 - u) * 5) * vis;
        ctx.beginPath();
        for (let s = 0; s <= 10; s += 1) {
          const v = (s / 10 - 0.5) * 22, w = Math.sin(s * 1.25 + time * 5 + n) * 2.5;
          const sx = px + Math.cos(ang) * v - Math.sin(ang) * w, sy = py + Math.sin(ang) * v + Math.cos(ang) * w;
          if (s === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
        }
        ctx.strokeStyle = col('ink', 0.88 * a * fade); ctx.stroke();
      }
    });
    ctx.lineCap = 'butt';
  };

  const drawProteins = k => {
    const a = alpha.protein * k, active = 12 + perturb * 16;
    proteins.forEach((p, i) => {
      const v = clamp(active - i, 0, 1);
      if (v <= 0.01) return;
      proteinShape(p.x, p.y, p.size * (0.6 + 0.4 * v), p.ph, a * v, false);
    });
    tfs.forEach(tf => {
      const l = loci[tf.locus];
      const hx = L.cx + Math.cos(tf.ha) * L.R * 0.62, hy = L.cy + Math.sin(tf.ha) * L.R * 0.62;
      ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(tf.x, tf.y);
      ctx.lineWidth = 1; ctx.strokeStyle = col('ink-3', 0.5 * a); ctx.setLineDash([2, 6]); ctx.stroke(); ctx.setLineDash([]);
      if (C.dark) dot(tf.x, tf.y, 10, col('accent', 0.22 * a));
      dot(tf.x, tf.y, 5.8, col('accent', 0.95 * a));
      dot(tf.x, tf.y, 2.2, col('bg', 0.9 * a));
      if (tf.bound > 0.05) {
        ctx.beginPath(); ctx.arc(l.x, l.y, 8 + 3 * tf.bound, 0, TAU);
        ctx.lineWidth = 1; ctx.strokeStyle = col('accent', 0.55 * a * tf.bound); ctx.stroke();
      }
    });
  };

  const drawMetabolites = k => {
    const a = alpha.metabolite * k, pa = alpha.protein * k;
    const first = pathNodes[0], last = pathNodes[pathNodes.length - 1];
    const t0 = first.th - 0.1, t1 = last.th + 0.1;
    const up = [L.cx + Math.cos(t0) * edge(t0) * 0.97, L.cy + Math.sin(t0) * edge(t0) * 0.97];
    const out = [L.cx + Math.cos(t1) * edge(t1) * 0.97, L.cy + Math.sin(t1) * edge(t1) * 0.97];
    ctx.lineWidth = 1.3; ctx.strokeStyle = col('ochre', 0.6 * a);
    ctx.beginPath(); ctx.moveTo(up[0], up[1]); ctx.lineTo(first.x, first.y);
    pathNodes.forEach(n => ctx.lineTo(n.x, n.y));
    ctx.lineTo(out[0], out[1]); ctx.stroke();
    for (let i = 0; i < pathNodes.length - 1; i += 1) {
      const p = pathNodes[i], q = pathNodes[i + 1];
      proteinShape((p.x + q.x) / 2, (p.y + q.y) / 2, 4.8, i * 1.9, pa, true);
      for (let n = 0; n < 2; n += 1) {
        const u = (time * (0.2 + 0.3 * perturb) + n * 0.5 + i * 0.17) % 1;
        dot(lerp(p.x, q.x, u), lerp(p.y, q.y, u), 2.5, col('ochre', 0.95 * a * Math.min(1, u * 5, (1 - u) * 5)));
      }
    }
    const uu = (time * 0.3) % 1, uo = (time * 0.3 + 0.5) % 1;
    dot(lerp(up[0], first.x, uu), lerp(up[1], first.y, uu), 2.5, col('ochre', 0.9 * a));
    dot(lerp(last.x, out[0], uo), lerp(last.y, out[1], uo), 2.5, col('ochre', 0.9 * a));
    pathNodes.forEach((n, i) => {
      hexagon(n.x, n.y, 8.5, time * 0.15 + i);
      ctx.fillStyle = col('ochre', 0.18 * a); ctx.fill();
      ctx.lineWidth = 1.4; ctx.strokeStyle = col('ochre', 0.95 * a); ctx.stroke();
    });
    // signal from the pathway back to a transcription factor
    const tf = tfs[1];
    const hx = L.cx + Math.cos(tf.ha) * L.R * 0.62, hy = L.cy + Math.sin(tf.ha) * L.R * 0.62;
    const mx = (last.x + hx) / 2, my = Math.max(last.y, hy) + 18;
    ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.quadraticCurveTo(mx, my, hx, hy);
    ctx.lineWidth = 1.1; ctx.strokeStyle = col('ochre', 0.5 * a); ctx.setLineDash([2, 6]); ctx.lineDashOffset = -time * 8; ctx.stroke(); ctx.setLineDash([]);
    const us = (time * 0.25) % 1, vs = 1 - us;
    dot(vs * vs * last.x + 2 * vs * us * mx + us * us * hx, vs * vs * last.y + 2 * vs * us * my + us * us * hy, 2.2, col('ochre', 0.9 * a));
  };

  const drawRipples = k => {
    const g = loci[2], a = alpha.atac * k;
    ripples.forEach(r => {
      const u = r.age / 2;
      ctx.beginPath(); ctx.arc(g.x, g.y, 8 + u * L.R * 0.8, 0, TAU);
      ctx.lineWidth = 1.2; ctx.strokeStyle = col('accent', 0.5 * (1 - u) * a); ctx.stroke();
    });
    if (pulse > 0.01) {
      ctx.beginPath(); ctx.arc(g.x, g.y, 6 + (1 - pulse) * 16, 0, TAU);
      ctx.lineWidth = 1.5; ctx.strokeStyle = col('accent', 0.8 * pulse * a); ctx.stroke();
    }
  };

  /* ---------- around the cell ---------- */
  // literature knowledge: a slowly turning ring of documents, each feeding the cell
  const drawHalo = k => {
    const a = alpha.literature * k, rh = L.R + L.halo, rot = time * 0.02, gap = 0.15;
    ctx.lineWidth = 1; ctx.strokeStyle = col('ink-3', 0.26 * a); ctx.setLineDash([2, 6]);
    for (let i = 0; i < HALO; i += 1) {
      const t0 = rot + (i / HALO) * TAU + gap, t1 = rot + ((i + 1) / HALO) * TAU - gap;
      ctx.beginPath(); ctx.arc(L.cx, L.cy, rh, t0, t1); ctx.stroke();
      const u = (time * 0.22 + i * 0.31) % 1, th = lerp(t0, t1, u);
      dot(L.cx + Math.cos(th) * rh, L.cy + Math.sin(th) * rh, 1.6, col('ink-3', 0.7 * a * Math.min(1, u * 6, (1 - u) * 6)));
    }
    ctx.setLineDash([]);
    for (let i = 0; i < HALO; i += 1) {
      const born = clamp((k * 1.7 - (i / HALO) * 0.7) * 2.2, 0, 1);
      if (born <= 0.01) continue;
      const th = rot + (i / HALO) * TAU;
      const x = L.cx + Math.cos(th) * rh, y = L.cy + Math.sin(th) * rh;
      const mr = edge(th), mx = L.cx + Math.cos(th) * mr, my = L.cy + Math.sin(th) * mr;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(mx, my);
      ctx.lineWidth = 1; ctx.strokeStyle = col('accent', 0.22 * a * born); ctx.stroke();
      const u = (time * 0.4 + i * 0.37) % 1;
      dot(lerp(x, mx, u), lerp(y, my, u), 2.3, col('accent', 0.9 * a * born * Math.min(1, u * 5, (1 - u) * 5)));
      ctx.save();
      ctx.translate(x, y); ctx.rotate(th + Math.PI / 2); ctx.scale(born, born);
      roundRect(-7, -9, 14, 18, 2);
      ctx.fillStyle = col('bg', 0.97); ctx.fill();
      ctx.lineWidth = 1; ctx.strokeStyle = col('ink-3', 0.65 * a); ctx.stroke();
      ctx.fillStyle = col('accent', 0.9 * a); ctx.fillRect(-4.4, -6, 1.8, 12);
      ctx.lineWidth = 1.3; ctx.lineCap = 'round'; ctx.strokeStyle = col('ink-3', 0.45 * a);
      ctx.beginPath(); ctx.moveTo(-0.6, -4.2); ctx.lineTo(4.2, -4.2); ctx.moveTo(-0.6, 0); ctx.lineTo(2.6, 0); ctx.moveTo(-0.6, 4.2); ctx.lineTo(4.2, 4.2); ctx.stroke();
      ctx.lineCap = 'butt';
      ctx.restore();
    }
  };

  // automated analysis: a marker circles the cell once per cycle and reads it
  const stageTarget = i => {
    if (i === 0) { const th = -0.9; return [L.cx + Math.cos(th) * edge(th), L.cy + Math.sin(th) * edge(th)]; }
    if (i === 2) return [L.nx, L.ny];
    if (i === 3) return [loci[2].x, loci[2].y];
    return [L.cx, L.cy];
  };

  const drawOrbit = k => {
    const a = alpha.analysis * k, ro = L.R + L.orbit;
    const th = -Math.PI / 2 + ((stage + stageT / STEP_TIME) / STEPS) * TAU;
    ctx.beginPath(); ctx.arc(L.cx, L.cy, ro, 0, TAU);
    ctx.lineWidth = 1; ctx.strokeStyle = col('accent', 0.22 * a); ctx.setLineDash([1, 9]); ctx.stroke(); ctx.setLineDash([]);
    for (let i = 0; i < STEPS; i += 1) {
      const t2 = -Math.PI / 2 + (i / STEPS) * TAU;
      ctx.beginPath();
      ctx.moveTo(L.cx + Math.cos(t2) * (ro - 5), L.cy + Math.sin(t2) * (ro - 5));
      ctx.lineTo(L.cx + Math.cos(t2) * (ro + 5), L.cy + Math.sin(t2) * (ro + 5));
      ctx.lineWidth = 1.2; ctx.strokeStyle = col('accent', 0.6 * a); ctx.stroke();
    }
    const fade = clamp(1 - stageT / 1.3, 0, 1);
    if (fade > 0.01) {
      if (stage === 4) {
        ctx.beginPath(); ctx.arc(L.cx, L.cy, L.R + 8 + (1 - fade) * 30, 0, TAU);
        ctx.lineWidth = 1.4; ctx.strokeStyle = col('accent', 0.5 * a * fade); ctx.stroke();
      } else {
        const target = stageTarget(stage);
        ctx.beginPath();
        ctx.moveTo(L.cx + Math.cos(th) * ro, L.cy + Math.sin(th) * ro);
        ctx.lineTo(target[0], target[1]);
        ctx.lineWidth = 1.4; ctx.strokeStyle = col('accent', 0.65 * a * fade); ctx.stroke();
      }
    }
    for (let j = 20; j >= 0; j -= 1) {
      const t2 = th - j * 0.032;
      dot(L.cx + Math.cos(t2) * ro, L.cy + Math.sin(t2) * ro, 3.2 - j * 0.11, col('accent', 0.85 * (1 - j / 21) * a));
    }
    if (stage !== 1) return;
    const phi = (stageT / STEP_TIME) * TAU - Math.PI / 2, r1 = L.R - 24;
    for (let j = 0; j < 16; j += 1) {
      const t2 = phi - j * 0.045;
      ctx.beginPath(); ctx.moveTo(L.nx, L.ny); ctx.lineTo(L.nx + Math.cos(t2) * r1, L.ny + Math.sin(t2) * r1);
      ctx.lineWidth = 2.4; ctx.strokeStyle = col('accent', 0.2 * (1 - j / 16) * a); ctx.stroke();
    }
    ctx.beginPath(); ctx.moveTo(L.nx, L.ny); ctx.lineTo(L.nx + Math.cos(phi) * r1, L.ny + Math.sin(phi) * r1);
    ctx.lineWidth = 1.2; ctx.strokeStyle = col('accent', 0.75 * a); ctx.stroke();
  };

  const draw = () => {
    if (!L) return;
    ctx.clearRect(0, 0, L.W, L.H);
    const base = (focus ? 0.4 : 1) * I.cell;
    const s = lerp(0.9, 1, I.cell);
    ctx.save();
    ctx.translate(parX * 2, parY * 2);
    drawHalo(I.cols);
    ctx.restore();
    drawOrbit(I.cols);
    ctx.save();
    ctx.translate(L.cx + parX * 3, L.cy + parY * 3); ctx.scale(s, s); ctx.translate(-L.cx, -L.cy);
    drawCell(base);
    ctx.restore();
    ctx.save();
    ctx.translate(parX * 6, parY * 6);
    drawMetabolites(I.inner);
    drawProteins(I.inner);
    ctx.restore();
    ctx.save();
    ctx.translate(parX * 9, parY * 9);
    drawNucleus(base);
    drawChromatin(I.inner);
    drawNetwork(I.inner);
    drawTranscripts(I.inner);
    drawRipples(I.inner);
    ctx.restore();
  };

  /* ---------- interaction ---------- */
  const buttons = Array.from(section.querySelectorAll('.vcell__layer'));
  const caption = document.getElementById('vcellCaption');
  const initialCaption = caption?.textContent;
  const syncFocus = () => {
    focus = hover || locked;
    if (caption) caption.textContent = focus ? CAPTIONS[focus] : initialCaption;
    buttons.forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.layer === focus);
      btn.setAttribute('aria-pressed', String(btn.dataset.layer === locked));
    });
    if (calm) draw();
  };
  buttons.forEach(btn => {
    const key = btn.dataset.layer;
    btn.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') { hover = key; syncFocus(); } });
    btn.addEventListener('pointerleave', () => { hover = null; syncFocus(); });
    btn.addEventListener('focus', () => { hover = key; syncFocus(); });
    btn.addEventListener('blur', () => { hover = null; syncFocus(); });
    btn.addEventListener('click', () => { locked = locked === key ? null : key; syncFocus(); });
  });

  const triggerPerturb = () => {
    perturb = 1.25; pulse = 1; ripples.push({ age: 0 });
    stage = 3; stageT = 0;
    if (calm) { update(0); draw(); }
  };
  const perturbBtn = document.getElementById('vcellPerturb');
  if (perturbBtn) perturbBtn.addEventListener('click', triggerPerturb);

  const nearGene = e => {
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) / scale, y = (e.clientY - rect.top) / scale, g = loci[2];
    return Math.hypot(x - g.x, y - g.y) < 18;
  };
  canvas.addEventListener('pointermove', e => {
    canvas.style.cursor = nearGene(e) ? 'pointer' : 'default';
    if (e.pointerType === 'touch') return;
    const rect = canvas.getBoundingClientRect();
    parTX = clamp(((e.clientX - rect.left) / rect.width - 0.5) * 2, -1, 1);
    parTY = clamp(((e.clientY - rect.top) / rect.height - 0.5) * 2, -1, 1);
  });
  canvas.addEventListener('pointerleave', () => { parTX = 0; parTY = 0; });
  canvas.addEventListener('click', e => { if (nearGene(e)) triggerPerturb(); });

  /* ---------- run ---------- */
  readColors();
  fit();
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => {
      if (canvas.width !== Math.round(canvas.parentElement.clientWidth * dpr)) requestAnimationFrame(fit);
    }).observe(canvas.parentElement);
  } else window.addEventListener('resize', fit);
  new MutationObserver(() => { readColors(); if (calm) draw(); }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

  if (calm) {
    draw();
    return;
  }
  let visible = true, last = 0;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      if (visible) started = true;
    }).observe(section);
  } else {
    started = true;
  }
  const frame = now => {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    if (!visible) return;
    update(dt);
    draw();
  };
  requestAnimationFrame(frame);
})();
