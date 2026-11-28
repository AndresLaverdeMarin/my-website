/* ============================================================
   NETWORK — a complex network behind the page.

   - Graph: the Holme–Kim model with communities. Each new node
     links to a node with a probability that grows with its
     degree, mostly inside its own community. Sometimes it also
     links to a neighbor of that node, and so closes a triangle.
     The result has hubs, clusters and a few bridges.
   - Layout: a force-directed layout (Fruchterman–Reingold).
   - Links: soft curves, as in Gephi.
   - Colors: a noisy voter model of opinion dynamics. A node
     copies the opinion of a random neighbor. That link flashes.
   - The network fills the screen. It is faint behind the text
     column and the side rail.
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
  const NODE_DENSITY = 7000;      // one node for each 7000 px² of screen
  const MIN_NODES = 60;
  const MAX_NODES = 180;
  const NODES_PER_COMMUNITY = 30;
  const MIXING = 0.04;            // weight of a link to another community
  const SECOND_LINK = 0.3;        // chance that a new node makes a second link
  const TRIANGLE = 0.6;           // chance to close a triangle (Holme–Kim)
  const CURVE = 0.18;             // bend of a link, as a part of its length
  const VOTES_PER_NODE = 0.1;     // voter-model updates per node in each second
  const NOISE = 0.02;             // chance that a node picks a random opinion
  const COLUMN_STRENGTH = 0.18;   // network strength behind the text and the rail
  const EDGE_ALPHA = [0.24, 0.34]; // [light theme, dark theme]
  const NODE_ALPHA = [0.75, 0.9];

  let W = 0;
  let H = 0;
  let nodes = [];
  let edges = [];
  let adj = [];
  let colA = [138, 135, 128];   // opinion 0: muted gray
  let colB = [44, 20, 146];     // opinion 1: accent
  let colBg = [250, 250, 247];  // page color, for the ring around each node
  let dark = 0;                 // 0 = light theme, 1 = dark theme
  let colL = 0;                 // left edge of the text column
  let colR = 0;                 // right edge of the text column
  let railBox = null;           // area of the side rail, when it shows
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
    colBg = toRGB(cs.getPropertyValue('--bg').trim());
    dark = document.documentElement.dataset.theme === 'dark' ? 1 : 0;
  };

  const measure = () => {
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

  // ---- Graph: Holme–Kim model with communities ----
  const holmeKim = (n) => {
    const K = Math.max(3, Math.round(n / NODES_PER_COMMUNITY));
    const comm = Array.from({ length: n }, (_, i) => i % K);
    const deg = new Array(n).fill(0);
    const nbrs = Array.from({ length: n }, () => new Set());
    const list = [];
    const link = (i, j) => {
      if (i === j || nbrs[i].has(j)) return;
      nbrs[i].add(j);
      nbrs[j].add(i);
      deg[i] += 1;
      deg[j] += 1;
      list.push([Math.min(i, j), Math.max(i, j)]);
    };
    // Preferential attachment, mostly inside the community of v.
    const pick = (v) => {
      const weight = (u) => (deg[u] + 1) * (comm[u] === comm[v] ? 1 : MIXING);
      let total = 0;
      for (let u = 0; u < v; u++) total += weight(u);
      let r = rand() * total;
      for (let u = 0; u < v; u++) {
        r -= weight(u);
        if (r <= 0) return u;
      }
      return v - 1;
    };
    for (let v = 1; v < n; v++) {
      const links = rand() < SECOND_LINK ? 2 : 1;
      for (let m = 0; m < links; m++) {
        const t = pick(v);
        link(v, t);
        if (rand() < TRIANGLE) {
          const options = [...nbrs[t]].filter((x) => x !== v);
          if (options.length) link(v, options[(rand() * options.length) | 0]);
        }
      }
    }
    return list;
  };

  // ---- Layout: Fruchterman–Reingold, then stretch to the box ----
  const layout = (n, list, box) => {
    const P = Array.from({ length: n }, () => ({ x: rand() * box.w, y: rand() * box.h }));
    const k = Math.sqrt((box.w * box.h) / n) * 0.75;
    let temp = Math.max(box.w, box.h) / 8;
    for (let it = 0; it < 250; it++) {
      const D = P.map(() => ({ x: 0, y: 0 }));
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          const dx = P[i].x - P[j].x;
          const dy = P[i].y - P[j].y;
          const d = Math.max(0.01, Math.hypot(dx, dy));
          const f = (k * k) / d;
          D[i].x += (dx / d) * f; D[i].y += (dy / d) * f;
          D[j].x -= (dx / d) * f; D[j].y -= (dy / d) * f;
        }
      }
      for (const [i, j] of list) {
        const dx = P[i].x - P[j].x;
        const dy = P[i].y - P[j].y;
        const d = Math.max(0.01, Math.hypot(dx, dy));
        const f = (d * d) / k;
        D[i].x -= (dx / d) * f; D[i].y -= (dy / d) * f;
        D[j].x += (dx / d) * f; D[j].y += (dy / d) * f;
      }
      for (let i = 0; i < n; i++) {
        const len = Math.max(0.01, Math.hypot(D[i].x, D[i].y));
        const step = Math.min(len, temp);
        // No walls: nodes do not pile up at the edges. The fit below scales the result.
        P[i].x += (D[i].x / len) * step;
        P[i].y += (D[i].y / len) * step;
      }
      temp *= 0.985;
    }
    // Stretch the drawing to fill the box. Use the 5th and 95th percentiles,
    // so the dense core spreads out and a few outer leaves leave the screen.
    const pct = (vals, q) => {
      const v = vals.slice().sort((a, b) => a - b);
      return v[Math.min(v.length - 1, Math.max(0, Math.round(q * (v.length - 1))))];
    };
    const xs = P.map((p) => p.x);
    const ys = P.map((p) => p.y);
    const x0 = pct(xs, 0.05);
    const y0 = pct(ys, 0.05);
    const sx = box.w / Math.max(1, pct(xs, 0.95) - x0);
    const sy = box.h / Math.max(1, pct(ys, 0.95) - y0);
    return P.map((p) => ({ x: box.x + (p.x - x0) * sx, y: box.y + (p.y - y0) * sy }));
  };

  const build = () => {
    const pad = 16;
    const box = { x: pad, y: pad, w: W - 2 * pad, h: H - 2 * pad };
    const n = Math.round(Math.min(MAX_NODES, Math.max(MIN_NODES, (W * H) / NODE_DENSITY)));
    const list = holmeKim(n);
    nodes = layout(n, list, box).map((p) => {
      const st = rand() < 0.5 ? 0 : 1;
      return { hx: p.x, hy: p.y, x: p.x, y: p.y, vx: 0, vy: 0, s: st, c: st, deg: 0 };
    });
    edges = list.map(([a, b]) => ({ a, b, flash: 0 }));
    adj = nodes.map(() => []);
    edges.forEach((e, idx) => {
      adj[e.a].push(idx);
      adj[e.b].push(idx);
    });
    nodes.forEach((nd, i) => { nd.deg = adj[i].length; });
  };

  // ---- Motion: each node moves a little around its home ----
  const move = (dt) => {
    const k = 0.5;     // spring to home
    const g = 1.0;     // friction
    const sigma = 3;   // random force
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
    voteAcc += dt * VOTES_PER_NODE * nodes.length;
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
  const rgba = ([r, g, b], a) => `rgba(${r},${g},${b},${a.toFixed(3)})`;

  const draw = () => {
    ctx.clearRect(0, 0, W, H);

    // Curved links: a quadratic curve that bends to one side.
    ctx.lineWidth = 0.8;
    for (const e of edges) {
      const a = nodes[e.a];
      const b = nodes[e.b];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const cx = (a.x + b.x) / 2 - dy * CURVE;
      const cy = (a.y + b.y) / 2 + dx * CURVE;
      const w = (strength(a.x, a.y) + strength(b.x, b.y) + 2 * strength(cx, cy)) / 4;
      ctx.strokeStyle = rgba(mix(e.flash ? 1 : (a.c + b.c) / 2), (EDGE_ALPHA[dark] + 0.45 * e.flash) * w);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.quadraticCurveTo(cx, cy, b.x, b.y);
      ctx.stroke();
    }

    // Nodes: size grows with degree. A ring in the page color keeps them clean.
    ctx.lineWidth = 1.5;
    for (const nd of nodes) {
      const w = strength(nd.x, nd.y);
      const r = 1.5 + Math.sqrt(nd.deg) * 0.9;
      ctx.beginPath();
      ctx.arc(nd.x, nd.y, r, 0, Math.PI * 2);
      ctx.fillStyle = rgba(mix(nd.c), NODE_ALPHA[dark] * w);
      ctx.strokeStyle = rgba(colBg, w);
      ctx.fill();
      ctx.stroke();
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
    measure();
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
