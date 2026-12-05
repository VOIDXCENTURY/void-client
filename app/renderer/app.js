/* VOID Client renderer. Vanilla JS, no framework: small, fast to start, nothing to compile. */
(() => {
  const R = window.VOID_REGISTRY;
  const C = window.VoidCore;
  const ICONS = window.VOID_ICONS;
  const MODS = R.modules;
  const BY_ID = Object.fromEntries(MODS.map((m) => [m.id, m]));
  const CAT_NAME = Object.fromEntries(R.categories.map((c) => [c.id, c.name]));
  const api = window.voidApi || mockApi();

  let cfg = null;
  let route = { page: 'cat', cat: 'combat' };
  const selected = {};            // category -> selected module id
  let filter = 'all';
  let connected = false;
  let game = null;                // { player, mc, server, singleplayer } from the mod
  let listening = null;           // active keybind capture

  // ---------------------------------------------------------------- helpers
  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k === 'style') el.style.cssText = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    return el;
  }
  const icon = (name) => h('span', { class: 'i', html: ICONS[name] || '' });
  const $ = (s) => document.querySelector(s);
  const hexToRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ');
  const animMs = (ms) => ms * C.ANIMATIONS[cfg.ui.animations];

  let saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      api.saveConfig(cfg);
      api.sendState(C.bridgeState(cfg, R));
    }, 200);
  }

  function toast(text, ic = 'check') {
    const t = h('div', { class: 'toast' }, icon(ic), h('span', {}, text));
    $('#toasts').append(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), animMs(260) + 20); }, 2600);
  }

  // ---------------------------------------------------------------- appearance
  function applyUi() {
    const ui = cfg.ui;
    const th = C.THEMES[ui.theme];
    const s = document.documentElement.style;
    s.setProperty('--accent', ui.accent);
    s.setProperty('--accent-rgb', hexToRgb(ui.accent));
    s.setProperty('--bg', th.bg); s.setProperty('--bg-rgb', hexToRgb(th.bg));
    s.setProperty('--panel', th.panel); s.setProperty('--panel2', th.panel2); s.setProperty('--line', th.line);
    s.setProperty('--font', `'${ui.font}', system-ui, sans-serif`);
    s.setProperty('--anim', C.ANIMATIONS[ui.animations]);
    s.setProperty('--opacity', ui.opacity);
    document.body.style.zoom = ui.scale;
    const shell = $('#shell');
    shell.classList.remove('layout-classic', 'layout-compact', 'layout-grid');
    shell.classList.add('layout-' + ui.layout);
    applyIdentity();
  }

  function applyIdentity() {
    const st = cfg.streamer;
    const hideName = st.enabled && st.hideName;
    const name = game?.player || cfg.ui.username || 'Player';
    $('#user-name').textContent = name;
    $('#greet-name').textContent = name;
    $('#avatar').textContent = name[0].toUpperCase();
    $('#user-name').classList.toggle('redacted', hideName);
    $('#greet-name').classList.toggle('redacted', hideName);
    let sub = 'Game offline';
    if (connected) {
      const where = game?.singleplayer ? 'Singleplayer' : (st.enabled && st.hideServer ? 'Multiplayer' : (game?.server || 'Multiplayer'));
      sub = `${game?.mc || 'Minecraft'} · ${where}`;
    }
    $('#user-sub').textContent = sub;
    $('#conn-pill').classList.toggle('connected', connected);
    $('#conn-text').textContent = connected ? (st.enabled ? 'LIVE · STREAMER' : 'IN GAME') : 'OFFLINE';
    $('#conn-dot').classList.toggle('on', connected);
  }

  // ---------------------------------------------------------------- navigation
  const GENERAL = [
    { page: 'hud', label: 'HUD Layout', icon: 'layout' },
    { page: 'keybinds', label: 'Keybinds', icon: 'keybinds' },
    { page: 'configs', label: 'Configs', icon: 'configs' },
    { page: 'streamer', label: 'Streamer Mode', icon: 'streamer' },
  ];

  function renderNav() {
    const cats = $('#nav-cats');
    cats.replaceChildren(...R.categories.map((c) => {
      const on = MODS.filter((m) => m.category === c.id && cfg.modules[m.id].enabled).length;
      const active = route.page === 'cat' && route.cat === c.id;
      return h('button', { class: 'nav-item' + (active ? ' active' : ''), title: c.name, onclick: () => go({ page: 'cat', cat: c.id }) },
        icon(c.id), h('span', {}, c.name), on ? h('span', { class: 'nav-count' }, on) : null);
    }));
    const gen = [...GENERAL, { page: 'customize', label: 'Settings', icon: 'settings' }];
    $('#nav-general').replaceChildren(...gen.map((g) => h('button', {
      class: 'nav-item' + (route.page === g.page ? ' active' : ''), title: g.label, onclick: () => go({ page: g.page }) },
      icon(g.icon), h('span', {}, g.label),
      g.page === 'streamer' && cfg.streamer.enabled ? h('span', { class: 'nav-count', style: 'background:var(--bad);color:#fff' }, 'ON') : null)));
  }

  function go(r) {
    if (r.cat === 'settings') r = { page: 'customize' };
    route = r;
    renderNav();
    const view = $('#view');
    for (const old of view.querySelectorAll('.page:not(.leaving)')) {
      old.classList.add('leaving');
      setTimeout(() => old.remove(), animMs(240) + 30);
    }
    const page = ({ cat: viewCategory, hud: viewHud, keybinds: viewKeybinds, configs: viewConfigs, streamer: viewStreamer, customize: viewCustomize })[r.page]();
    view.append(page);
  }

  // ---------------------------------------------------------------- controls
  function switchEl(on, onChange, disabled) {
    const el = h('button', { class: 'switch' + (on ? ' on' : '') + (disabled ? ' disabled' : ''), role: 'switch' });
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      if (disabled) return onChange(null);
      const next = !el.classList.contains('on');
      el.classList.toggle('on', next);
      onChange(next);
    });
    return el;
  }

  function sliderEl(st, value, onChange) {
    const decimals = String(st.step).includes('.') ? String(st.step).split('.')[1].length : 0;
    const fmt = (v) => Number(v).toFixed(decimals);
    const input = h('input', { type: 'range', min: st.min, max: st.max, step: st.step, value });
    const out = h('span', { class: 'val' }, fmt(value));
    const paint = () => input.style.setProperty('--p', ((input.value - st.min) / (st.max - st.min)) * 100 + '%');
    paint();
    input.addEventListener('input', () => { paint(); out.textContent = fmt(input.value); onChange(Number(input.value)); });
    return h('div', { class: 'slider' }, input, out);
  }

  function modeEl(options, value, onChange) {
    let i = Math.max(0, options.indexOf(value));
    const label = h('span', {}, options[i]);
    const step = (d) => { i = (i + d + options.length) % options.length; label.textContent = options[i]; onChange(options[i]); };
    return h('div', { class: 'mode' },
      h('button', { onclick: () => step(-1), html: '&#8249;' }), label, h('button', { onclick: () => step(1), html: '&#8250;' }));
  }

  function segEl(options, value, onChange) {
    const wrap = h('div', { class: 'seg' });
    for (const [val, label] of options) {
      wrap.append(h('button', { class: val === value ? 'on' : '', onclick: (e) => {
        wrap.querySelectorAll('button').forEach((b) => b.classList.remove('on'));
        e.currentTarget.classList.add('on');
        onChange(val);
      } }, label));
    }
    return wrap;
  }

  function colorEl(value, onChange) {
    const input = h('input', { type: 'color', value });
    const code = h('span', { class: 'val' }, value.toUpperCase());
    input.addEventListener('input', () => { code.textContent = input.value.toUpperCase(); onChange(input.value.toUpperCase()); });
    return h('div', { class: 'color-pick' }, input, code);
  }

  function keyBtn(id) {
    const conflicts = C.keybindConflicts(cfg);
    const key = cfg.modules[id].key;
    const btn = h('button', { class: 'keybtn' + (key && conflicts[key] ? ' conflict' : '') }, C.keyLabel(key));
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (listening) listening.btn.classList.remove('listening');
      listening = { id, btn };
      btn.classList.add('listening');
      btn.textContent = 'Press a key...';
    });
    return btn;
  }

  function onKeyCapture(e) {
    if (!listening) return false;
    e.preventDefault();
    const { id, btn, onAccel } = listening;
    btn.classList.remove('listening');
    listening = null;
    if (onAccel) { // app show/hide shortcut
      const acc = e.key === 'Escape' ? cfg.ui.toggleShortcut : C.acceleratorFrom(e);
      if (acc) { cfg.ui.toggleShortcut = acc; api.setShortcut(acc); save(); } else if (e.key !== 'Escape') toast('Use a modifier, e.g. Ctrl+Shift+V', 'warn');
      btn.textContent = prettyAccel(cfg.ui.toggleShortcut);
      return true;
    }
    if (e.key === 'Escape') { btn.textContent = C.keyLabel(cfg.modules[id].key); return true; }
    if (e.code === 'Backspace' || e.code === 'Delete') cfg.modules[id].key = null;
    else if (C.RESERVED.has(e.code)) { toast(`${C.keyLabel(e.code)} is a core game key`, 'warn'); }
    else if (C.GLFW[e.code]) cfg.modules[id].key = e.code;
    else toast('That key is not supported', 'warn');
    save();
    if (route.page === 'keybinds') go(route); else btn.textContent = C.keyLabel(cfg.modules[id].key);
    return true;
  }
  const prettyAccel = (a) => (a || 'None').replace('CommandOrControl', 'Ctrl');

  function settingControl(m, st) {
    const c = cfg.modules[m.id];
    const set = (v) => { c.settings[st.key] = v; save(); };
    if (st.type === 'toggle') return h('div', { class: 'set-row' }, h('label', {}, st.label), switchEl(c.settings[st.key], set));
    if (st.type === 'slider') return h('div', { class: 'set-row col' }, h('div', { class: 'row-top' }, h('label', {}, st.label)), sliderEl(st, c.settings[st.key], set));
    if (st.type === 'mode') return h('div', { class: 'set-row' }, h('label', {}, st.label), modeEl(st.options, c.settings[st.key], set));
    if (st.type === 'color') return h('div', { class: 'set-row' }, h('label', {}, st.label), colorEl(c.settings[st.key], set));
    return null;
  }

  function tagsFor(m) {
    const t = [];
    if (m.status === 'planned') t.push(h('span', { class: 'tag planned' }, 'Planned'));
    if (m.safety === 'singleplayer') t.push(h('span', { class: 'tag sp' }, 'SP only'));
    if (m.safety === 'check-server') t.push(h('span', { class: 'tag check' }, 'Server rules'));
    if (m.hud) t.push(h('span', { class: 'tag hud' }, 'HUD'));
    return t;
  }

  function setEnabled(m, on) {
    if (m.status !== 'implemented') { toast(`${m.name} isn't built yet`, 'flask'); return false; }
    cfg.modules[m.id].enabled = on;
    if (on && m.safety === 'check-server') toast(`Check the server's rules before using ${m.name}`, 'warn');
    save();
    renderNav();
    return true;
  }

  // ---------------------------------------------------------------- category view
  function viewCategory() {
    const cat = route.cat;
    let mods = MODS.filter((m) => m.category === cat);
    if (!cfg.ui.showPlanned) mods = mods.filter((m) => m.status === 'implemented');
    mods.sort((a, b) => (a.status === b.status ? a.name.localeCompare(b.name) : a.status === 'implemented' ? -1 : 1));
    const ready = mods.filter((m) => m.status === 'implemented').length;
    const shown = mods.filter((m) => filter === 'all' || (filter === 'on' ? cfg.modules[m.id].enabled : m.status === 'implemented'));
    if (!selected[cat] || !BY_ID[selected[cat]] || BY_ID[selected[cat]].category !== cat) selected[cat] = (mods[0] || {}).id;

    const detailCol = h('div', { class: 'detail-col' });
    const list = h('div', { class: 'mod-list stagger' });
    const renderDetail = () => {
      const m = BY_ID[selected[cat]];
      detailCol.replaceChildren(m ? detailPanel(m, () => { detailCol.classList.remove('open'); }) : h('div', { class: 'empty' }, 'No modules here yet.'));
    };
    shown.forEach((m, i) => {
      const c = cfg.modules[m.id];
      const row = h('div', { class: 'mod-row' + (m.status === 'planned' ? ' planned' : '') + (c.enabled ? ' on' : '') + (selected[cat] === m.id ? ' sel' : ''),
        style: `animation-delay:${Math.min(i, 14) * 22 * C.ANIMATIONS[cfg.ui.animations]}ms` },
      h('div', { class: 'm-main' }, h('div', { class: 'm-name' }, m.name, ...tagsFor(m).slice(0, 2)), h('div', { class: 'm-desc' }, m.description || 'Planned module')),
      h('div', { class: 'row-foot' }, c.key ? h('span', { class: 'm-key' }, C.keyLabel(c.key)) : null,
        switchEl(c.enabled, (v) => { if (v === null || !setEnabled(m, v)) return; row.classList.toggle('on', v); if (selected[cat] === m.id) renderDetail(); }, m.status !== 'implemented')));
      row.addEventListener('click', () => {
        selected[cat] = m.id;
        list.querySelectorAll('.mod-row').forEach((r) => r.classList.remove('sel'));
        row.classList.add('sel');
        renderDetail();
        detailCol.classList.add('open');
      });
      list.append(row);
    });
    if (!shown.length) list.append(h('div', { class: 'empty' }, filter === 'on' ? 'Nothing enabled in this category.' : 'No modules match.'));

    const chip = (id, label) => h('button', { class: 'chip' + (filter === id ? ' on' : ''), onclick: () => { filter = id; go(route); } }, label);
    renderDetail();
    return h('div', { class: 'page' },
      h('div', { class: 'list-col' },
        h('div', { class: 'list-head' },
          h('div', { class: 'list-title' }, h('h2', {}, CAT_NAME[cat]), h('span', { class: 'sub' }, `${ready} ready · ${mods.length} total`)),
          h('div', { class: 'chips' }, chip('all', 'All'), chip('ready', 'Ready'), chip('on', 'Enabled'))),
        list),
      detailCol);
  }

  function detailPanel(m, onClose) {
    const c = cfg.modules[m.id];
    const planned = m.status !== 'implemented';
    const notices = [];
    if (planned) notices.push(h('div', { class: 'notice plan' }, icon('flask'), h('div', {}, 'Planned module. It is registered in the client and will be enabled in a later build.')));
    if (m.safety === 'singleplayer') notices.push(h('div', { class: 'notice sp' }, icon('info'), h('div', {}, 'Practice tool. VOID only runs it in singleplayer worlds and switches it off automatically on servers.')));
    if (m.safety === 'check-server') notices.push(h('div', { class: 'notice check' }, icon('warn'), h('div', {}, 'Some servers do not allow this. Check the server rules before enabling it there.')));

    const body = h('div', { class: 'detail' },
      h('div', { class: 'd-head', style: 'margin-top:0' }, h('div', { class: 'd-kicker' }, CAT_NAME[m.category]),
        h('button', { class: 'd-close', style: 'margin-left:auto', onclick: onClose }, icon('close'))),
      h('div', { class: 'd-head' }, h('h1', {}, m.name), ...tagsFor(m),
        switchEl(c.enabled, (v) => { if (v !== null) setEnabled(m, v); go(route); }, planned)),
      h('div', { class: 'd-desc' }, m.description || 'A planned addition to the VOID module set.'),
      ...notices);
    if (!planned) {
      const settings = h('div', { class: 'settings' }, h('div', { class: 'set-row' }, h('label', {}, 'Keybind'), keyBtn(m.id)));
      for (const st of m.settings) settings.append(settingControl(m, st));
      body.append(settings);
      const actions = h('div', { class: 'd-actions' },
        h('button', { class: 'btn', onclick: () => {
          for (const st of m.settings) c.settings[st.key] = st.default;
          if (m.defaultPos) c.pos = { ...m.defaultPos };
          save(); go(route); toast(`${m.name} reset`, 'reset');
        } }, icon('reset'), 'Reset to defaults'));
      if (m.hud) actions.append(h('button', { class: 'btn', onclick: () => go({ page: 'hud' }) }, icon('layout'), 'Position on screen'));
      body.append(actions);
    }
    return body;
  }

  // ---------------------------------------------------------------- HUD layout
  const PREVIEW = {
    wtap_trainer: 'W-TAP ✓  82%', stap_trainer: 'S-TAP ✓  61%', sprint_reset: '▲ SPRINT', jump_reset: 'JUMP RESET · PERFECT',
    hit_timing: 'HIT 100% · PERFECT', combo_counter: '7 COMBO', cps_counter: '12 | 4 CPS', reach_display: '2.94 blocks',
    keystrokes: '   [W]\n[A][S][D]\n[LMB][RMB]', combat_stats: 'Hits 148/201\nAcc 73%  Best 9', totem_counter: '⊕ 4', crystal_counter: '◆ 64  ■ 128',
    mace_fall: 'Fall 11.2m  +25.2', coordinates: 'XYZ 128 / 64 / -302\nNether 16 / -37', direction: 'N  (-178.4°)', armor_hud: '▣ 92%\n▣ 88%\n▣ 95%\n▣ 71%',
    potion_hud: 'Speed II  1:42\nStrength II  0:28', fps_display: '240 FPS', ping_display: '38 ms', clock: '21:53', durability_warn: '⚠ HELMET 6%',
  };

  function viewHud() {
    const huds = MODS.filter((m) => m.hud);
    const canvas = h('div', { class: 'hud-canvas' }, h('div', { class: 'xhair' }), h('div', { class: 'hotbar' }), h('div', { class: 'guide v' }), h('div', { class: 'guide h' }));
    const hidden = new Set(cfg.streamer.enabled ? cfg.streamer.hiddenHud : []);
    const place = () => {
      canvas.querySelectorAll('.hud-el').forEach((e) => e.remove());
      for (const m of huds) {
        const c = cfg.modules[m.id];
        if (!c.enabled) continue;
        const el = h('div', { class: 'hud-el' + (hidden.has(m.id) ? ' hidden-stream' : ''), style: `left:${c.pos.x * 100}%;top:${c.pos.y * 100}%;transform:scale(${c.settings.scale});${c.settings.background ? '' : 'background:transparent'};color:${c.settings.textColor}` },
          h('span', { class: 'hud-label' }, m.name), PREVIEW[m.id] || m.name);
        el.addEventListener('pointerdown', (e) => startDrag(e, el, m));
        canvas.append(el);
      }
      // keep every element fully on screen (the game clamps the same way)
      requestAnimationFrame(() => {
        const rect = canvas.getBoundingClientRect();
        canvas.querySelectorAll('.hud-el').forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.right > rect.right) el.style.left = Math.max(0, (rect.width - r.width) / rect.width * 100) + '%';
          if (r.bottom > rect.bottom) el.style.top = Math.max(0, (rect.height - r.height) / rect.height * 100) + '%';
        });
      });
    };
    const startDrag = (e, el, m) => {
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      el.classList.add('drag');
      const rect = canvas.getBoundingClientRect();
      const er = el.getBoundingClientRect();
      const ox = e.clientX - er.left, oy = e.clientY - er.top;
      const [gv, gh] = [canvas.querySelector('.guide.v'), canvas.querySelector('.guide.h')];
      const move = (ev) => {
        let x = (ev.clientX - rect.left - ox) / rect.width;
        let y = (ev.clientY - rect.top - oy) / rect.height;
        const cx = x + er.width / rect.width / 2, cy = y + er.height / rect.height / 2;
        const snapX = Math.abs(cx - 0.5) < 0.012, snapY = Math.abs(cy - 0.5) < 0.012;
        if (snapX) x = 0.5 - er.width / rect.width / 2;
        if (snapY) y = 0.5 - er.height / rect.height / 2;
        gv.style.display = snapX ? 'block' : 'none'; gh.style.display = snapY ? 'block' : 'none';
        x = C.clamp(x, 0, 1 - er.width / rect.width); y = C.clamp(y, 0, 1 - er.height / rect.height);
        cfg.modules[m.id].pos = { x: +x.toFixed(4), y: +y.toFixed(4) };
        el.style.left = x * 100 + '%'; el.style.top = y * 100 + '%';
      };
      const up = () => { el.classList.remove('drag'); gv.style.display = gh.style.display = 'none'; el.removeEventListener('pointermove', move); save(); };
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerup', up, { once: true });
    };
    place();

    const side = h('div', { class: 'list-col', style: 'width:290px;border-right:0;border-left:1px solid var(--line)' },
      h('div', { class: 'list-head' }, h('div', { class: 'list-title' }, h('h2', { style: 'font-size:16px' }, 'HUD Elements'))),
      h('div', { class: 'mod-list' }, ...huds.map((m) => h('div', { class: 'mod-row' + (cfg.modules[m.id].enabled ? ' on' : '') },
        h('div', { class: 'm-main' }, h('div', { class: 'm-name' }, m.name), h('div', { class: 'm-desc' }, CAT_NAME[m.category])),
        switchEl(cfg.modules[m.id].enabled, (v) => { setEnabled(m, v); place(); })))));

    return h('div', { class: 'page' },
      h('div', { class: 'hud-wrap' },
        h('div', { class: 'hud-bar' },
          h('div', { style: 'flex:1' }, h('div', { class: 'page-title' }, 'HUD Layout'), h('div', { class: 'page-sub' }, 'Drag elements to position them. Positions are relative, so they hold at any resolution or GUI scale. Elements snap to the centre lines.')),
          h('button', { class: 'btn', onclick: () => { for (const m of huds) cfg.modules[m.id].pos = { ...m.defaultPos }; save(); place(); toast('HUD positions reset', 'reset'); } }, icon('reset'), 'Reset positions')),
        canvas),
      side);
  }

  // ---------------------------------------------------------------- keybinds
  function viewKeybinds() {
    const impl = MODS.filter((m) => m.status === 'implemented');
    const conflicts = C.keybindConflicts(cfg);
    const accelBtn = h('button', { class: 'keybtn', onclick: (e) => {
      if (listening) listening.btn.classList.remove('listening');
      listening = { btn: e.currentTarget, onAccel: true };
      e.currentTarget.classList.add('listening'); e.currentTarget.textContent = 'Press combo...';
    } }, prettyAccel(cfg.ui.toggleShortcut));
    return h('div', { class: 'page' }, h('div', { class: 'scroll-page' },
      h('div', { class: 'page-title' }, 'Keybinds'),
      h('div', { class: 'page-sub' }, 'Click a key, then press the key you want. Backspace clears it, Esc cancels. Module keys toggle the module in game and are ignored while chat or a menu is open.'),
      Object.keys(conflicts).length ? h('div', { class: 'notice check' }, icon('warn'), h('div', {}, `${Object.keys(conflicts).length} key${Object.keys(conflicts).length > 1 ? 's are' : ' is'} bound to more than one module (shown in red).`)) : null,
      h('div', { class: 'card', style: 'margin-top:18px;display:flex;align-items:center;gap:16px' },
        h('div', { style: 'flex:1' }, h('b', {}, 'Show / hide VOID'), h('div', { class: 'page-sub', style: 'margin-top:3px' }, 'Global shortcut for this window. Needs a modifier key.')), accelBtn),
      h('table', { class: 'tbl' },
        h('thead', {}, h('tr', {}, h('th', {}, 'Module'), h('th', {}, 'Category'), h('th', {}, 'Enabled'), h('th', {}, 'Key'))),
        h('tbody', {}, ...impl.map((m) => h('tr', {},
          h('td', {}, m.name), h('td', { class: 'catname' }, CAT_NAME[m.category]),
          h('td', {}, switchEl(cfg.modules[m.id].enabled, (v) => setEnabled(m, v))),
          h('td', {}, keyBtn(m.id))))))));
  }

  // ---------------------------------------------------------------- configs
  function viewConfigs() {
    const names = Object.keys(cfg.profiles);
    const hideNames = cfg.streamer.enabled && cfg.streamer.hideConfigNames;
    const nameIn = h('input', { class: 'text-in', placeholder: 'Profile name, e.g. Crystal 1v1', maxlength: 32, style: 'flex:1' });
    const saveProfile = () => {
      const n = nameIn.value.trim();
      if (!n) return toast('Give the profile a name', 'warn');
      cfg.profiles[n] = { savedAt: Date.now(), modules: JSON.parse(JSON.stringify(cfg.modules)) };
      save(); go(route); toast(`Saved "${n}"`);
    };
    nameIn.addEventListener('keydown', (e) => { if (e.key === 'Enter') saveProfile(); });
    return h('div', { class: 'page' }, h('div', { class: 'scroll-page' },
      h('div', { class: 'page-title' }, 'Configs'),
      h('div', { class: 'page-sub' }, 'Profiles store which modules are on, their settings, keybinds and HUD positions. Switch between a crystal setup and a survival setup in one click.'),
      h('div', { class: 'card', style: 'margin-top:20px' }, h('h3', {}, 'Save current setup'),
        h('div', { style: 'display:flex;gap:8px' }, nameIn, h('button', { class: 'btn primary', onclick: saveProfile }, icon('plus'), 'Save profile'))),
      h('div', { class: 'profiles stagger' }, ...names.map((n, i) => {
        const p = cfg.profiles[n];
        const count = Object.values(p.modules).filter((x) => x.enabled).length;
        return h('div', { class: 'profile' },
          h('div', { class: 'p-name' }, hideNames ? `Profile ${i + 1}` : n),
          h('div', { class: 'p-meta' }, `${count} modules on · ${new Date(p.savedAt).toLocaleDateString()}`),
          h('div', { class: 'p-actions' },
            h('button', { class: 'btn primary', onclick: () => {
              cfg.modules = C.mergeConfig({ ...cfg, modules: p.modules }, R).modules;
              save(); renderNav(); toast(`Loaded ${hideNames ? 'profile' : `"${n}"`}`);
            } }, 'Load'),
            h('button', { class: 'btn danger', onclick: () => { delete cfg.profiles[n]; save(); go(route); } }, icon('trash'))));
      })),
      !names.length ? h('div', { class: 'empty' }, 'No saved profiles yet.') : null,
      h('div', { class: 'card', style: 'margin-top:20px' }, h('h3', {}, 'Share'),
        h('div', { class: 'page-sub', style: 'margin:0 0 12px' }, 'Export writes your modules, keybinds, HUD layout and appearance to a JSON file. Profiles and streamer settings are not included.'),
        h('div', { style: 'display:flex;gap:8px' },
          h('button', { class: 'btn', onclick: async () => {
            const ok = await api.exportFile('void-config.json', JSON.stringify({ version: 1, modules: cfg.modules, ui: cfg.ui }, null, 1));
            if (ok) toast('Config exported', 'download');
          } }, icon('download'), 'Export'),
          h('button', { class: 'btn', onclick: async () => {
            const text = await api.importFile();
            if (!text) return;
            try {
              const data = JSON.parse(text);
              const merged = C.mergeConfig({ ...cfg, modules: data.modules, ui: { ...cfg.ui, ...(data.ui || {}) } }, R);
              cfg.modules = merged.modules; cfg.ui = merged.ui;
              applyUi(); save(); go(route); toast('Config imported', 'upload');
            } catch { toast('That file is not a VOID config', 'warn'); }
          } }, icon('upload'), 'Import')))));
  }

  // ---------------------------------------------------------------- streamer
  function viewStreamer() {
    const st = cfg.streamer;
    const opt = (key, label, sub) => h('div', { class: 'set-row' },
      h('div', { style: 'flex:1' }, h('div', { style: 'font-weight:500' }, label), h('div', { class: 'page-sub', style: 'margin-top:2px;font-size:12px' }, sub)),
      switchEl(st[key], (v) => { st[key] = v; save(); applyIdentity(); }));
    const huds = MODS.filter((m) => m.hud);
    return h('div', { class: 'page' }, h('div', { class: 'scroll-page' },
      h('div', { class: 'page-title' }, 'Streamer Mode'),
      h('div', { class: 'page-sub' }, 'Keeps personal details off stream: your name, the server you are on, profile names and coordinates.'),
      h('div', { class: 'hero-toggle' }, h('div', { class: 'h-icon' }, icon('streamer')),
        h('div', { class: 'h-text' }, h('b', {}, 'Streamer Mode '), st.enabled ? h('span', { class: 'live-badge' }, 'ACTIVE') : null,
          h('div', {}, st.enabled ? 'Private details are hidden in this app and in game.' : 'Off. Turn on before you go live.')),
        switchEl(st.enabled, (v) => { st.enabled = v; save(); applyIdentity(); renderNav(); go(route); toast(v ? 'Streamer Mode on' : 'Streamer Mode off', 'streamer'); })),
      h('div', { class: 'cards' },
        h('div', { class: 'card' }, h('h3', {}, 'Privacy'),
          opt('hideName', 'Hide username', 'Blurs your name in this app.'),
          opt('hideServer', 'Hide server address', 'Shows "Multiplayer" instead of the IP.'),
          opt('hideConfigNames', 'Hide profile names', 'Profiles show as "Profile 1", "Profile 2".'),
          opt('hideCoords', 'Hide coordinates in game', 'Coordinates HUD shows "Hidden" while streaming.')),
        h('div', { class: 'card' }, h('h3', {}, 'Hide HUD elements while streaming'),
          ...huds.map((m) => h('div', { class: 'set-row' }, h('label', {}, m.name),
            switchEl(st.hiddenHud.includes(m.id), (v) => {
              st.hiddenHud = v ? [...st.hiddenHud, m.id] : st.hiddenHud.filter((x) => x !== m.id); save();
            })))))));
  }

  // ---------------------------------------------------------------- customize (Settings)
  function viewCustomize() {
    const ui = cfg.ui;
    const set = (k, v, rerender) => { ui[k] = v; applyUi(); save(); if (rerender) go(route); };
    const ACCENTS = ['#A855F7', '#7C3AED', '#C026D3', '#B4234A', '#E11D48', '#F97316', '#22D3EE', '#34D399', '#D4D4D8'];
    const mini = { classic: [['a', 18], ['', 34], ['', 40]], compact: [['a', 8], ['', 44], ['', 40]], grid: [['a', 18], ['', 25], ['', 25], ['', 25]] };
    const nameIn = h('input', { class: 'text-in', value: ui.username, maxlength: 16, style: 'width:180px' });
    nameIn.addEventListener('change', () => set('username', nameIn.value.trim() || 'Player'));
    const portIn = h('input', { class: 'text-in', value: cfg.bridge.port, type: 'number', min: 1024, max: 65535, style: 'width:110px' });
    portIn.addEventListener('change', () => {
      const p = Math.round(C.clamp(+portIn.value || 47321, 1024, 65535));
      cfg.bridge.port = p; portIn.value = p; api.setPort(p); save();
    });
    return h('div', { class: 'page' }, h('div', { class: 'scroll-page' },
      h('div', { class: 'page-title' }, 'Settings'),
      h('div', { class: 'page-sub' }, 'Theme, animation, fonts, layout and scaling. Changes apply instantly and are saved automatically.'),
      h('div', { class: 'cards stagger' },
        h('div', { class: 'card' }, h('h3', {}, 'Theme'),
          h('div', { class: 'swatches' }, ...Object.entries(C.THEMES).map(([id, t]) => h('button', { class: 'swatch' + (ui.theme === id ? ' on' : ''),
            onclick: () => { ui.theme = id; ui.accent = t.accent; set('theme', id, true); } },
          h('div', { class: 'sw', style: `background:linear-gradient(135deg, ${t.panel} 45%, ${t.accent})` }), t.name))),
          h('div', { class: 'set-row', style: 'margin-top:10px' }, h('label', {}, 'Accent'),
            h('div', { class: 'accent-dots' }, ...ACCENTS.map((a) => h('button', { class: ui.accent === a ? 'on' : '', style: `background:${a}`, onclick: () => set('accent', a, true) }))),
            colorEl(ui.accent, (v) => set('accent', v)))),
        h('div', { class: 'card' }, h('h3', {}, 'Window'),
          h('div', { class: 'set-row col' }, h('div', { class: 'row-top' }, h('label', {}, 'Transparency')),
            sliderEl({ min: 0.6, max: 1, step: 0.01 }, ui.opacity, (v) => set('opacity', v))),
          h('div', { class: 'set-row col' }, h('div', { class: 'row-top' }, h('label', {}, 'Interface scale')),
            sliderEl({ min: 0.8, max: 1.3, step: 0.05 }, ui.scale, (v) => set('scale', v))),
          h('div', { class: 'set-row' }, h('label', {}, 'Animations'),
            segEl([['off', 'Off'], ['fast', 'Fast'], ['normal', 'Normal'], ['smooth', 'Smooth']], ui.animations, (v) => set('animations', v)))),
        h('div', { class: 'card' }, h('h3', {}, 'Font'),
          segEl(C.FONTS.map((f) => [f, f.split(' ')[0]]), ui.font, (v) => set('font', v)),
          h('div', { class: 'font-sample' }, 'VOID Client - 12 CPS · 2.94 reach')),
        h('div', { class: 'card' }, h('h3', {}, 'Module layout'),
          h('div', { class: 'layout-opts' }, ...Object.entries(C.LAYOUTS).map(([id, label]) => h('button', { class: 'layout-opt' + (ui.layout === id ? ' on' : ''), onclick: () => set('layout', id, true) },
            h('div', { class: 'mini' }, ...mini[id].map(([cls, w]) => h('i', { class: cls, style: `width:${w}%` }))), label))),
          h('div', { class: 'set-row', style: 'margin-top:8px' }, h('label', {}, 'Show planned modules'), switchEl(ui.showPlanned, (v) => set('showPlanned', v)))),
        h('div', { class: 'card' }, h('h3', {}, 'Profile & connection'),
          h('div', { class: 'set-row' }, h('label', {}, 'Display name'), nameIn),
          h('div', { class: 'set-row' }, h('label', {}, 'Game bridge port'), portIn),
          h('div', { class: 'set-row' }, h('label', {}, 'HUD positions'), h('button', { class: 'btn', onclick: () => go({ page: 'hud' }) }, icon('layout'), 'Open HUD Layout')),
          h('div', { class: 'set-row' }, h('label', {}, 'Reset everything'), h('button', { class: 'btn danger', onclick: () => {
            if (!confirm('Reset all modules, keybinds, HUD positions and appearance? Saved profiles are kept.')) return;
            const profiles = cfg.profiles; cfg = C.defaultConfig(R); cfg.profiles = profiles;
            applyUi(); save(); go(route); toast('Everything reset', 'reset');
          } }, icon('reset'), 'Reset')))),
    ));
  }

  // ---------------------------------------------------------------- command palette
  let pSel = 0, pResults = [];
  const PAGES = [...GENERAL.map((g) => ({ ...g, kind: 'page' })), { page: 'customize', label: 'Settings', icon: 'settings', kind: 'page' }];
  function openPalette() { $('#palette').classList.remove('hidden'); const q = $('#palette-q'); q.value = ''; renderPalette(''); setTimeout(() => q.focus(), 10); }
  function closePalette() { $('#palette').classList.add('hidden'); }
  function renderPalette(q) {
    const pages = q ? PAGES.filter((p) => p.label.toLowerCase().includes(q.toLowerCase())) : PAGES;
    const mods = q ? C.search(q, MODS) : MODS.filter((m) => cfg.modules[m.id].enabled);
    pResults = [...pages.map((p) => ({ kind: 'page', p })), ...mods.slice(0, 40).map((m) => ({ kind: 'mod', m }))];
    pSel = 0;
    const box = $('#palette-results');
    box.replaceChildren(...pResults.map((r, i) => r.kind === 'page'
      ? h('div', { class: 'p-item', 'data-i': i }, icon(r.p.icon), h('span', {}, r.p.label), h('span', { class: 'p-cat' }, 'Page'))
      : h('div', { class: 'p-item', 'data-i': i }, icon(r.m.category), h('span', {}, r.m.name), ...tagsFor(r.m).slice(0, 1), h('span', { class: 'p-cat' }, CAT_NAME[r.m.category]))));
    if (!pResults.length) box.append(h('div', { class: 'empty' }, `No modules match "${q}"`));
    box.querySelectorAll('.p-item').forEach((el) => {
      el.addEventListener('mousemove', () => { pSel = +el.dataset.i; markPalette(); });
      el.addEventListener('click', () => choosePalette());
    });
    markPalette();
  }
  function markPalette() {
    document.querySelectorAll('.p-item').forEach((el) => el.classList.toggle('sel', +el.dataset.i === pSel));
    document.querySelector('.p-item.sel')?.scrollIntoView({ block: 'nearest' });
  }
  function choosePalette() {
    const r = pResults[pSel];
    if (!r) return;
    closePalette();
    if (r.kind === 'page') return go({ page: r.p.page });
    selected[r.m.category] = r.m.id;
    filter = 'all';
    go({ page: 'cat', cat: r.m.category });
  }

  // ---------------------------------------------------------------- window lifecycle
  function closeAnimated(fn) {
    $('#shell').classList.add('closing');
    setTimeout(fn, animMs(420) + 20);
  }

  async function boot() {
    cfg = C.mergeConfig(await api.loadConfig(), R);
    applyUi();
    renderNav();
    go(route);
    requestAnimationFrame(() => requestAnimationFrame(() => $('#shell').classList.remove('opening')));
    document.querySelectorAll('[data-icon]').forEach((el) => { el.innerHTML = ICONS[el.dataset.icon] || ''; });

    const tick = () => { const d = new Date(); $('#clock').textContent = d.toTimeString().slice(0, 5); };
    tick(); setInterval(tick, 1000);

    $('#search-btn').addEventListener('click', openPalette);
    $('#btn-min').addEventListener('click', () => api.minimize());
    $('#btn-close').addEventListener('click', () => closeAnimated(() => api.close()));
    $('#palette').addEventListener('click', (e) => { if (e.target.id === 'palette') closePalette(); });
    $('#palette-q').addEventListener('input', (e) => renderPalette(e.target.value));

    document.addEventListener('keydown', (e) => {
      if (onKeyCapture(e)) return;
      const pal = !$('#palette').classList.contains('hidden');
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal ? closePalette() : openPalette(); return; }
      if (pal) {
        if (e.key === 'Escape') closePalette();
        else if (e.key === 'ArrowDown') { pSel = Math.min(pResults.length - 1, pSel + 1); markPalette(); e.preventDefault(); }
        else if (e.key === 'ArrowUp') { pSel = Math.max(0, pSel - 1); markPalette(); e.preventDefault(); }
        else if (e.key === 'Enter') choosePalette();
        return;
      }
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT') { e.preventDefault(); openPalette(); }
    });

    api.onRequestHide(() => closeAnimated(() => api.hide()));
    api.onShown(() => { $('#shell').classList.add('opening'); $('#shell').classList.remove('closing'); requestAnimationFrame(() => requestAnimationFrame(() => $('#shell').classList.remove('opening'))); });
    api.onBridgeStatus((s) => {
      connected = s.connected;
      if (!connected) game = null;
      applyIdentity();
      toast(connected ? 'Connected to Minecraft' : 'Minecraft disconnected', connected ? 'zap' : 'power');
    });
    api.onBridgeMessage((msg) => {
      if (msg.type === 'hello' || msg.type === 'status') { game = { ...game, ...msg }; applyIdentity(); }
      else if (msg.type === 'toggle' && BY_ID[msg.id]) {
        cfg.modules[msg.id].enabled = !!msg.enabled;
        api.saveConfig(cfg);
        renderNav();
        if (route.page === 'cat' && route.cat === BY_ID[msg.id].category) go(route);
        toast(`${BY_ID[msg.id].name} ${msg.enabled ? 'enabled' : 'disabled'} in game`, 'zap');
      } else if (msg.type === 'state' && msg.state) {
        cfg = C.applyGameState(cfg, msg.state, R);
        api.saveConfig(cfg);
        renderNav();
        if (route.page === 'cat' || route.page === 'hud' || route.page === 'keybinds') go(route);
      } else if (msg.type === 'blocked' && BY_ID[msg.id]) {
        toast(`${BY_ID[msg.id].name} is singleplayer-only and was paused on this server`, 'info');
      }
    });
    api.setShortcut(cfg.ui.toggleShortcut);
    if (await api.isConnected()) { connected = true; applyIdentity(); }
    api.sendState(C.bridgeState(cfg, R));
  }

  // Browser fallback so the UI can be previewed without Electron (open renderer/index.html; add #demo for a fake game).
  function mockApi() {
    const demo = location.hash.includes('demo');
    const handlers = {};
    return {
      loadConfig: async () => { try { return JSON.parse(localStorage.getItem('void-config')); } catch { return null; } },
      saveConfig: async (c) => { try { localStorage.setItem('void-config', JSON.stringify(c)); } catch {} },
      sendState: () => {}, setPort: () => {}, setShortcut: () => {},
      isConnected: async () => {
        if (demo) setTimeout(() => handlers.msg?.({ type: 'hello', player: 'VOIDX', mc: '1.21.11', server: 'play.example.net', singleplayer: false }), 0);
        return demo;
      },
      onBridgeStatus: (f) => { handlers.status = f; }, onBridgeMessage: (f) => { handlers.msg = f; },
      onRequestHide: () => {}, onShown: () => {},
      exportFile: async (name, data) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data])); a.download = name; a.click(); return true; },
      importFile: async () => null,
      minimize: () => {}, hide: () => {}, close: () => {},
    };
  }

  boot();
})();
