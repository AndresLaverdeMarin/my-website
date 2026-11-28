/* ============================================================
   NETWORK — a complex network behind the page.

   - The graph has communities: a degree-corrected stochastic
     block model. A few nodes have many links.
   - The node colors follow a noisy voter model of opinion
     dynamics. A node copies the opinion of a random neighbor.
     The link of that copy flashes for a short time.
   - The network is faint behind the text column and clear in
     the margins.
   - With "reduced motion", the network does not move.
   ============================================================ */
(function () {
  'use strict';

  const canvas = document.getElementById('bg-network');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const page = document.querySelector('.page');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ---- Settings ----
  const COMMUNITIES = 5;
  const VOTES_PER_SEC = 10;   // voter-model updates in each second
  const NOISE = 0.02;         // chance that a node picks a random opinion
  const COLUMN_STRENGTH = 0.15; // network strength behind the text column
  // Line and dot strength: [light theme, dark theme].
  const EDGE_ALPHA = [0.18, 0.32];
  const NODE_ALPHA = [0.55, 0.75];

  let W = 0;
  let H = 0;
  let nodes = [];
  let edges = [];
  let adj = [];
  let colA = [138, 135, 128]; // opinion 0: muted gray
  let colB = [44, 20, 146];   // opinion 1: accent
  let colL = 0;               // left edge of the text column
  let colR = 0;               // right edge of the text column
  let railBox = null;         // area of the side rail, when it shows
  let dark = 0;               // 0 = light theme, 1 = dark theme
  let raf = 0;
  let last = 0;
  let voteAcc = 0;

  const rand = Math.random;
  const gauss = () => {
    let u = 0;
    let v = 0;
    while (!u) u = rand();
    while (!v) v = rand();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };

  // Convert any CSS color to [r, g, b].
  const toRGB = (value) => {
    const el = document.createElement('span');
    el.style.display = 'none';
    el.style.color = value;
    document.body.appendChild(el);
    const m = getComputedStyle(el).color.match(/[\d.]+/g) || [0, 0, 0];
    el.remove();
    return m.slice(0, 3).map(Number);
  };

  const readColors = () => {
    const cs = getComputedStyle(document.documentElement);
    colA = toRGB(cs.getPropertyValue('--muted').trim());
    colB = toRGB(cs.getPropertyValue('--accent').trim());
    dark = document.documentElement.dataset.theme === 'dark' ? 1 : 0;
  };

  const measureColumn = () => {
    const r = page.getBoundingClientRect();
    const ps = getComputedStyle(page);
    colL = r.left + parseFloat(ps.paddingLeft);
    colR = r.right - parseFloat(ps.paddingRight);
    const rail = document.getElementById('rail');
    const shown = rail && !document.body.classList.contains('no-room') && rail.offsetWidth > 0;
    if (shown) {
      const b = rail.getBoundingClientRect();
      railBox = { l: b.left - 12, r: b.right + 12, t: b.top - 12, b: b.bottom + 12 };
    } else {
      railBox = null;
    }
  };

  // ---- Graph: degree-corrected stochastic block model ----
  const build = () => {
    const n = Math.round(Math.min(150, Math.max(45, (W * H) / 11000)));
    const spread = Math.min(W, H) * 0.14;
    const centers = Array.from({ length: COMMUNITIES }, () => ({
      x: W * (0.06 + 0.88 * rand()),
      y: H * (0.06 + 0.88 * rand()),
    }));

    nodes = Array.from({ length: n }, (_, i) => {
      const k = i % COMMUNITIES;
      const hx = centers[k].x + gauss() * spread;
      const hy = centers[k].y + gauss() * spread;
      const s = rand() < 0.5 ? 0 : 1;
      return {
        k, hx, hy, x: hx, y: hy, vx: 0, vy: 0,
        // Heavy-tailed "fitness": a few hubs, many small nodes.
        theta: Math.min(4, 1 / Math.sqrt(rand() + 0.02)),
        s, c: s, deg: 0,
      };
    });

    edges = [];
    adj = nodes.map(() => []);
    const perC = n / COMMUNITIES;
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const a = nodes[i];
        const b = nodes[j];
        const p = a.k === b.k ? 1.4 / perC : 0.12 / (n - perC);
        if (rand() < Math.min(1, p * a.theta * b.theta)) {
          edges.push({ a: i, b: j, flash: 0 });
          adj[i].push(edges.length - 1);
          adj[j].push(edges.length - 1);
        }
      }
    }
    nodes.forEach((nd, i) => { nd.deg = adj[i].length; });
  };

  // ---- Motion: each node moves a little around its home ----
  const move = (dt) => {
    const k = 0.5;     // spring to home
    const g = 1.0;     // friction
    const sigma = 6;   // random force
    const kick = sigma * Math.sqrt(dt);
    for (const nd of nodes) {
      nd.vx += (-k * (nd.x - nd.hx) - g * nd.vx) * dt + kick * gauss();
      nd.vy += (-k * (nd.y - nd.hy) - g * nd.vy) * dt + kick * gauss();
      nd.x += nd.vx * dt;
      nd.y += nd.vy * dt;
    }
  };

  // ---- Opinions: noisy voter model ----
  const vote = (dt) => {
    voteAcc += dt * VOTES_PER_SEC;
    while (voteAcc >= 1) {
      voteAcc -= 1;
      const i = (rand() * nodes.length) | 0;
      const nd = nodes[i];
      if (rand() < NOISE || !adj[i].length) {
        nd.s = rand() < 0.5 ? 0 : 1;
        continue;
      }
      const e = edges[adj[i][(rand() * adj[i].length) | 0]];
      const j = e.a === i ? e.b : e.a;
      if (nodes[j].s !== nd.s) {
        nd.s = nodes[j].s;
        e.flash = 1;
      }
    }
    const ease = Math.min(1, dt * 1.5);
    for (const nd2 of nodes) nd2.c += (nd2.s - nd2.c) * ease;
    for (const e2 of edges) if (e2.flash) e2.flash = Math.max(0, e2.flash - dt * 0.7);
  };

  // ---- Drawing ----
  // 1 in the margins. COLUMN_STRENGTH behind the text and the rail.
  const fadeFrom = (out, width) => (out <= 0
    ? COLUMN_STRENGTH
    : Math.min(1, COLUMN_STRENGTH + (1 - COLUMN_STRENGTH) * (out / width)));

  const strength = (x, y) => {
    let s = fadeFrom(Math.max(colL - x, x - colR), 80);
    if (railBox) {
      const out = Math.max(railBox.l - x, x - railBox.r, railBox.t - y, y - railBox.b);
      s = Math.min(s, fadeFrom(out, 40));
    }
    return s;
  };

  const mix = (t) => colA.map((v, i) => Math.round(v + (colB[i] - v) * t));

  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = 0.7;
    for (const e of edges) {
      const a = nodes[e.a];
      const b = nodes[e.b];
      const w = (strength(a.x, a.y) + strength(b.x, b.y)
        + 2 * strength((a.x + b.x) / 2, (a.y + b.y) / 2)) / 4;
      const [r, g, bl] = mix(e.flash ? 1 : (a.c + b.c) / 2);
      ctx.strokeStyle = `rgba(${r},${g},${bl},${((EDGE_ALPHA[dark] + 0.5 * e.flash) * w).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
    for (const nd of nodes) {
      const [r, g, b] = mix(nd.c);
      ctx.fillStyle = `rgba(${r},${g},${b},${(NODE_ALPHA[dark] * strength(nd.x, nd.y)).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(nd.x, nd.y, 1.3 + Math.sqrt(nd.deg) * 0.7, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  // ---- Loop ----
  const frame = (now) => {
    // The first frame time can be a little before "last": keep dt >= 0.
    const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
    last = now;
    move(dt);
    vote(dt);
    draw();
    raf = requestAnimationFrame(frame);
  };

  const start = () => {
    cancelAnimationFrame(raf);
    if (reduceMotion.matches) {
      draw();
      return;
    }
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };

  // Build a new graph only when the width changes. On phones, the
  // height changes when the address bar hides, and the graph stays.
  const resize = () => {
    const widthChanged = window.innerWidth !== W;
    W = window.innerWidth;
    H = window.innerHeight;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    measureColumn();
    if (widthChanged || !nodes.length) build();
    draw();
  };

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  });

  // Follow the theme button.
  new MutationObserver(() => {
    readColors();
    draw();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  reduceMotion.addEventListener('change', start);

  readColors();
  resize();
  start();
})();
