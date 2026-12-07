// Colour Card: profiles, palettes and the full-screen swatch.
// Plain JavaScript on purpose: no framework and no build step, so there is nothing to keep up to date.

import { valueOf, isLight, toRgb, toLab } from './colour.js';
import { PROFILES } from './profiles/index.js';

const VERSION = 'Version 3 · 7 Dec 2026';

const ZONE_NAMES = { face: 'Face', mid: 'Mid layer', coat: 'Coat', lower: 'Lower' };
const ZONE_HELP = {
  face: 'Hat, scarf, collar, top, earrings, glasses',
  mid: 'Cardigan, jumper, open shirt',
  coat: 'Worn open. Buttoned to the throat, it counts as Face.',
  lower: 'Trousers, skirt, jeans',
};
const BAND_FLEX = { 1: [1], 2: [55, 45], 3: [45, 35, 20] };

const $app = document.getElementById('app');
const $ov = document.getElementById('overlay');
const $sheet = document.getElementById('sheet');
const $theme = document.querySelector('meta[name="theme-color"]');

const esc = s =>
  String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Small conveniences only (last person and tab). The app works the same if the phone refuses storage.
const store = {
  get(k, fallback) { try { return localStorage.getItem('cc.' + k) ?? fallback; } catch { return fallback; } },
  set(k, v) { try { localStorage.setItem('cc.' + k, v); } catch { /* private mode: carry on */ } },
};

// ---------------------------------------------------------------------------------------------
// Turn a profile file into everything the screens need. Values and zones are measured from the hex.

function build(p) {
  const fgOf = h => (isLight(h) ? 'rgba(0,0,0,.74)' : 'rgba(255,255,255,.96)');
  const zonesFor = v => {
    if (!p.zones) return [];
    if (v <= 2) return p.zones.veryLight || [];
    return Object.keys(ZONE_NAMES).filter(k => v >= p.zones[k][0] && v <= p.zones[k][1]);
  };
  const make = (c, extra = {}) => {
    const v = valueOf(c.h);
    const o = { ...c, ...extra, v, fg: fgOf(c.h), light: isLight(c.h) };
    if (o.avoid) {
      o.zones = [];
      o.zoneText = o.cond ? 'Below waist only' : 'Avoid';
    } else {
      o.zones = (c.z || zonesFor(v)).map(k => ZONE_NAMES[k]);
      o.zoneText = o.zones.join(' · ');
    }
    return o;
  };

  const yesBy = {};
  const groups = p.groups.map(g => ({
    ...g,
    fams: g.fams.map(f => {
      const rungs = f.rungs.map(c => make(c));
      const isLadder = rungs.every((c, i) => i === 0 || c.v >= rungs[i - 1].v);
      return { ...f, rungs, isLadder, wrong: (f.wrong || []).map(c => make(c, { avoid: true })) };
    }),
  }));
  groups.forEach(g => g.fams.forEach(f => f.rungs.forEach(c => { if (!yesBy[c.n]) yesBy[c.n] = c; })));
  const denim = (p.denim || []).map(c => make(c));
  denim.forEach(c => { if (!yesBy[c.n]) yesBy[c.n] = c; });

  const no = p.no.map(f => ({
    ...f,
    rungs: f.rungs.map(c => {
      const o = make(c, { avoid: true });
      if (yesBy[c.inst]) o.instead = yesBy[c.inst];
      return o;
    }),
  }));
  const heroes = p.heroes.map(n => yesBy[n]).filter(Boolean).map(c => ({ ...c, hero: true }));
  const combos = p.combos
    .map(k => ({ ...k, bands: k.parts.map(n => yesBy[n]).filter(Boolean) }))
    .filter(k => k.bands.length > 1)
    .map(k => {
      const vs = k.bands.map(b => b.v);
      return { ...k, range: `v${Math.min(...vs)}–v${Math.max(...vs)}` };
    });
  const pieces = (p.heroPieces || []).map(x => make({ n: x.n, h: x.h, note: x.t, sub: x.c }));

  return { p, groups, no, denim, heroes, combos, pieces, yesBy };
}

// ---------------------------------------------------------------------------------------------
// State

// A personal link (for example .../rebecca/) names its owner in the page itself,
// so that phone always opens on her own card, however it was last left.
const HOME = document.querySelector('meta[name="cc-person"]')?.content || '';
const hasHome = PROFILES.some(p => p.id === HOME);

const state = {
  profileId: hasHome ? HOME : store.get('profile', PROFILES[0].id),
  tab: store.get('tab', 'yes'),
};
if (!PROFILES.some(p => p.id === state.profileId)) state.profileId = PROFILES[0].id;

let model = null;      // the built profile on screen
let ov = null;         // the open full-screen view: { key, i, bare, copied, back }
const lists = new Map(); // every tappable run of colours on the page, so swiping knows what comes next

const reg = (key, group, items) => { lists.set(key, { group, items }); return key; };
const openAttrs = (key, i) => `data-act="open" data-list="${esc(key)}" data-i="${i}"`;

// ---------------------------------------------------------------------------------------------
// Dressing the page in the person's own colours

const mix = (hex, t) => '#' + toRgb(hex).map(x => Math.round(x + (255 - x) * t).toString(16).padStart(2, '0')).join('');
// Lighten a colour until dark text reads comfortably on it.
const soften = hex => { let t = 0.2; while (t < 0.9 && toLab(mix(hex, t))[0] < 80) t += 0.05; return mix(hex, t); };
// A small pie of someone's hero colours, used wherever a person is shown.
const avatar = heroes => {
  const cs = heroes.slice(0, 4);
  if (!cs.length) return 'var(--accent)';
  return `conic-gradient(from -45deg, ${cs.map((c, i) => `${c.h} ${(i * 100) / cs.length}% ${((i + 1) * 100) / cs.length}%`).join(', ')})`;
};

let themeBase = '#F7F5F6';
function dress() {
  const { p, heroes, yesBy } = model;
  const named = (p.wash || []).map(n => yesBy[n]).filter(Boolean);
  const src = (named.length ? named : heroes).slice(0, 4).map(c => soften(c.h));
  while (src.length && src.length < 4) src.push(src[src.length - 1]);
  const root = document.documentElement.style;
  root.setProperty('--accent', p.accent);
  root.setProperty('--paper', p.paper || '#F7F5F6');
  src.forEach((h, i) => root.setProperty('--w' + (i + 1), h));
  themeBase = src[0] || p.paper || '#F7F5F6';
  if ($theme && !ov) $theme.setAttribute('content', themeBase);
}

// ---------------------------------------------------------------------------------------------
// Pieces of the page

function header() {
  const { p, heroes } = model;
  return `
  <header class="top">
    <div class="wash" aria-hidden="true"></div>
    <div class="top-row">
      <span class="brand">Colour Card</span>
      <button class="who" data-act="people" aria-haspopup="dialog" aria-label="Change person. Showing ${esc(p.name)}">
        <span class="av" aria-hidden="true" style="background:${avatar(heroes)}"></span>Switch<span class="chev" aria-hidden="true">▾</span>
      </button>
    </div>
    <h1>${esc(p.name)}</h1>
    <p class="season">${esc(p.season)}</p>
    <div class="traits">${p.tagline.split(' · ').map(t => `<span>${esc(t)}</span>`).join('')}</div>
  </header>`;
}

const ICONS = {
  yes: '<circle cx="12" cy="12" r="9"/><path d="M8 12.4l2.8 2.8L16.2 9.6"/>',
  no: '<circle cx="12" cy="12" r="9"/><path d="M5.7 5.7l12.6 12.6"/>',
  combos: '<rect x="5" y="3.5" width="14" height="17" rx="3.5"/><path d="M5 10.5h14M5 15.5h14"/>',
  style: '<path d="M12 8.4c0-1.2 1.7-1.4 1.7-2.9a1.7 1.7 0 0 0-3.4-.3"/><path d="M12 8.4l-8.3 6c-1.1.8-.6 2.6.8 2.6h15c1.4 0 1.9-1.8.8-2.6l-8.3-6z"/>',
};

function tabsNav() {
  const { p } = model;
  const tabs = [['yes', 'Yes'], ['no', 'No'], ['combos', 'Combos']];
  if (p.style) tabs.push(['style', 'Style']);
  return `<nav class="tabbar" role="tablist" aria-label="Sections"><div class="inner">${tabs
    .map(([k, l]) => `<button class="tab" role="tab" data-act="tab" data-tab="${k}" aria-selected="${state.tab === k}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>${l}</button>`)
    .join('')}</div></nav>`;
}

function rung(c, key, i) {
  const side = c.avoid
    ? `<span class="tag">${esc(c.zoneText)}</span>`
    : c.hero ? '<span class="herotag">★ HERO</span>' : '';
  const zones = !c.avoid && c.zones.length
    ? `<div class="zones">${c.zones.map(z => `<span class="tag">${z}</span>`).join('')}</div>`
    : '';
  const instead = c.instead
    ? `<div class="instead"><i style="background:${c.instead.h}"></i><span>Instead: <b>${esc(c.instead.n)}</b></span></div>`
    : '';
  return `
  <button class="rung" ${openAttrs(key, i)} style="background:${c.h};color:${c.fg}">
    <div>
      <div class="nm">${esc(c.n)}</div>
      <div class="meta">${c.h}${model.p.zones ? ` · v${c.v}` : ''}</div>
    </div>
    <div class="side">${side}</div>
    ${zones}
    ${c.note ? `<div class="note">${esc(c.note)}</div>` : ''}
    ${instead}
  </button>`;
}

const chips = (cls, arr) => `<div class="chips ${cls}">${arr.map(x => `<span>${esc(x)}</span>`).join('')}</div>`;

function labelsBox() {
  const w = model.p.whiteLabels;
  if (!w) return '';
  return `
  <div class="box labels">
    <h3>Reading shop labels</h3>
    <p>Shops use white names loosely, so always check the colour itself. As a rule of thumb:</p>
    <div><div class="label" style="color:var(--yes)">Usually yours</div>${chips('yes', w.yours)}</div>
    <div><div class="label" style="color:var(--check)">Check first</div>${chips('check', w.check)}</div>
    <div><div class="label" style="color:var(--no)">Usually not</div>${chips('not', w.not)}</div>
    <div><div class="label">The paper test</div><p style="margin-top:4px">${esc(w.paper)}</p></div>
  </div>`;
}

function family(f) {
  const key = reg('fam:' + f.id, f.fam, f.rungs);
  const wkey = f.wrong.length ? reg('wrong:' + f.id, 'Wrong ' + f.fam.toLowerCase(), f.wrong) : null;
  return `
  <div class="fam" id="fam-${esc(f.id)}">
    <div class="fam-head">
      <h3>${esc(f.fam)}${f.isLadder ? ' <em>ladder</em>' : ''}</h3>
      <p>${esc(f.sub)}</p>
    </div>
    <div class="ladder">${f.rungs.map((c, i) => rung(c, key, i)).join('')}</div>
    ${wkey ? `
    <div class="label">Wrong ${esc(f.fam.toLowerCase())}</div>
    <div class="wrongs">${f.wrong.map((c, i) => `
      <button class="wrong" ${openAttrs(wkey, i)} style="background:${c.h};color:${c.fg}"><b>${esc(c.n)}</b><span>${esc(c.note)}</span></button>`).join('')}
    </div>` : ''}
    ${f.tip ? `<p class="tip">${esc(f.tip)}</p>` : ''}
    ${f.isWhite ? labelsBox() : ''}
  </div>`;
}

function helpFolds() {
  const { p } = model;
  const where = p.zones ? `
    <details>
      <summary>Where each depth works</summary>
      <div class="body">
        <div class="where">
          ${Object.keys(ZONE_NAMES).map(k => `<span class="tag">${ZONE_NAMES[k]}</span><span class="range">v${p.zones[k][0]}–${p.zones[k][1]}</span><span>${ZONE_HELP[k]}</span>`).join('')}
          <span class="tag soft">Belt</span><span class="range">any</span><span>Match the trousers, or echo the top</span>
          <span class="tag soft">Shoes &amp; bag</span><span class="range">any</span><span>Echo a colour from the outfit</span>
        </div>
        <p><b>v</b> is value: how light or deep a colour is, from 1 (lightest) to 10 (deepest).${p.budget ? ` Keep one outfit within about ${p.budget} steps.` : ''}</p>
      </div>
    </details>` : '';
  return `
  <div class="acc">
    ${where}
    <details>
      <summary>Before you hold it to fabric</summary>
      <div class="body">
        <ul>
          <li>Turn the screen brightness right up.</li>
          <li>Switch off True Tone and Night Shift (Settings → Display &amp; Brightness). Both tint the screen.</li>
          <li>Compare by a window in daylight if you can. Shop lighting changes colours.</li>
        </ul>
        <p>A screen glows and fabric doesn't, so a match on screen is a strong hint, not proof. The screen stays awake while a colour is full screen.</p>
      </div>
    </details>
  </div>`;
}

function yesView() {
  const { p, groups, heroes, denim } = model;
  const disc = cs => `linear-gradient(155deg, ${cs[0].h}, ${cs[Math.floor(cs.length / 2)].h} 50%, ${cs[cs.length - 1].h})`;
  const hkey = reg('heroes', 'Heroes', heroes);
  const dkey = denim.length && p.denimText ? reg('denim', 'Denim', denim) : null;
  const dial = groups.flatMap(g => g.fams).map(f =>
    `<button data-act="jump" data-id="${esc(f.id)}"><i style="background:${disc(f.rungs)}"></i>${esc(f.fam)}</button>`).join('')
    + (dkey ? `<button data-act="jump" data-id="denim"><i style="background:${disc(denim)}"></i>Denim</button>` : '');

  return `
  ${p.starterNote ? `<div class="notice"><b>Starter palette</b>${esc(p.starterNote)}</div>` : ''}

  <section class="sec">
    <div class="sec-head">
      <h2>${p.heroTitle || 'The <em>heroes</em>'}</h2>
      <p>${esc(p.heroSub || 'The colours that lift the face. Wear them at the collar.')}</p>
    </div>
    <div class="hero-row">${heroes.map((c, i) => `
      <button class="chipcard" ${openAttrs(hkey, i)}>
        <div class="sw" style="background:${c.h}"><span style="color:${c.fg}">★</span></div>
        <div class="nm">${esc(c.n)}</div><span class="hex">${c.h}</span>
      </button>`).join('')}
    </div>
  </section>

  <section class="sec" style="margin-top:18px">
    <div class="sec-head"><h2>The whole <em>palette</em></h2></div>
    <p class="lead">${p.yesIntro}</p>
    <div class="dial">${dial}</div>
    ${helpFolds()}
  </section>

  ${groups.map(g => `
  <section>
    <div class="group-head"><div class="label">${esc(g.title)}</div><p>${esc(g.sub)}</p></div>
    ${g.fams.map(family).join('')}
    ${g.extra ? `
    <div class="fam">
      <div class="fam-head"><h3>${esc(g.extraTitle)}</h3><p>${esc(g.extra)}</p></div>
      <button class="linkbtn" data-act="tab" data-tab="no">See the No tab</button>
    </div>` : ''}
  </section>`).join('')}

  ${dkey ? `
  <section>
    <div class="group-head"><div class="label">Jeans</div></div>
    <div class="fam" id="fam-denim">
      <div class="fam-head"><h3>Denim</h3></div>
      <p class="lead">${p.denimText.lead}</p>
      <div class="denim">${denim.map((c, i) => `
        <button ${openAttrs(dkey, i)}>
          <div class="sw" style="background:${c.h}"><span style="color:${c.fg}">v${c.v}</span></div>
          <div class="nm">${esc(c.n)}</div><span class="hex">${c.h}</span>
        </button>`).join('')}
      </div>
      <div class="twocol">
        <div><div class="label" style="color:var(--yes)">Yours</div>${esc(p.denimText.yours)}</div>
        <div><div class="label" style="color:var(--no)">Not yours</div>${esc(p.denimText.notYours)}</div>
      </div>
    </div>
  </section>` : ''}`;
}

function noView() {
  const { p, no } = model;
  return `
  <section class="sec">
    <div class="sec-head"><h2>Colours to <em>avoid</em></h2></div>
    <p class="lead">${esc(p.noIntro)}</p>
  </section>
  ${no.map((f, n) => {
    const key = reg('no:' + n, f.fam, f.rungs);
    return `
    <div class="fam">
      <div class="fam-head"><h3>${esc(f.fam)}</h3><p>${esc(f.sub)}</p></div>
      <div class="ladder">${f.rungs.map((c, i) => rung(c, key, i)).join('')}</div>
      ${f.isWhite ? labelsBox() : ''}
    </div>`;
  }).join('')}`;
}

function combosView() {
  const { p, combos } = model;
  const key = reg('combos', 'Combos', combos);
  return `
  <section class="sec">
    <div class="sec-head"><h2>${p.budget ? 'Outfits <em>in budget</em>' : 'Combinations <em>to try</em>'}</h2></div>
    <p class="lead">${esc(p.combosIntro)}</p>
    <div class="combos">${combos.map((k, i) => {
      const flex = BAND_FLEX[k.bands.length] || k.bands.map(() => 1);
      return `
      <button class="combo" ${openAttrs(key, i)}>
        <div class="stack">${k.bands.map((b, j) => `<div style="flex:${flex[j]};background:${b.h}"></div>`).join('')}</div>
        <div class="nm">${esc(k.title)}</div>
        <div class="parts">${k.bands.map(b => esc(b.n)).join(' · ')}${p.budget ? ` · <span class="hex">${k.range}</span>` : ''}</div>
      </button>`;
    }).join('')}
    </div>
  </section>`;
}

function styleView() {
  const { p, pieces } = model;
  const key = pieces.length ? reg('pieces', 'Pieces that work', pieces) : null;
  return `
  <section class="sec">
    <div class="label" style="color:var(--accent);margin-bottom:6px">${esc(p.styleHead.eyebrow)}</div>
    <div class="sec-head"><h2>${esc(p.styleHead.title)}</h2></div>
    <p class="lead">${esc(p.styleHead.intro)}</p>
    <div class="rules">${(p.styleRules || []).map((t, i) => `<div class="rule"><span>${String(i + 1).padStart(2, '0')}</span><span>${esc(t)}</span></div>`).join('')}</div>
  </section>
  ${key ? `
  <section>
    <div class="group-head"><div class="label">Pieces that already work</div></div>
    <div class="pieces">${pieces.map((x, i) => `
      <button class="piece" ${openAttrs(key, i)}>
        <i style="background:${x.h}"></i>
        <span><b>${esc(x.n)}</b><small>${esc(x.sub)}</small><span class="d">${esc(x.note)}</span></span>
      </button>`).join('')}
    </div>
  </section>` : ''}
  <section>
    <div class="group-head"><div class="label">Garment by garment</div></div>
    ${p.style.map(s => `
    <div class="box sgroup">
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.sub)}</p>
      <div class="label" style="color:var(--yes)">Look for</div>${chips('yes', s.yes)}
      <div class="label" style="color:var(--no)">Skip</div>${chips('not', s.no)}
    </div>`).join('')}
  </section>`;
}

function footer() {
  const { p } = model;
  const installed = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  return `
  <footer class="foot">
    <div>★ = hero (lifts the face)${p.zones ? ' · <b>v</b> = value, 1 (lightest) to 10 (deepest)' : ''}</div>
    <div>Hex values are the source of truth for matching. Judge colours in daylight — a shop's lighting will lie.</div>
    ${installed ? '' : '<div>To keep this on your phone: in Safari tap Share, then Add to Home Screen.</div>'}
    <div class="ver">${VERSION}</div>
  </footer>`;
}

function render() {
  const p = PROFILES.find(x => x.id === state.profileId) || PROFILES[0];
  model = build(p);
  if (state.tab === 'style' && !p.style) state.tab = 'yes';
  if (!['yes', 'no', 'combos', 'style'].includes(state.tab)) state.tab = 'yes';
  lists.clear();
  dress();
  document.title = `${p.name} · Colour Card`;
  const view = { yes: yesView, no: noView, combos: combosView, style: styleView }[state.tab]();
  $app.innerHTML = `<div class="wrap">${header()}<main>${view}</main>${footer()}</div>${tabsNav()}`;
}

// ---------------------------------------------------------------------------------------------
// Full-screen colour

let wakeLock = null;
async function keepAwake(on) {
  try {
    if (on && 'wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen');
    else if (!on && wakeLock) { await wakeLock.release(); wakeLock = null; }
  } catch { /* not supported or refused: the screen just follows the phone's own timer */ }
}

function drawOverlay() {
  const list = lists.get(ov.key);
  const cur = list.items[ov.i];
  const multi = !!cur.bands;
  const bands = multi ? cur.bands : [cur];
  const flex = BAND_FLEX[bands.length] || bands.map(() => 1);
  const first = bands[0];
  const last = bands[bands.length - 1];
  const btn = c => `background:${c.light ? 'rgba(255,255,255,.5)' : 'rgba(0,0,0,.28)'};color:${c.fg}`;
  const many = list.items.length > 1;

  const info = multi
    ? `<div class="ov-title">${esc(cur.title)}</div>${cur.range && model.p.budget ? `<div class="ov-meta">${cur.range}</div>` : ''}`
    : `<div class="ov-title">${esc(cur.n)}${cur.hero ? ' ★' : ''}</div>
       <div class="ov-meta">${cur.h} · value ${cur.v}</div>
       ${cur.zoneText ? `<div class="ov-zones">${esc(cur.zoneText)}</div>` : ''}
       ${cur.note ? `<div class="ov-note">${esc(cur.note)}</div>` : ''}
       ${cur.instead ? `<button class="ov-btn ov-inst" data-ov="instead" style="${btn(first)}"><i style="background:${cur.instead.h}"></i>Compare with ${esc(cur.instead.n)}</button>` : ''}`;

  $ov.className = 'ov' + (ov.bare ? ' bare' : '');
  $ov.innerHTML = `
    ${bands.map((b, j) => `
    <div class="ov-band" style="flex:${flex[j]};background:${b.h};color:${b.fg}">
      ${multi ? `<span class="ov-bandlabel" style="${j === 0 ? '' : 'top:12px;bottom:auto'}">${esc(b.n)} · ${b.h} · v${b.v}</span>` : ''}
    </div>`).join('')}
    <div class="ov-chrome">
      <div style="color:${first.fg}">
        <div class="ov-top">
          <div class="ov-crumb">${esc(list.group)}${many ? ` · ${ov.i + 1} / ${list.items.length}` : ''}</div>
          <button class="ov-btn ov-x" data-ov="close" aria-label="Close" style="${btn(first)}">×</button>
        </div>
        <div class="ov-info">${info}</div>
      </div>
      <div class="ov-bottom" style="color:${last.fg}">
        <div class="ov-nav">
          ${many ? `<button class="ov-btn ov-arrow" data-ov="prev" aria-label="Previous colour" style="${btn(last)}">‹</button>` : '<span></span>'}
          ${multi ? '<span></span>' : `<button class="ov-btn" data-ov="copy" style="${btn(last)}">${ov.copied ? 'Copied' : 'Copy hex'}</button>`}
          ${many ? `<button class="ov-btn ov-arrow" data-ov="next" aria-label="Next colour" style="${btn(last)}">›</button>` : '<span></span>'}
        </div>
        <div class="ov-hint">tap to hide labels${many ? ' · swipe to change' : ''} · swipe down to close</div>
      </div>
    </div>`;
  if ($theme) $theme.setAttribute('content', first.h);
}

function openOverlay(key, i, back = null) {
  if (!lists.has(key)) return;
  ov = { key, i, bare: false, copied: false, back };
  $ov.hidden = false;
  document.body.classList.add('locked');
  drawOverlay();
  keepAwake(true);
}

function closeOverlay() {
  if (!ov) return;
  if (ov.back) { const b = ov.back; ov = { ...b, bare: false, copied: false, back: null }; drawOverlay(); return; }
  ov = null;
  $ov.hidden = true;
  $ov.innerHTML = '';
  document.body.classList.remove('locked');
  if ($theme) $theme.setAttribute('content', themeBase);
  keepAwake(false);
}

function stepOverlay(d) {
  if (!ov) return;
  const n = lists.get(ov.key).items.length;
  if (n < 2) return;
  ov.i = (ov.i + d + n) % n;
  ov.copied = false;
  drawOverlay();
}

async function copyHex() {
  const cur = lists.get(ov.key).items[ov.i];
  try { await navigator.clipboard.writeText(cur.h); } catch { /* clipboard refused: the hex is on screen anyway */ }
  if (ov) { ov.copied = true; drawOverlay(); }
}

function compareInstead() {
  const cur = lists.get(ov.key).items[ov.i];
  if (!cur.instead) return;
  const key = reg('compare', 'Not yours / yours', [{ title: `${cur.n} → ${cur.instead.n}`, bands: [cur, cur.instead] }]);
  openOverlay(key, 0, { key: ov.key, i: ov.i });
}

let touch = null;
let swiped = false;
$ov.addEventListener('touchstart', e => { touch = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }, { passive: true });
$ov.addEventListener('touchend', e => {
  if (!touch || !ov) return;
  const dx = e.changedTouches[0].clientX - touch.x;
  const dy = e.changedTouches[0].clientY - touch.y;
  touch = null;
  const act = Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) ? () => stepOverlay(dx < 0 ? 1 : -1)
    : dy > 90 && Math.abs(dy) > Math.abs(dx) ? closeOverlay : null;
  if (!act) return;
  swiped = true;
  setTimeout(() => { swiped = false; }, 400);
  act();
}, { passive: true });

$ov.addEventListener('click', e => {
  if (!ov) return;
  if (swiped) { swiped = false; return; }
  const b = e.target.closest('[data-ov]');
  if (!b) { ov.bare = !ov.bare; $ov.classList.toggle('bare', ov.bare); return; }
  ({ close: closeOverlay, prev: () => stepOverlay(-1), next: () => stepOverlay(1), copy: copyHex, instead: compareInstead })[b.dataset.ov]();
});

// ---------------------------------------------------------------------------------------------
// People sheet

function openSheet() {
  $sheet.innerHTML = `
  <div class="sheet" role="dialog" aria-label="Whose colours?">
    <h2>Whose colours?</h2>
    ${PROFILES.map(p => {
      const m = p.id === model.p.id ? model : build(p);
      return `
      <button class="person" data-person="${esc(p.id)}" aria-current="${p.id === model.p.id}">
        <span class="av" aria-hidden="true" style="background:${avatar(m.heroes)}"></span>
        <span><b>${esc(p.name)}</b><small>${esc(p.season)}</small></span>
        ${p.id === model.p.id ? '<span class="tick" aria-hidden="true">✓</span>' : p.status === 'starter' ? '<span class="badge">Starter</span>' : '<span></span>'}
      </button>`;
    }).join('')}
    <p class="foot-note">Adding a new person, with a colour analysis to work out her season, comes in a later stage.</p>
  </div>`;
  $sheet.hidden = false;
  document.body.classList.add('locked');
}
function closeSheet() {
  $sheet.hidden = true;
  $sheet.innerHTML = '';
  if (!ov) document.body.classList.remove('locked');
}
$sheet.addEventListener('click', e => {
  const b = e.target.closest('[data-person]');
  if (b) {
    state.profileId = b.dataset.person;
    if (!hasHome) store.set('profile', state.profileId);
    closeSheet();
    render();
    window.scrollTo(0, 0);
  } else if (!e.target.closest('.sheet')) closeSheet();
});

// ---------------------------------------------------------------------------------------------
// Taps on the page

$app.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (!b) return;
  const act = b.dataset.act;
  if (act === 'open') openOverlay(b.dataset.list, +b.dataset.i);
  else if (act === 'people') openSheet();
  else if (act === 'tab') {
    state.tab = b.dataset.tab;
    store.set('tab', state.tab);
    render();
    window.scrollTo(0, 0);
  } else if (act === 'jump') {
    const el = document.getElementById('fam-' + b.dataset.id);
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (el) el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
  }
});

window.addEventListener('keydown', e => {
  if (ov) {
    if (e.key === 'ArrowRight') stepOverlay(1);
    else if (e.key === 'ArrowLeft') stepOverlay(-1);
    else if (e.key === 'Escape') closeOverlay();
  } else if (!$sheet.hidden && e.key === 'Escape') closeSheet();
});

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && ov) keepAwake(true);
});

const onScroll = () => document.body.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });

render();
onScroll();

// Offline support. If this fails the app still works whenever there is a signal.
// When a newer version has been fetched in the background, switch to it straight away if the app
// has only just opened and nothing has been tapped; otherwise offer a button, so nothing jumps mid-use.
let touched = false;
window.addEventListener('pointerdown', () => { touched = true; }, { capture: true, once: true });
const $update = document.getElementById('update');
$update.addEventListener('click', () => location.reload());

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register(new URL('../sw.js', import.meta.url)).catch(() => {});
  let timer = null;
  navigator.serviceWorker.addEventListener('message', e => {
    if (!e.data || e.data.type !== 'updated') return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      let already = false;
      try { already = sessionStorage.getItem('cc.reloaded') === '1'; sessionStorage.setItem('cc.reloaded', '1'); } catch { already = true; }
      if (!touched && !ov && !already) location.reload();
      else $update.hidden = false;
    }, 1500);
  });
}
