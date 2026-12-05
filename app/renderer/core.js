// Pure logic shared by the renderer and the unit tests (no DOM access here).
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.VoidCore = factory();
})(typeof self !== 'undefined' ? self : this, function () {

  const THEMES = {
    void:     { name: 'Void Purple', accent: '#A855F7', bg: '#09080C', panel: '#121017', panel2: '#18151F', line: '#26212F' },
    burgundy: { name: 'Burgundy',    accent: '#B4234A', bg: '#0A0708', panel: '#140E10', panel2: '#1B1316', line: '#2D1E23' },
    crimson:  { name: 'Crimson',     accent: '#E11D48', bg: '#0A0809', panel: '#131012', panel2: '#1A1619', line: '#2A2327' },
    amethyst: { name: 'Amethyst',    accent: '#7C3AED', bg: '#08080D', panel: '#100F18', panel2: '#16141F', line: '#232033' },
    mono:     { name: 'Charcoal',    accent: '#D4D4D8', bg: '#0A0A0A', panel: '#121212', panel2: '#191919', line: '#262626' },
  };
  const FONTS = ['Space Grotesk', 'Inter', 'Sora', 'JetBrains Mono'];
  const LAYOUTS = { classic: 'Classic', compact: 'Compact', grid: 'Grid' };
  const ANIMATIONS = { off: 0, fast: 0.55, normal: 1, smooth: 1.4 };

  // Browser KeyboardEvent.code -> GLFW key code (what the mod polls).
  const GLFW = { Space: 32, Quote: 39, Comma: 44, Minus: 45, Period: 46, Slash: 47, Semicolon: 59, Equal: 61,
    BracketLeft: 91, Backslash: 92, BracketRight: 93, Backquote: 96, Tab: 258, Insert: 260, Delete: 261,
    ArrowRight: 262, ArrowLeft: 263, ArrowDown: 264, ArrowUp: 265, PageUp: 266, PageDown: 267, Home: 268, End: 269,
    CapsLock: 280, ShiftLeft: 340, ControlLeft: 341, AltLeft: 342, ShiftRight: 344, ControlRight: 345, AltRight: 346 };
  for (let i = 0; i < 26; i++) GLFW['Key' + String.fromCharCode(65 + i)] = 65 + i;
  for (let i = 0; i < 10; i++) { GLFW['Digit' + i] = 48 + i; GLFW['Numpad' + i] = 320 + i; }
  for (let i = 1; i <= 12; i++) GLFW['F' + i] = 289 + i;
  const RESERVED = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space', 'KeyE', 'KeyQ', 'Escape']);

  function keyLabel(code) {
    if (!code) return 'None';
    return code.replace(/^Key/, '').replace(/^Digit/, '').replace(/^Numpad/, 'Num ')
      .replace('ShiftRight', 'R-Shift').replace('ShiftLeft', 'L-Shift').replace('ControlRight', 'R-Ctrl')
      .replace('ControlLeft', 'L-Ctrl').replace('AltRight', 'R-Alt').replace('AltLeft', 'L-Alt').replace(/^Arrow/, '');
  }

  function settingDefaults(mod) {
    const s = {};
    for (const st of mod.settings) s[st.key] = st.default;
    return s;
  }

  function defaultConfig(registry) {
    const modules = {};
    for (const m of registry.modules) {
      modules[m.id] = { enabled: false, key: null, settings: settingDefaults(m), pos: m.defaultPos ? { ...m.defaultPos } : null };
    }
    return {
      version: 1,
      modules,
      ui: { theme: 'void', accent: THEMES.void.accent, opacity: 0.94, animations: 'smooth', font: 'Space Grotesk',
            layout: 'classic', scale: 1, showPlanned: true, toggleShortcut: 'CommandOrControl+Shift+V', username: 'Player' },
      streamer: { enabled: false, hideName: true, hideServer: true, hideConfigNames: true, hideCoords: true, hiddenHud: [] },
      profiles: {},
      bridge: { port: 47321 },
    };
  }

  // Saved configs survive registry changes: unknown modules/settings are dropped, new ones get defaults,
  // and out-of-range values are clamped.
  function mergeConfig(saved, registry) {
    const base = defaultConfig(registry);
    if (!saved || typeof saved !== 'object') return base;
    const out = { ...base, ui: { ...base.ui, ...(saved.ui || {}) }, streamer: { ...base.streamer, ...(saved.streamer || {}) },
      bridge: { ...base.bridge, ...(saved.bridge || {}) }, profiles: saved.profiles || {} };
    const byId = Object.fromEntries(registry.modules.map((m) => [m.id, m]));
    for (const id of Object.keys(base.modules)) {
      const s = saved.modules && saved.modules[id];
      if (!s) continue;
      const mod = byId[id];
      const target = out.modules[id];
      target.enabled = mod.status === 'implemented' && !!s.enabled;
      target.key = typeof s.key === 'string' && GLFW[s.key] ? s.key : null;
      if (s.pos && typeof s.pos.x === 'number' && typeof s.pos.y === 'number' && target.pos) {
        target.pos = { x: clamp(s.pos.x, 0, 1), y: clamp(s.pos.y, 0, 1) };
      }
      for (const st of mod.settings) {
        if (s.settings && st.key in s.settings) target.settings[st.key] = sanitize(st, s.settings[st.key]);
      }
    }
    if (!THEMES[out.ui.theme]) out.ui.theme = 'void';
    if (!FONTS.includes(out.ui.font)) out.ui.font = 'Space Grotesk';
    if (!LAYOUTS[out.ui.layout]) out.ui.layout = 'classic';
    out.ui.scale = clamp(+out.ui.scale || 1, 0.8, 1.3);
    out.ui.opacity = clamp(+out.ui.opacity || 0.94, 0.6, 1);
    return out;
  }

  function sanitize(st, v) {
    switch (st.type) {
      case 'toggle': return !!v;
      case 'slider': { const n = Number(v); return Number.isFinite(n) ? clamp(n, st.min, st.max) : st.default; }
      case 'mode': return st.options.includes(v) ? v : st.default;
      case 'color': return /^#[0-9a-fA-F]{6}$/.test(v) ? v.toUpperCase() : st.default;
      default: return v;
    }
  }

  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }

  // What the mod receives. Only implemented modules; keys converted to GLFW codes.
  function bridgeState(cfg, registry) {
    const modules = {};
    for (const m of registry.modules) {
      if (m.status !== 'implemented') continue;
      const c = cfg.modules[m.id];
      modules[m.id] = { enabled: c.enabled, key: c.key ? GLFW[c.key] : -1, settings: c.settings, x: c.pos ? c.pos.x : 0, y: c.pos ? c.pos.y : 0 };
    }
    const s = cfg.streamer;
    return { modules, ui: { accent: cfg.ui.accent }, streamer: { enabled: s.enabled, hideCoords: s.hideCoords, hidden: s.enabled ? s.hiddenHud : [] } };
  }

  // Changes made in the in-game menu come back as a mod state; fold them into the app config.
  function applyGameState(cfg, state, registry) {
    const byCode = Object.fromEntries(Object.entries(GLFW).map(([code, n]) => [n, code]));
    const incoming = {};
    for (const [id, m] of Object.entries((state && state.modules) || {})) {
      if (!cfg.modules[id]) continue;
      incoming[id] = { enabled: !!m.enabled, key: m.key >= 0 ? (byCode[m.key] || null) : null, settings: m.settings || {},
        pos: typeof m.x === 'number' ? { x: m.x, y: m.y } : cfg.modules[id].pos };
    }
    const merged = mergeConfig({ ...cfg, modules: { ...cfg.modules, ...incoming } }, registry);
    return { ...cfg, modules: merged.modules };
  }

  function search(query, modules) {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const scored = [];
    for (const m of modules) {
      const name = m.name.toLowerCase();
      let score = -1;
      if (name === q) score = 100;
      else if (name.startsWith(q)) score = 80;
      else if (name.split(/[\s/&+-]+/).some((w) => w.startsWith(q))) score = 60;
      else if (name.includes(q)) score = 40;
      else if (m.description.toLowerCase().includes(q)) score = 20;
      else if (isSubsequence(q.replace(/\s/g, ''), name.replace(/\s/g, ''))) score = 10;
      if (score >= 0) scored.push({ m, score: score + (m.status === 'implemented' ? 5 : 0) });
    }
    return scored.sort((a, b) => b.score - a.score || a.m.name.localeCompare(b.m.name)).map((x) => x.m);
  }

  function isSubsequence(q, s) {
    let i = 0;
    for (const ch of s) if (ch === q[i]) i++;
    return i === q.length;
  }

  // Electron accelerator from a keydown event, e.g. "CommandOrControl+Shift+V". Requires a modifier.
  function acceleratorFrom(e) {
    if (['Control', 'Shift', 'Alt', 'Meta'].includes(e.key)) return null;
    const parts = [];
    if (e.ctrlKey || e.metaKey) parts.push('CommandOrControl');
    if (e.altKey) parts.push('Alt');
    if (e.shiftKey) parts.push('Shift');
    if (!parts.length) return null;
    let k = e.code.replace(/^Key/, '').replace(/^Digit/, '');
    if (/^F\d+$/.test(k) || /^[A-Z0-9]$/.test(k)) parts.push(k); else return null;
    return parts.join('+');
  }

  function keybindConflicts(cfg) {
    const seen = {};
    for (const [id, c] of Object.entries(cfg.modules)) if (c.key) (seen[c.key] = seen[c.key] || []).push(id);
    return Object.fromEntries(Object.entries(seen).filter(([, ids]) => ids.length > 1));
  }

  return { THEMES, FONTS, LAYOUTS, ANIMATIONS, GLFW, RESERVED, keyLabel, defaultConfig, mergeConfig, bridgeState, applyGameState,
           search, acceleratorFrom, keybindConflicts, clamp };
});
