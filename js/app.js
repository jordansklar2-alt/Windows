/* Windows 10 Mobile Launcher */
'use strict';

const $ = (id) => document.getElementById(id);

/* ============================= data ============================= */

const ACCENTS = [
  { name: 'Blue',   main: '#0078D7', dark: '#005A9E' },
  { name: 'Teal',   main: '#00B294', dark: '#00776C' },
  { name: 'Lime',   main: '#A4CF3E', dark: '#7E9E2A' },
  { name: 'Orange', main: '#F09609', dark: '#B26B00' },
  { name: 'Pink',   main: '#E3008C', dark: '#A80068' },
  { name: 'Red',    main: '#E81123', dark: '#A8000F' },
  { name: 'Purple', main: '#68217A', dark: '#4A1757' },
  { name: 'Mango',  main: '#FF8C00', dark: '#B36200' },
  { name: 'Cyan',   main: '#0099BC', dark: '#00697F' },
  { name: 'Green',  main: '#107C10', dark: '#0B570B' },
  { name: 'Cobalt', main: '#0050EF', dark: '#0036A5' },
  { name: 'Crimson',main: '#C30052', dark: '#870038' },
];

const APPS = [
  { id: 'clock',     name: 'Clock',        glyph: '⏰', color: 'accent',  size: 'wide',   type: 'generic', live: 'clock',   group: 'glance' },
  { id: 'mail',      name: 'Outlook Mail', glyph: '✉', color: '#0072C6', size: 'medium', type: 'generic', group: 'glance' },
  { id: 'calendar',  name: 'Calendar',     glyph: '🗓', color: 'accent',  size: 'medium', type: 'generic', live: 'calendar', group: 'glance' },
  { id: 'phone',     name: 'Phone',        glyph: '📞', color: '#217346', size: 'medium', type: 'generic', group: 'glance' },
  { id: 'messaging', name: 'Messaging',    glyph: '💬', color: '#0078D3', size: 'medium', type: 'generic', group: 'glance' },
  { id: 'weather',   name: 'Weather',      glyph: '☀', color: '#00838F', size: 'wide',   type: 'weather', live: 'weather', group: 'glance' },
  { id: 'photos',    name: 'Photos',       glyph: '🖼', color: '#B01E3C', size: 'medium', type: 'generic', live: 'photos',  group: 'glance' },
  { id: 'people',    name: 'People',       glyph: '👥', color: '#7E3F98', size: 'medium', type: 'generic', group: 'glance' },

  { id: 'news',      name: 'MSN News',     glyph: '📰', color: '#018574', size: 'wide',   type: 'generic', live: 'news',    group: 'play' },
  { id: 'edge',      name: 'Microsoft Edge', glyph: '🌐', color: '#1263AA', size: 'medium', type: 'generic', group: 'play' },
  { id: 'store',     name: 'Store',        glyph: '🛍', color: '#005A9E', size: 'medium', type: 'generic', group: 'play' },
  { id: 'music',     name: 'Groove Music', glyph: '🎵', color: '#C30052', size: 'medium', type: 'generic', group: 'play' },
  { id: 'onedrive',  name: 'OneDrive',     glyph: '☁', color: '#094AB2', size: 'medium', type: 'generic', group: 'play' },
  { id: 'calculator',name: 'Calculator',   glyph: '🧮', color: '#68217A', size: 'small',  type: 'calculator', group: 'play' },
  { id: 'alarms',    name: 'Alarms',       glyph: '⏰', color: '#8764B8', size: 'small',  type: 'generic', group: 'play' },
  { id: 'notes',     name: 'OneNote',      glyph: '📓', color: '#7719AA', size: 'small',  type: 'notes',   group: 'play' },
  { id: 'camera',    name: 'Lumia Camera', glyph: '📷', color: '#5C2D91', size: 'small',  type: 'generic', group: 'play' },
  { id: 'maps',      name: 'Maps',         glyph: '🗺', color: '#00709F', size: 'small',  type: 'generic', group: 'play' },
  { id: 'xbox',      name: 'Xbox',         glyph: '🎮', color: '#107C10', size: 'small',  type: 'generic', group: 'play' },
  { id: 'skype',     name: 'Skype',        glyph: '🆂', color: '#00AFF0', size: 'small',  type: 'generic', group: 'play' },
  { id: 'settings',  name: 'Settings',     glyph: '⚙', color: '#4A4A4A', size: 'small',  type: 'settings', group: 'play' },
];

const HEADLINES = [
  ['Windows 10 Mobile turns a phone into a PC', 'Continuum gets a new lease on life'],
  ['Live tiles return in fan-made launcher', 'Community rebuilds the classic Start'],
  ['Lumia cameras still impress in 2026', 'PureView samples compared'],
  ['UWP apps gain a second wind', 'Developers revisit the Store'],
];

const WEATHER_DAYS = [
  ['Today', '☀', 74, 61], ['Sat', '⛅', 71, 59], ['Sun', '🌧', 64, 55],
  ['Mon', '⛈', 62, 54], ['Tue', '☀', 70, 58],
];

const SUGGEST_WORDS = [
  'the','and','you','are','for','that','this','with','have','not','was','but','all','can','her','has',
  'hello','launcher','windows','phone','tile','tiles','live','lock','screen','keyboard','message','today',
  'tomorrow','thanks','please','meeting','calendar','weather','music','photos','settings','people','store',
  'about','after','again','because','before','could','every','first','great','house','just','know','large',
  'little','make','more','most','never','other','place','right','small','sound','still','story','there',
  'these','think','those','through','under','water','where','which','while','world','would','write','year',
];

const MAIL_SENDERS = [
  ['Jordan', 'did you try the launcher?'],
  ['Marta', 'lunch at 1? 🍜'],
  ['Store', 'Your apps were updated'],
  ['Alex', 'meeting moved to 4 PM'],
];

/* ============================= state ============================= */

const state = {
  locked: true,
  pin: '',
  toggles: { wifi: true, bluetooth: false, airplane: false, rotate: false, brightness: false, location: true },
  mailCount: 3,
  notifications: [],
  mailIdx: 0,
  accent: ACCENTS[0],
  currentApp: null,
  calc: { cur: '0', prev: null, op: null, fresh: true },
};

/* ============================= clock ============================= */

function tickClock() {
  const now = new Date();
  const hm = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).replace(/\s?[AP]M/i, '');
  const hm12 = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  $('sbTime').textContent = hm12;
  $('lockTime').textContent = hm;
  $('lockDate').textContent = now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
  $('acDate').textContent = now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
  const clockFace = document.querySelector('.tile[data-app="clock"] .face.front .t-content');
  if (clockFace) {
    clockFace.innerHTML = '<div class="lv-row"><span class="lv-big">' + hm + '</span></div>' +
      '<div class="lv-sub">' + now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' }) + '</div>';
  }
  const calFace = document.querySelector('.tile[data-app="calendar"] .face.front .t-content');
  if (calFace) {
    calFace.innerHTML = '<div class="lv-row"><span class="lv-big">' + now.getDate() + '</span>' +
      '<span style="font-size:15px;font-weight:300;opacity:.9">' + now.toLocaleDateString([], { weekday: 'long' }) + '</span></div>' +
      '<div class="lv-sub">Design sync · 3:00 PM</div>';
  }
}

/* ============================= tiles ============================= */

const TILE_GROUPS = [
  ['glance', 'Life at a glance'],
  ['play', 'Play and explore'],
];

function buildTiles() {
  const grid = $('tileGrid');
  grid.innerHTML = '';
  for (const [key, label] of TILE_GROUPS) {
    const head = document.createElement('div');
    head.className = 'group-label';
    head.textContent = label;
    grid.appendChild(head);
    for (const app of APPS.filter((a) => a.group === key)) {
      const tile = document.createElement('div');
      tile.className = 'tile s-' + app.size;
      tile.dataset.app = app.id;
      tile.style.background = app.color === 'accent' ? 'var(--accent)' : app.color;
      const glyphHTML = app.live
        ? '<div class="t-content"></div>'
        : '<span class="t-glyph">' + app.glyph + '</span>';
      tile.innerHTML =
        '<div class="faces">' +
          '<div class="face front">' + glyphHTML + '<span class="t-name">' + app.name + '</span></div>' +
          '<div class="face back"></div>' +
        '</div>';
      if (app.id === 'mail') tile.insertAdjacentHTML('beforeend', '<span class="t-badge">' + state.mailCount + '</span>');
      tile.addEventListener('click', () => openApp(app.id));
      grid.appendChild(tile);
    }
  }
}

const liveState = { step: 0 };

function liveContent(kind, step) {
  const now = new Date();
  switch (kind) {
    case 'weather': {
      const conds = [
        '<div class="lv-row"><span class="lv-temp">72°</span><span style="font-size:40px">☀</span></div><div class="lv-cond">Seattle · Sunny</div>',
        '<div class="lv-row"><span class="lv-big">61°</span><span class="lv-temp">74°</span></div><div class="lv-cond">Rain tonight</div>',
        '<div class="lv-head">Seattle</div><div class="lv-temp">72°</div><div class="lv-cond">Sunny · H 74° L 61°</div>',
      ];
      return conds[step % conds.length];
    }
    case 'mail': {
      const [who, what] = MAIL_SENDERS[step % MAIL_SENDERS.length];
      return '<div class="lv-head">' + who + '</div><div class="lv-sub">' + what + '</div>';
    }
    case 'news': {
      const [head, sub] = HEADLINES[step % HEADLINES.length];
      return '<div class="lv-head">' + head + '</div><div class="lv-sub">' + sub + '</div>';
    }
    case 'photos': {
      const shots = [['🏔', '#1B5E7A'], ['🌊', '#0E6E8C'], ['🌆', '#6C3F8F'], ['🌲', '#1E6B3A'], ['🌅', '#B05A2A']];
      const [emoji, bg] = shots[step % shots.length];
      return { emoji, bg };
    }
    case 'calendar': return null;
  }
}

function applyLiveFace(app, faceEl, content) {
  if (app.live === 'photos' && content && content.emoji) {
    faceEl.innerHTML = '<div class="lv-photo lv-slide" style="background:' + content.bg + '">' + content.emoji + '</div>';
  } else if (typeof content === 'string') {
    faceEl.innerHTML = '<div class="t-content lv-slide">' + content + '</div>';
  }
}

function liveTick() {
  const liveApps = APPS.filter((a) => a.live && a.live !== 'calendar' && a.live !== 'clock');
  const app = liveApps[state.mailIdx % liveApps.length];
  state.mailIdx++;
  liveState.step++;
  const tile = document.querySelector('.tile[data-app="' + app.id + '"]');
  if (!tile) return;
  const front = tile.querySelector('.face.front');
  const back = tile.querySelector('.face.back');
  const content = liveContent(app.live, liveState.step);
  if (tile.classList.contains('flip')) {
    applyLiveFace(app, front, content);
    tile.classList.remove('flip');
  } else {
    applyLiveFace(app, back, content);
    tile.classList.add('flip');
  }
  if (app.live === 'photos') tile.style.background = tile.classList.contains('flip') ? '' : tile.style.background;
}

/* ============================= notifications ============================= */

function pushNotification(appId, text) {
  const app = APPS.find((a) => a.id === appId) || { name: 'System', color: '#767676', glyph: '🔔' };
  const time = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  state.notifications.unshift({ name: app.name, color: app.color === 'accent' ? state.accent.main : app.color, glyph: app.glyph, text, time });
  renderNotifications();
  showBanner(app, text);
}

function renderNotifications() {
  const wrap = $('acNotes');
  wrap.innerHTML = state.notifications.map((n) =>
    '<div class="ac-note"><span class="ln-glyph" style="background:' + n.color + '">' + n.glyph + '</span>' +
    '<span>' + n.name + ' — ' + n.text + '</span><span class="an-time">' + n.time + '</span></div>'
  ).join('') || '<div class="ss-empty">No new notifications</div>';
  renderLockNotifications();
}

function renderLockNotifications() {
  const wrap = document.querySelector('.lock-notifications');
  wrap.innerHTML = state.notifications.slice(0, 3).map((n) =>
    '<div class="lock-note"><span class="ln-glyph" style="background:' + n.color + '">' + n.glyph + '</span><span>' + n.name + ' — ' + n.text + '</span></div>'
  ).join('');
}

let bannerTimer = null;
function showBanner(app, text) {
  const b = $('banner');
  $('bannerGlyph').textContent = app.glyph;
  $('bannerGlyph').style.background = app.color === 'accent' ? state.accent.main : app.color;
  $('bannerText').textContent = app.name + ' — ' + text;
  b.classList.add('visible');
  clearTimeout(bannerTimer);
  bannerTimer = setTimeout(() => b.classList.remove('visible'), 3500);
}

/* ============================= action center ============================= */

const TOGGLES = [
  { key: 'wifi',      label: 'Wi-Fi',     on: '📶' },
  { key: 'bluetooth', label: 'Bluetooth', on: 'ᛒ' },
  { key: 'airplane',  label: 'Airplane mode', on: '✈' },
  { key: 'rotate',    label: 'Rotation lock', on: '🔒' },
  { key: 'brightness',label: 'Brightness', on: '☀' },
  { key: 'location',  label: 'Location',  on: '📍' },
];

function buildQuickActions() {
  const wrap = $('acQuick');
  wrap.innerHTML = '';
  for (const t of TOGGLES) {
    const btn = document.createElement('button');
    btn.className = state.toggles[t.key] ? 'on' : '';
    btn.innerHTML = '<span class="aq-ico">' + t.on + '</span><span>' + t.label + '</span>';
    btn.addEventListener('click', () => {
      state.toggles[t.key] = !state.toggles[t.key];
      btn.classList.toggle('on', state.toggles[t.key]);
      updateStatusBar();
    });
    wrap.appendChild(btn);
  }
}

function updateStatusBar() {
  const t = state.toggles;
  $('carrier').textContent = t.airplane ? 'No service' : 'MISTRAL';
  document.querySelector('.sb-signal').style.visibility = t.airplane ? 'hidden' : 'visible';
  let wifi = document.querySelector('.sb-wifi');
  wifi.style.display = t.wifi && !t.airplane ? '' : 'none';
  let bt = document.getElementById('sbBT');
  if (!bt) {
    bt = document.createElement('span');
    bt.id = 'sbBT';
    bt.style.fontSize = '11px';
    document.querySelector('.sb-right').insertBefore(bt, document.querySelector('.sb-batt').parentNode);
  }
  bt.textContent = t.bluetooth ? 'ᛒ' : '';
}

function openActionCenter(open) {
  $('actioncenter').classList.toggle('visible', open);
  if (open) renderNotifications();
}

/* ============================= lock / pin ============================= */

function renderPinDots() {
  const dots = $('pinDots');
  dots.innerHTML = '';
  for (let i = 0; i < 4; i++) {
    dots.appendChild(document.createElement('i')).className = i < state.pin.length ? 'on' : '';
  }
}

function pinKey(k) {
  if (! $('pinscreen').classList.contains('visible')) return;
  if (k === 'back') {
    state.pin = state.pin.slice(0, -1);
  } else if (k === 'enter') {
    if (state.pin === '1234') {
      unlock();
      return;
    }
    $('pinError').textContent = state.pin ? 'Incorrect PIN. Try again.' : '';
    state.pin = '';
  } else if (state.pin.length < 4) {
    state.pin += k;
    $('pinError').textContent = '';
    if (state.pin.length === 4) {
      renderPinDots();
      setTimeout(() => {
        if (state.pin === '1234') { unlock(); return; }
        $('pinError').textContent = 'Incorrect PIN. Try again.';
        state.pin = '';
        renderPinDots();
      }, 220);
    }
  }
  renderPinDots();
}

function unlock() {
  state.pin = '';
  renderPinDots();
  $('pinError').textContent = '';
  $('pinscreen').classList.remove('visible');
  const lock = $('lockscreen');
  lock.style.transform = 'translateY(-110%)';
  setTimeout(() => {
    state.locked = false;
    lock.classList.remove('releasing');
    lock.style.transition = 'none';
    lock.style.transform = '';
  }, 380);
}

function showLockScreen() {
  state.locked = true;
  closeApp(true);
  openActionCenter(false);
  hideKeyboard();
  $('searchscreen').classList.remove('visible');
  $('applist').classList.remove('visible');
  const lock = $('lockscreen');
  lock.style.transition = '';
  lock.style.transform = '';
}

function buildPinpad() {
  const pad = $('pinpad');
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'wide', '0', 'back'];
  for (const k of keys) {
    const b = document.createElement('button');
    if (k === 'wide') { b.className = 'wide'; b.textContent = 'enter'; b.dataset.k = 'enter'; }
    else if (k === 'back') { b.textContent = '⌫'; b.dataset.k = 'back'; }
    else { b.textContent = k; b.dataset.k = k; }
    b.addEventListener('click', () => pinKey(b.dataset.k));
    pad.appendChild(b);
  }
}

/* lock screen swipe-up */
(function initLockDrag() {
  const lock = $('lockscreen');
  let startY = null, dy = 0;
  lock.addEventListener('pointerdown', (e) => {
    if (!state.locked) return;
    startY = e.clientY; dy = 0;
    lock.classList.add('dragging');
    lock.classList.remove('releasing');
  });
  window.addEventListener('pointermove', (e) => {
    if (startY === null) return;
    dy = Math.max(0, startY - e.clientY);
    const h = lock.clientHeight;
    lock.style.transform = 'translateY(' + (-Math.min(dy / h, 1) * 110) + '%)';
    if (dy > h * 0.22) {
      startY = null;
      lock.classList.remove('dragging');
      lock.style.transform = '';
      $('pinscreen').classList.add('visible');
    }
  });
  window.addEventListener('pointerup', () => {
    if (startY === null) return;
    startY = null;
    lock.classList.remove('dragging');
    lock.classList.add('releasing');
    lock.style.transform = '';
    if (dy > 40) $('pinscreen').classList.add('visible');
  });
  lock.addEventListener('click', (e) => {
    if (state.locked && dy < 6) $('pinscreen').classList.add('visible');
  });
})();

/* status bar pull-down for action center */
(function initActionDrag() {
  let startY = null;
  const bar = $('statusbar');
  const open = () => { startY = null; openActionCenter(true); };
  bar.addEventListener('pointerdown', (e) => { startY = e.clientY; });
  window.addEventListener('pointermove', (e) => {
    if (startY !== null && e.clientY - startY > 30) open();
  });
  window.addEventListener('pointerup', () => { if (startY !== null) { startY = null; } });
  bar.addEventListener('click', () => openActionCenter(true));
})();

/* ============================= keyboard ============================= */

const KB_LETTERS = [
  ['q','w','e','r','t','y','u','i','o','p'],
  ['a','s','d','f','g','h','j','k','l'],
  ['SHIFT','z','x','c','v','b','n','m','BACK'],
  ['&123',',','SPACE','.','ENTER'],
];
const KB_NUMBERS = [
  ['1','2','3','4','5','6','7','8','9','0'],
  ['@','#','$','_','&','-','+','(',')','/'],
  ['ABC','*','"',"'",':',';','!','?','BACK'],
  ['#+',',','SPACE','.','ENTER'],
];

const kbState = { shift: false, numeric: false, sym2: false, target: null };

function renderKeyboard() {
  const rows = kbState.numeric ? (kbState.sym2 ? KB_NUMBERS : KB_NUMBERS) : KB_LETTERS;
  const rowsEl = $('kbRows');
  rowsEl.innerHTML = '';
  rows.forEach((row, ri) => {
    const rowEl = document.createElement('div');
    rowEl.className = 'kb-row';
    for (const key of row) {
      const b = document.createElement('button');
      b.className = 'kb-key';
      if (key === 'SPACE') { b.classList.add('space'); b.textContent = 'space'; }
      else if (key === 'SHIFT') { b.classList.add('fn'); b.textContent = '⇧'; if (kbState.shift) b.classList.add('active-fn'); }
      else if (key === 'BACK') { b.classList.add('wide'); b.textContent = '⌫'; }
      else if (key === 'ENTER') { b.classList.add('wide'); b.textContent = '↵'; }
      else if (key === '&123') { b.classList.add('fn'); b.textContent = '&123'; if (kbState.numeric) b.classList.add('active-fn'); }
      else if (key === 'ABC') { b.classList.add('fn'); b.textContent = 'abc'; }
      else if (key === '#+') { b.classList.add('fn'); b.textContent = '=\\<'; if (kbState.sym2) b.classList.add('active-fn'); }
      else b.textContent = kbState.shift && !kbState.numeric ? key.toUpperCase() : key;
      b.dataset.key = key;
      b.addEventListener('click', () => kbPress(key));
      rowEl.appendChild(b);
    }
    rowsEl.appendChild(rowEl);
  });
  renderSuggestions();
}

function currentWord() {
  const el = kbState.target;
  if (!el) return '';
  const upto = el.value.slice(0, el.selectionStart || el.value.length);
  const m = upto.match(/[a-zA-Z]+$/);
  return m ? m[0] : '';
}

function renderSuggestions() {
  const bar = $('kbSuggestions');
  bar.innerHTML = '';
  const word = currentWord().toLowerCase();
  let picks = [];
  if (word.length >= 1) {
    picks = SUGGEST_WORDS.filter((w) => w.startsWith(word) && w !== word).slice(0, 3);
    if (picks.length < 3) picks = picks.concat(SUGGEST_WORDS.filter((w) => w.includes(word) && w !== word).slice(0, 3 - picks.length));
  }
  if (!picks.length) picks = [' ', ' ', ' '];
  while (picks.length < 3) picks.push(' ');
  picks.forEach((w, i) => {
    const b = document.createElement('button');
    b.textContent = w.trim();
    if (i === 1) b.className = 'mid';
    b.addEventListener('click', () => {
      if (!w.trim()) return;
      replaceCurrentWord(w);
    });
    bar.appendChild(b);
  });
}

function replaceCurrentWord(word) {
  const el = kbState.target;
  if (!el) return;
  const pos = el.selectionStart || el.value.length;
  const before = el.value.slice(0, pos).replace(/[a-zA-Z]+$/, '');
  el.value = before + word + ' ' + el.value.slice(pos);
  el.selectionStart = el.selectionEnd = (before + word + ' ').length;
  el.dispatchEvent(new Event('input', { bubbles: true }));
}

function kbPress(key) {
  const el = kbState.target;
  if (key === 'SHIFT') { kbState.shift = !kbState.shift; renderKeyboard(); return; }
  if (key === '&123') { kbState.numeric = !kbState.numeric; renderKeyboard(); return; }
  if (key === 'ABC') { kbState.numeric = false; kbState.sym2 = false; renderKeyboard(); return; }
  if (key === '#+') { kbState.sym2 = !kbState.sym2; renderKeyboard(); return; }
  if (!el) return;
  const pos = el.selectionStart ?? el.value.length;
  const end = el.selectionEnd ?? pos;
  if (key === 'BACK') {
    if (pos === end && pos > 0) el.value = el.value.slice(0, pos - 1) + el.value.slice(end);
    else el.value = el.value.slice(0, pos) + el.value.slice(end);
    el.selectionStart = el.selectionEnd = Math.max(0, key === 'BACK' ? pos - (pos === end ? 1 : 0) : pos);
  } else if (key === 'SPACE') {
    el.value = el.value.slice(0, pos) + ' ' + el.value.slice(end);
    el.selectionStart = el.selectionEnd = pos + 1;
    kbState.shift = false;
  } else if (key === 'ENTER') {
    el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    el.dispatchEvent(new Event('input', { bubbles: true }));
  } else {
    const ch = kbState.shift && !kbState.numeric ? key.toUpperCase() : key;
    el.value = el.value.slice(0, pos) + ch + el.value.slice(end);
    el.selectionStart = el.selectionEnd = pos + 1;
    kbState.shift = false;
  }
  el.dispatchEvent(new Event('input', { bubbles: true }));
  renderKeyboard();
}

function showKeyboard() { $('keyboard').classList.add('visible'); }
function hideKeyboard() { $('keyboard').classList.remove('visible'); }

document.addEventListener('focusin', (e) => {
  if (e.target.matches('input[type="text"], textarea')) {
    kbState.target = e.target;
    renderKeyboard();
    showKeyboard();
  }
});
document.addEventListener('focusout', () => {
  setTimeout(() => {
    if (!document.activeElement || !document.activeElement.matches('input[type="text"], textarea')) {
      if (!kbState.target || document.activeElement !== kbState.target) hideKeyboard();
    }
  }, 180);
});

/* ============================= apps ============================= */

function openApp(id) {
  const app = APPS.find((a) => a.id === id);
  if (!app) return;
  state.currentApp = id;
  openActionCenter(false);
  hideKeyboard();
  $('applist').classList.remove('visible');
  const splash = $('appSplash');
  const content = $('appContent');
  content.classList.remove('ready');
  content.innerHTML = '';
  splash.style.background = app.color === 'accent' ? 'var(--accent)' : app.color;
  $('appSplashGlyph').textContent = app.glyph;
  $('appscreen').classList.add('visible');
  setTimeout(() => {
    if (state.currentApp !== id) return;
    buildAppContent(app, content);
    content.classList.add('ready');
    splash.style.opacity = '0';
    setTimeout(() => { splash.style.opacity = ''; }, 250);
  }, 450);
}

function closeApp(instant) {
  state.currentApp = null;
  hideKeyboard();
  const scr = $('appscreen');
  if (instant) { scr.classList.remove('visible'); return; }
  scr.classList.remove('visible');
}

function buildAppContent(app, root) {
  const title = document.createElement('div');
  title.className = 'app-titlebar';
  title.textContent = app.name;
  root.appendChild(title);
  const body = document.createElement('div');
  body.className = 'app-body';
  root.appendChild(body);
  if (app.type === 'calculator') buildCalculator(body);
  else if (app.type === 'notes') buildNotes(root, body);
  else if (app.type === 'settings') buildSettings(body);
  else if (app.type === 'weather') buildWeather(body);
  else buildGeneric(body, app);
}

function buildCalculator(body) {
  body.innerHTML =
    '<div class="calc-display"><div class="calc-expr" id="calcExpr"></div><div class="calc-main" id="calcMain">0</div></div>' +
    '<div class="calc-grid" id="calcGrid"></div>';
  const keys = ['C','⌫','%','÷','7','8','9','×','4','5','6','−','1','2','3','+','±','0','.','='];
  const grid = $('calcGrid');
  for (const k of keys) {
    const b = document.createElement('button');
    b.textContent = k;
    if ('÷×−+'.includes(k)) b.className = 'op';
    if (k === '=') b.className = 'eq';
    b.addEventListener('click', () => calcPress(k));
    grid.appendChild(b);
  }
}

function calcPress(k) {
  const c = state.calc;
  const show = () => {
    $('calcMain').textContent = c.cur;
    $('calcExpr').textContent = c.prev !== null ? c.prev + ' ' + c.op : '';
  };
  const apply = () => {
    const a = parseFloat(c.prev), b = parseFloat(c.cur);
    if (c.op === '+') return String(+(a + b).toPrecision(12));
    if (c.op === '−') return String(+(a - b).toPrecision(12));
    if (c.op === '×') return String(+(a * b).toPrecision(12));
    if (c.op === '÷') return b === 0 ? 'Cannot divide by zero' : String(+(a / b).toPrecision(12));
    return c.cur;
  };
  if ('0123456789'.includes(k)) {
    c.cur = c.fresh || c.cur === '0' ? k : c.cur + k;
    c.fresh = false;
  } else if (k === '.') {
    if (c.fresh) { c.cur = '0.'; c.fresh = false; }
    else if (!c.cur.includes('.')) c.cur += '.';
  } else if (k === 'C') {
    c.cur = '0'; c.prev = null; c.op = null; c.fresh = true;
  } else if (k === '⌫') {
    c.cur = c.cur.length > 1 ? c.cur.slice(0, -1) : '0';
  } else if (k === '±') {
    c.cur = c.cur.startsWith('-') ? c.cur.slice(1) : (c.cur !== '0' ? '-' + c.cur : c.cur);
  } else if (k === '%') {
    c.cur = String(parseFloat(c.cur) / 100);
  } else if ('÷×−+'.includes(k)) {
    if (c.prev !== null && !c.fresh) c.cur = apply();
    c.prev = c.cur; c.op = k; c.fresh = true;
  } else if (k === '=') {
    if (c.prev !== null) { c.cur = apply(); c.prev = null; c.op = null; c.fresh = true; }
  }
  show();
}

function buildNotes(root, body) {
  root.removeChild(root.lastChild);
  const area = document.createElement('textarea');
  area.className = 'notes-area';
  area.placeholder = 'Type a note…';
  area.value = 'Shopping list\n- coffee\n- tiles\n';
  root.appendChild(area);
  setTimeout(() => {}, 0);
}

function buildSettings(body) {
  const sw = ACCENTS.map((a, i) =>
    '<div class="swatch' + (a === state.accent ? ' sel' : '') + '" data-i="' + i + '" style="background:' + a.main + '"></div>'
  ).join('');
  body.innerHTML =
    '<div class="set-section"><div class="set-label">accent color</div><div class="swatches" id="swatches">' + sw + '</div></div>' +
    '<div class="set-section"><div class="set-label">system</div>' +
    '<div class="set-row"><span>Device</span><span>Lumia 950 XL</span></div>' +
    '<div class="set-row"><span>OS build</span><span>10.0.15254.603</span></div>' +
    '<div class="set-row"><span>Wi-Fi</span><span>' + (state.toggles.wifi ? 'Connected · MISTRAL-5G' : 'Off') + '</span></div>' +
    '<div class="set-row"><span>Battery</span><span id="setBatt">87%</span></div>' +
    '</div>' +
    '<div class="set-section"><div class="set-label">power</div>' +
    '<div class="set-row" id="setLock" style="cursor:pointer"><span>Lock now</span><span>→</span></div>' +
    '<div class="set-row" id="setRestart" style="cursor:pointer"><span>Restart</span><span>→</span></div>' +
    '<div class="set-row" id="setShutdown" style="cursor:pointer"><span>Shut down</span><span>→</span></div>' +
    '</div>';
  body.querySelectorAll('.swatch').forEach((el) => {
    el.addEventListener('click', () => {
      state.accent = ACCENTS[+el.dataset.i];
      document.documentElement.style.setProperty('--accent', state.accent.main);
      document.documentElement.style.setProperty('--accent-dark', state.accent.dark);
      body.querySelectorAll('.swatch').forEach((s) => s.classList.remove('sel'));
      el.classList.add('sel');
    });
  });
  body.querySelector('#setLock').addEventListener('click', showLockScreen);
  body.querySelector('#setRestart').addEventListener('click', () => { showLockScreen(); });
  body.querySelector('#setShutdown').addEventListener('click', () => {
    closeApp(true);
    $('shutdown').classList.add('visible');
  });
}

function buildWeather(body) {
  const rows = WEATHER_DAYS.map(([d, i, hi, lo]) =>
    '<div class="wx-day"><span class="dname">' + d + '</span><span class="dico">' + i + '</span>' +
    '<span class="dhi">' + hi + '°</span><span class="dlo">' + lo + '°</span></div>'
  ).join('');
  body.innerHTML =
    '<div class="wx-now"><span class="wxi">☀</span><div><div class="wxt">72°</div>' +
    '<div style="font-weight:300;opacity:.8">Seattle · Sunny</div></div></div>' +
    '<div class="wx-days">' + rows + '</div>';
}

function buildGeneric(body, app) {
  body.innerHTML =
    '<div class="gen-app"><div class="gg">' + app.glyph + '</div><div class="gn">' + app.name + '</div>' +
    '<div class="gs">This app is part of the launcher demo</div></div>';
}

/* ============================= app list / search ============================= */

function renderAppList(filter) {
  const wrap = $('alScroll');
  const list = APPS.filter((a) => !filter || a.name.toLowerCase().includes(filter.toLowerCase()))
    .slice().sort((a, b) => a.name.localeCompare(b.name));
  let html = '', letter = '';
  for (const app of list) {
    const l = app.name[0].toUpperCase();
    if (l !== letter) { letter = l; html += '<div class="al-letter">' + l + '</div>'; }
    html += '<div class="al-app" data-app="' + app.id + '"><span class="al-glyph" style="background:' +
      (app.color === 'accent' ? 'var(--accent)' : app.color) + '">' + app.glyph + '</span>' + app.name + '</div>';
  }
  wrap.innerHTML = html || '<div class="ss-empty">No apps found</div>';
  wrap.querySelectorAll('.al-app').forEach((el) => el.addEventListener('click', () => openApp(el.dataset.app)));
}

function renderSearchResults(q) {
  const wrap = $('ssResults');
  const list = APPS.filter((a) => q && a.name.toLowerCase().includes(q.toLowerCase()));
  wrap.innerHTML = list.map((app) =>
    '<div class="ss-item" data-app="' + app.id + '"><span class="al-glyph" style="background:' +
    (app.color === 'accent' ? 'var(--accent)' : app.color) + '">' + app.glyph + '</span>' + app.name + '</div>'
  ).join('') + (q && !list.length ? '<div class="ss-empty">Press ↵ to search the web for "' + q + '"</div>' : '');
  wrap.querySelectorAll('.ss-item').forEach((el) => el.addEventListener('click', () => openApp(el.dataset.app)));
}

/* ============================= navigation ============================= */

function goHome() {
  openActionCenter(false);
  hideKeyboard();
  $('searchscreen').classList.remove('visible');
  $('applist').classList.remove('visible');
  closeApp(true);
  state.currentApp = null;
}

function goBack() {
  if ($('actioncenter').classList.contains('visible')) { openActionCenter(false); return; }
  if ($('keyboard').classList.contains('visible')) { hideKeyboard(); document.activeElement && document.activeElement.blur(); return; }
  if ($('searchscreen').classList.contains('visible')) { $('searchscreen').classList.remove('visible'); return; }
  if (state.currentApp) { closeApp(); return; }
  if ($('applist').classList.contains('visible')) { $('applist').classList.remove('visible'); return; }
}

/* ============================= boot ============================= */

function init() {
  buildTiles();
  buildPinpad();
  buildQuickActions();
  renderAppList();
  renderNotifications();
  renderKeyboard();
  updateStatusBar();
  tickClock();
  setInterval(tickClock, 1000);
  setInterval(liveTick, 3500);
  setTimeout(() => liveTick(), 1200);

  $('navBack').addEventListener('click', goBack);
  $('navHome').addEventListener('click', goHome);
  $('navSearch').addEventListener('click', () => {
    openActionCenter(false);
    $('applist').classList.remove('visible');
    closeApp(true);
    $('ssInput').value = '';
    renderSearchResults('');
    $('searchscreen').classList.add('visible');
    setTimeout(() => $('ssInput').focus(), 300);
  });

  $('acClear').addEventListener('click', () => { state.notifications = []; renderNotifications(); });

  $('alSearch').addEventListener('input', (e) => renderAppList(e.target.value));
  $('ssInput').addEventListener('input', (e) => renderSearchResults(e.target.value));
  $('ssInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.value.trim()) {
      pushNotification('edge', 'Web results for "' + e.target.value.trim() + '"');
      goHome();
    }
  });

  if (navigator.getBattery) {
    navigator.getBattery().then((b) => {
      const pct = Math.round(b.level * 100);
      $('acBatt').textContent = pct + '%';
      $('setBatt').textContent = pct + '%';
      document.querySelector('.sb-batt i').style.width = Math.max(pct, 8) + '%';
    }).catch(() => {});
  }

  seedNotifications();
}

function seedNotifications() {
  const now = new Date();
  const t = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  state.notifications = [
    { name: 'Outlook Mail', color: '#0072C6', glyph: '✉', text: '3 new messages', time: t },
    { name: 'Messaging', color: '#0078D3', glyph: '💬', text: 'Jordan: "did you try the launcher?"', time: t },
    { name: 'Calendar', color: state.accent.main, glyph: '🗓', text: 'Design sync at 3:00 PM', time: t },
  ];
  renderNotifications();
}

/* simulated incoming mail */
setInterval(() => {
  if (state.locked) return;
  state.mailCount++;
  const badge = document.querySelector('.tile[data-app="mail"] .t-badge');
  if (badge) badge.textContent = state.mailCount;
  const [who, what] = MAIL_SENDERS[state.mailCount % MAIL_SENDERS.length];
  pushNotification('mail', who + ': ' + what);
}, 45000);

/* hardware keyboard */
document.addEventListener('keydown', (e) => {
  if (state.locked) {
    if ($('pinscreen').classList.contains('visible')) {
      if (/^[0-9]$/.test(e.key)) pinKey(e.key);
      else if (e.key === 'Backspace') pinKey('back');
      else if (e.key === 'Enter') pinKey('enter');
    } else if (e.key !== 'F5' && e.key !== 'F12') {
      $('pinscreen').classList.add('visible');
    }
    return;
  }
  if (e.key === 'Escape') { goBack(); return; }
  if (e.key === 'Meta' || e.key === 'Home') { e.preventDefault(); goHome(); }
});

document.addEventListener('click', (e) => {
  const b = $('banner');
  if (b.classList.contains('visible') && !b.contains(e.target)) b.classList.remove('visible');
});

if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

init();
