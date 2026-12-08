// ---------- Experience wall (experiences.html) ----------
// Content comes from the 'experience' tab in profile-data.js: one square card per role,
// newest first. Each card opens a dedicated view at experiences.html#<slug>.
(function () {
  const root = document.getElementById('xp-root');
  if (!root) return;
  const tab = (Array.isArray(window.PROFILE_TABS) ? window.PROFILE_TABS : []).find((x) => x.id === 'experience');
  if (!tab) return;

  const K = window.CVKit;
  const { tr, el, listNode, linksNode, thumbNode, fmtRange, fmtDuration, isFuture, catsOf, inCategory } = K;
  const categories = tab.categories || [];
  let t = {};
  let filter = 'all';
  let lastSlug = null;
  let listScroll = 0;
  let rendered = null; // slug of the open detail view, or '' for the list

  const en = (v) => (v == null ? '' : typeof v === 'string' ? v : (v.en || ''));
  const slugify = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

  // Monogram for cards without a cover: item.mark, an acronym (CNPEM, NASA…), or initials.
  function markOf(item) {
    if (item.mark) return item.mark;
    const head = en(item.title).split(' — ')[0];
    const acronym = head.match(/\b[A-Z]{3,7}\b/);
    if (acronym) return acronym[0];
    const words = head.replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter((w) => /^\p{Lu}/u.test(w));
    if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
    return (words[0] || head || '?')[0].toUpperCase();
  }

  // ---------- Flatten: one entry per role ----------
  const entries = [];
  const seen = {};
  (tab.groups || []).forEach((g) => (g.items || []).forEach((item) => {
    const roles = Array.isArray(item.roles) && item.roles.length ? item.roles : [item];
    roles.forEach((role) => {
      let slug = role.id || slugify(`${en(item.title).split(' — ')[0]} ${role.start || ''}`);
      seen[slug] = (seen[slug] || 0) + 1;
      if (seen[slug] > 1) slug += `-${seen[slug]}`;
      const media = [].concat(role === item ? [] : (role.media || []), item.media || []);
      entries.push({ item, role, slug, media, mark: markOf(item) });
    });
  }));

  // 'present' sorts after every date; 'YYYY' < 'YYYY-MM' keeps coarse dates last within their year.
  const key = (s) => (s === 'present' ? '9999' : (s || ''));
  entries.sort((a, b) => key(b.role.start).localeCompare(key(a.role.start))
    || key(b.role.end).localeCompare(key(a.role.end)));

  function coverOf(e) {
    const explicit = e.role.cover || e.item.cover;
    if (explicit) return { src: explicit, photo: true };
    const photo = e.media.find((m) => m.kind === 'image');
    if (photo) return { src: photo.thumb || photo.src, photo: true };
    const doc = e.media[0];
    return doc ? { src: doc.thumb || doc.src, photo: false } : null;
  }

  // All areas of an entry; the first one sets the card's color.
  function catsOfEntry(e) {
    return catsOf(e.item, categories);
  }
  function catOf(e) {
    return catsOfEntry(e)[0] || null;
  }

  function roleTitle(e) {
    return e.role === e.item ? tr(e.item.org) : tr(e.role.title);
  }

  function statusNode(e) {
    if (isFuture(e.role.start)) return el('span', 'xp-status is-upcoming', t.upcoming || 'Upcoming');
    if (e.role.end === 'present') return el('span', 'xp-status is-current', t.present || 'Present');
    return null;
  }

  // Background art shared by cards and the detail hero: cover image or category gradient + monogram.
  function artNode(e, cls) {
    const art = el('div', cls);
    const cover = coverOf(e);
    if (cover) {
      const img = el('img', cover.photo ? 'is-photo' : 'is-doc');
      img.src = cover.src;
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      art.appendChild(img);
    }
    const mark = el('span', 'xp-mark', e.mark);
    mark.setAttribute('aria-hidden', 'true');
    mark.dataset.len = String(Math.min(e.mark.length, 7));
    art.appendChild(mark);
    return art;
  }

  // ---------- List view ----------
  function cardNode(e) {
    const cat = catOf(e);
    const a = el('a', `xp-card${cat ? ` cat-${cat.id}` : ''}`);
    a.href = `#${e.slug}`;
    a.dataset.slug = e.slug;
    a.appendChild(artNode(e, 'xp-card-art'));

    const top = el('div', 'xp-card-top');
    catsOfEntry(e).forEach((c) => top.appendChild(el('span', `pf-cat cat-${c.id}`, tr(c.label))));
    const status = statusNode(e);
    if (status) top.appendChild(status);
    a.appendChild(top);

    const body = el('div', 'xp-card-body');
    body.appendChild(el('span', 'xp-card-date', fmtRange(e.role.start, e.role.end)));
    body.appendChild(el('h3', 'xp-card-org', tr(e.item.title)));
    body.appendChild(el('p', 'xp-card-role', roleTitle(e)));
    if (e.media.length) {
      const n = el('span', 'xp-card-files', (t.exp_media_count || ((k) => `${k}`))(e.media.length));
      body.appendChild(n);
    }
    a.appendChild(body);
    return a;
  }

  function filtersNode() {
    const bar = el('div', 'pf-filters xp-filters');
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', t.filter_aria || 'Filter');
    [{ id: 'all', label: t.filter_all || 'All' }].concat(categories).forEach((c) => {
      const n = c.id === 'all' ? entries.length : entries.filter((e) => inCategory(e.item, c.id)).length;
      if (!n) return;
      const chip = el('button', `pf-chip${c.id !== 'all' ? ` cat-${c.id}` : ''}`);
      chip.type = 'button';
      chip.setAttribute('aria-pressed', String(filter === c.id));
      chip.appendChild(el('span', null, tr(c.label)));
      chip.appendChild(el('span', 'pf-chip-count', String(n)));
      chip.addEventListener('click', () => {
        filter = c.id;
        renderList();
        const pressed = root.querySelector('.xp-filters [aria-pressed="true"]');
        if (pressed) pressed.focus();
      });
      bar.appendChild(chip);
    });
    return bar;
  }

  function introNode() {
    const intro = el('header', 'xp-intro');
    intro.appendChild(el('p', 'eyebrow', t.exp_eyebrow || 'Experience wall'));
    const h1 = el('h1', 'xp-heading', t.exp_heading || 'Experiences');
    h1.tabIndex = -1;
    intro.appendChild(h1);
    intro.appendChild(el('p', 'xp-lead', t.exp_lead || ''));
    const orgs = new Set(entries.map((e) => e.item)).size;
    const docs = new Set(entries.flatMap((e) => e.media.map((m) => m.src))).size;
    const stats = el('ul', 'xp-stats-inline');
    [[entries.length, t.exp_stat_roles], [orgs, t.exp_stat_orgs], [docs, t.exp_stat_docs]].forEach(([n, label]) => {
      if (!n) return;
      const li = el('li');
      li.appendChild(el('strong', null, String(n)));
      li.appendChild(document.createTextNode(` ${label || ''}`));
      stats.appendChild(li);
    });
    intro.appendChild(stats);
    return intro;
  }

  function renderList() {
    root.innerHTML = '';
    root.className = 'xp-root is-list';
    root.appendChild(introNode());
    root.appendChild(filtersNode());

    const grid = el('div', 'xp-grid');
    let year = null;
    entries.filter((e) => inCategory(e.item, filter)).forEach((e) => {
      const y = String(e.role.start || '').slice(0, 4);
      if (y && y !== year) {
        year = y;
        grid.appendChild(el('h2', 'xp-year', y));
      }
      grid.appendChild(cardNode(e));
    });
    root.appendChild(grid);
  }

  // ---------- Detail view ----------
  function section(title, ...children) {
    const s = el('section', 'xp-section');
    s.appendChild(el('h2', 'xp-section-title', title));
    children.filter(Boolean).forEach((c) => s.appendChild(c));
    return s;
  }

  function factsNode(e) {
    const cat = catOf(e);
    const rows = [
      [t.exp_period || 'Period', fmtRange(e.role.start, e.role.end)],
      [t.exp_duration || 'Duration', fmtDuration(e.role.start, e.role.end)],
      [t.exp_location || 'Location', tr(e.role.location || e.item.location)],
    ];
    const dl = el('dl', 'xp-facts');
    rows.forEach(([k, v]) => {
      if (!v) return;
      dl.appendChild(el('dt', null, k));
      dl.appendChild(el('dd', null, v));
    });
    const cats = catsOfEntry(e);
    if (cats.length) {
      dl.appendChild(el('dt', null, t.exp_area || 'Area'));
      const dd = el('dd', 'xp-areas');
      cats.forEach((c) => dd.appendChild(el('span', `pf-cat cat-${c.id}`, tr(c.label))));
      dl.appendChild(dd);
    }
    return dl;
  }

  function pagerLink(e, label, cls) {
    const a = el('a', `xp-pager-link ${cls}`);
    a.href = `#${e.slug}`;
    a.appendChild(el('span', 'xp-pager-label', label));
    a.appendChild(el('span', 'xp-pager-title', tr(e.item.title)));
    a.appendChild(el('span', 'xp-pager-role', roleTitle(e)));
    return a;
  }

  function renderDetail(e) {
    const idx = entries.indexOf(e);
    const cat = catOf(e);
    const { role, item } = e;
    root.innerHTML = '';
    root.className = `xp-root is-detail${cat ? ` cat-${cat.id}` : ''}`;

    const back = el('a', 'xp-back', `← ${t.exp_back || 'All experiences'}`);
    back.href = '#';
    root.appendChild(back);

    // Hero
    const hero = el('header', 'xp-hero');
    hero.appendChild(artNode(e, 'xp-hero-art'));
    const inner = el('div', 'xp-hero-inner');
    const kicker = el('div', 'xp-kicker');
    catsOfEntry(e).forEach((c) => kicker.appendChild(el('span', `pf-cat cat-${c.id}`, tr(c.label))));
    const status = statusNode(e);
    if (status) kicker.appendChild(status);
    if (role.badge) kicker.appendChild(el('span', 'pf-pill', tr(role.badge)));
    inner.appendChild(kicker);
    const h1 = el('h1', 'xp-title', roleTitle(e));
    h1.tabIndex = -1;
    inner.appendChild(h1);
    const orgLine = [tr(item.title), role === item ? '' : tr(item.org)].filter(Boolean).join(' · ');
    inner.appendChild(el('p', 'xp-org', orgLine));
    const when = [fmtRange(role.start, role.end), fmtDuration(role.start, role.end), tr(role.location || item.location)].filter(Boolean);
    inner.appendChild(el('p', 'xp-when', when.join('  ·  ')));
    hero.appendChild(inner);
    root.appendChild(hero);

    // Key results
    const hl = listNode(role.highlights, 'xp-highlights', 'xp-highlight');
    if (hl) root.appendChild(hl);

    const layout = el('div', 'xp-layout');
    const main = el('div', 'xp-main');
    const side = el('aside', 'xp-side');

    const own = role === item ? item : role;
    if (own.text || (own.bullets && own.bullets.length)) {
      main.appendChild(section(t.exp_overview || 'Overview',
        own.text ? el('p', 'xp-text', tr(own.text)) : null,
        listNode(own.bullets, 'xp-bullets')));
    }

    if (e.media.length) {
      const gallery = el('div', 'xp-gallery');
      e.media.forEach((m, i) => gallery.appendChild(thumbNode(e.media, i, true)));
      main.appendChild(section(t.exp_gallery || 'Documents & photos', gallery));
    }

    if (role !== item && (item.text || (item.highlights && item.highlights.length))) {
      main.appendChild(section(`${t.exp_about || 'About'} — ${tr(item.title)}`,
        item.text ? el('p', 'xp-text', tr(item.text)) : null,
        listNode(item.highlights, 'pf-highlights', 'pf-highlight')));
    }

    side.appendChild(factsNode(e));
    const tags = listNode([].concat(role.tags || [], role === item ? [] : (item.tags || [])), 'pf-tags', 'pf-tag');
    if (tags) side.appendChild(section(t.exp_skills || 'Skills & tools', tags));
    const links = linksNode([].concat(role.links || [], role === item ? [] : (item.links || [])));
    if (links) side.appendChild(section(t.exp_links || 'Links', links));

    const siblings = entries.filter((x) => x.item === item && x !== e);
    if (siblings.length) {
      const ul = el('ul', 'xp-siblings');
      siblings.forEach((s) => {
        const li = el('li');
        const a = el('a', null, roleTitle(s));
        a.href = `#${s.slug}`;
        li.appendChild(a);
        li.appendChild(el('span', 'pf-date', fmtRange(s.role.start, s.role.end)));
        ul.appendChild(li);
      });
      side.appendChild(section(t.exp_other_roles || 'Also at this organization', ul));
    }

    if (!main.children.length) main.appendChild(el('p', 'xp-text xp-empty', orgLine));
    layout.appendChild(main);
    layout.appendChild(side);
    root.appendChild(layout);

    // Newer / older
    const pager = el('nav', 'xp-pager');
    pager.setAttribute('aria-label', `${t.exp_newer || 'Newer'} / ${t.exp_older || 'Older'}`);
    if (idx > 0) pager.appendChild(pagerLink(entries[idx - 1], `← ${t.exp_newer || 'Newer'}`, 'is-newer'));
    if (idx < entries.length - 1) pager.appendChild(pagerLink(entries[idx + 1], `${t.exp_older || 'Older'} →`, 'is-older'));
    root.appendChild(pager);

    document.title = `${roleTitle(e)} · ${tr(item.title).split(' — ')[0]} — Guilherme de Medeiros Ellena`;
  }

  // ---------- Routing (#slug) ----------
  function current() {
    const slug = decodeURIComponent(location.hash.slice(1));
    return slug ? entries.find((e) => e.slug === slug) || null : null;
  }

  function route(fromNavigation) {
    const e = current();
    if (fromNavigation && rendered === (e ? e.slug : '')) return; // hashchange + popstate both fire
    rendered = e ? e.slug : '';
    const wasDetail = root.classList.contains('is-detail');
    if (e) {
      if (!wasDetail) listScroll = window.scrollY;
      lastSlug = e.slug;
      renderDetail(e);
      if (fromNavigation) {
        window.scrollTo({ top: 0, behavior: 'instant' });
        root.querySelector('.xp-title').focus({ preventScroll: true });
      }
      return;
    }
    renderList();
    if (fromNavigation && wasDetail) {
      const card = lastSlug && root.querySelector(`.xp-card[data-slug="${CSS.escape(lastSlug)}"]`);
      window.scrollTo({ top: listScroll, behavior: 'instant' });
      if (card) card.focus({ preventScroll: true });
    }
  }

  // We restore the list position ourselves when coming back from a detail view.
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.addEventListener('hashchange', () => route(true));
  window.addEventListener('popstate', () => route(true));

  // "All experiences" goes back in history when we came from the list, so Back/Forward stay natural.
  root.addEventListener('click', (ev) => {
    const back = ev.target.closest('.xp-back');
    if (!back) return;
    ev.preventDefault();
    if (history.state && history.state.xpFromList) {
      history.back();
    } else {
      history.pushState(null, '', location.pathname + location.search);
      route(true);
    }
  });
  root.addEventListener('click', (ev) => {
    const card = ev.target.closest('.xp-card');
    if (!card || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button !== 0) return;
    ev.preventDefault();
    history.pushState({ xpFromList: true }, '', `#${card.dataset.slug}`);
    route(true);
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key !== 'Escape' || K.viewerOpen || !root.classList.contains('is-detail')) return;
    const back = root.querySelector('.xp-back');
    if (back) back.click();
  });

  window.renderExperiences = function (newLang, translations) {
    t = translations || {};
    const focused = document.activeElement && root.contains(document.activeElement);
    route(false);
    if (focused) {
      const target = root.querySelector('.is-detail .xp-title') || root.querySelector('.xp-heading');
      if (target) target.focus({ preventScroll: true });
    }
  };

  if (K.applied) window.renderExperiences(K.lang, K.t);
})();
