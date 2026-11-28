/* ============================================================
   RENDER — builds the page from window.CV (see data.js).
   Edit this file only to change how a section looks or to add
   a new type of section.
   ============================================================ */
(function () {
  'use strict';

  const CV = window.CV;
  const $ = (id) => document.getElementById(id);

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[c]);

  // External links open in a new tab.
  const target = (url) => (/^https?:\/\//.test(url) ? ' target="_blank" rel="noreferrer"' : '');

  // Inline format: [text](url), **bold**, *italic*. The text is escaped first.
  const fmt = (s) => {
    let out = esc(s);
    out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${u}"${target(u)}>${t}</a>`);
    out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    return out;
  };

  const bracketLinks = (links) => (links || [])
    .filter((l) => l.url)
    .map((l) => `<a href="${esc(l.url)}"${target(l.url)}><span class="bracket">[</span>${esc(l.label)}<span class="bracket">]</span></a>`)
    .join('');

  // ---- Hero and about ----
  document.title = CV.name;
  $('photo').innerHTML = `<img src="${esc(CV.photo)}" alt="${esc(CV.name)}" width="120" height="120">`;
  $('name').textContent = CV.name;
  $('role-line').textContent = CV.role;
  $('link-row').innerHTML = CV.links
    .filter((l) => l.url)
    .map((l) => `<a href="${esc(l.url)}"${target(l.url)}>${esc(l.label)}</a>`)
    .join('');
  $('about-body').innerHTML = CV.about.map((p) => `<p>${fmt(p)}</p>`).join('');

  // ---- Section renderers ----
  const authors = (list) => {
    const names = list.map((a) => (a === CV.me ? `<u><strong>${esc(a)}</strong></u>` : esc(a)));
    // Always show the owner. Fold long lists behind a toggle.
    const keep = Math.max(5, list.indexOf(CV.me) + 1);
    if (names.length <= keep + 2) return names.join(', ');
    const rest = names.length - keep;
    return `${names.slice(0, keep).join(', ')}<span class="more" hidden>, ${names.slice(keep).join(', ')}</span>`
      + ` <button type="button" class="authors-toggle" aria-expanded="false" data-rest="${rest}">+${rest} more</button>`;
  };

  const pub = (p) => `
    <div class="pub">
      <div class="pub-title">${fmt(p.title)}</div>
      <div class="pub-authors">${authors(p.authors)}</div>
      <div class="pub-venue">${fmt(p.venue)}${p.year ? `, ${esc(p.year)}` : ''}</div>
      <div class="pub-links">${bracketLinks(p.links)}</div>
    </div>`;

  const talk = (t) => `
    <div class="pub">
      <div class="pub-title">${fmt(t.title)}</div>
      <div class="pub-authors">${fmt(t.event)}</div>
      <div class="pub-venue">${esc([t.date, t.place].filter(Boolean).join(' · '))}</div>
      <div class="pub-links">${bracketLinks(t.links)}</div>
    </div>`;

  const entry = (e) => `
    <div class="entry">
      <div class="left">${esc(e.when)}</div>
      <div>
        <div class="title">${fmt(e.title)}</div>
        ${e.sub ? `<div class="sub">${fmt(e.sub)}</div>` : ''}
        ${e.detail ? `<div class="detail">${fmt(e.detail)}</div>` : ''}
      </div>
    </div>`;

  const SECTIONS = [
    { id: 'news', label: 'News', items: CV.news,
      wrap: (h) => `<div class="news-grid">${h}</div>`,
      item: (n) => `<div class="date">${esc(n.date)}</div><div>${fmt(n.text)}</div>` },
    { id: 'publications', label: 'Publications', items: CV.publications, wrap: (h) => `<div class="pubs">${h}</div>`, item: pub },
    { id: 'talks', label: 'Talks', items: CV.talks, wrap: (h) => `<div class="pubs">${h}</div>`, item: talk },
    { id: 'education', label: 'Education', items: CV.education, item: entry },
    { id: 'research', label: 'Research Experience', short: 'Research', items: CV.research, item: entry },
    { id: 'work', label: 'Work Experience', short: 'Work', items: CV.work, item: entry },
    { id: 'teaching', label: 'Teaching', items: CV.teaching, item: entry },
  ].filter((s) => s.items && s.items.length);

  $('sections').innerHTML = SECTIONS.map((s) => {
    const body = s.items.map(s.item).join('');
    return `<section data-sec="${s.id}" id="${s.id}">
      <h2 class="section-title">${esc(s.label)}</h2>
      ${s.wrap ? s.wrap(body) : body}
    </section>`;
  }).join('');

  // ---- Footer ----
  $('footer-copy').textContent = `© ${new Date().getFullYear()} ${CV.name}`;
  $('footer-updated').textContent = CV.updated ? `Last updated ${CV.updated}` : '';

  // ---- Author list toggle ----
  document.addEventListener('click', (ev) => {
    const btn = ev.target.closest('.authors-toggle');
    if (!btn) return;
    const more = btn.previousElementSibling;
    const open = more.hidden;
    more.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'show less' : `+${btn.dataset.rest} more`;
  });

  // ---- Theme button ----
  // The script in <head> sets the first theme. A click saves the choice.
  const root = document.documentElement;
  const toggle = $('theme-toggle');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

  const setTheme = (theme) => {
    root.dataset.theme = theme;
    const next = theme === 'dark' ? 'light' : 'dark';
    toggle.setAttribute('aria-label', `Switch to ${next} theme`);
    toggle.title = `Switch to ${next} theme`;
  };

  const savedTheme = () => {
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  };

  setTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');

  toggle.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(theme);
    try { localStorage.setItem('theme', theme); } catch (e) { /* the choice lasts for this page only */ }
  });

  // Follow the system setting until the visitor makes a choice.
  systemDark.addEventListener('change', (ev) => {
    if (!savedTheme()) setTheme(ev.matches ? 'dark' : 'light');
  });

  // ---- Side rail ----
  const rail = $('rail');
  rail.innerHTML = [{ id: 'about', label: 'About' }].concat(SECTIONS)
    .map((s) => `<a href="#${s.id}" data-target="${s.id}"><span class="tick"></span><span>${esc(s.short || s.label)}</span></a>`)
    .join('');

  const page = document.querySelector('.page');
  const secs = [...document.querySelectorAll('section[data-sec]')];
  const links = [...rail.querySelectorAll('a')];

  // Show the rail only when it fits at the left of the text column.
  const fit = () => {
    const textLeft = page.getBoundingClientRect().left + parseFloat(getComputedStyle(page).paddingLeft);
    const railRight = rail.offsetLeft + rail.offsetWidth;
    // A rail with no width is hidden by CSS (phones): treat it as no room.
    const noRoom = rail.offsetWidth === 0 || railRight + 16 > textLeft;
    document.body.classList.toggle('no-room', noRoom);
  };

  const update = () => {
    const mark = window.innerHeight * 0.35;
    let cur = secs[0];
    for (const s of secs) if (s.getBoundingClientRect().top <= mark) cur = s;
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (atEnd) cur = secs[secs.length - 1];
    links.forEach((a) => a.classList.toggle('active', a.dataset.target === cur.dataset.sec));
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', () => { fit(); update(); });
  fit();
  update();
  requestAnimationFrame(() => rail.classList.add('visible'));
})();
