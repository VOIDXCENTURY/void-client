const test = require('node:test');
const assert = require('node:assert');
const C = require('../renderer/core.js');
const R = require('../../shared/modules.json');

test('registry: unique ids, valid categories, implemented modules have settings defaults', () => {
  const ids = new Set(R.modules.map((m) => m.id));
  assert.equal(ids.size, R.modules.length);
  const cats = new Set(R.categories.map((c) => c.id));
  assert.equal(cats.size, 12);
  for (const m of R.modules) assert.ok(cats.has(m.category), m.id);
  const pvp = R.modules.filter((m) => ['combat', 'crystal', 'mace', 'spear'].includes(m.category)).length;
  assert.ok(pvp >= 140 && pvp <= 170, `pvp=${pvp}`);
  for (const m of R.modules.filter((x) => x.hud)) assert.ok(m.defaultPos && m.settings.some((s) => s.key === 'scale'), m.id);
});

test('mergeConfig keeps valid values, clamps bad ones, drops unknowns, refuses planned enables', () => {
  const saved = { modules: {
    cps_counter: { enabled: true, key: 'KeyR', settings: { scale: 99, showRight: 0, bogus: 1 }, pos: { x: 2, y: -1 } },
    crosshair: { enabled: true, settings: { style: 'Nope', color: 'red' } },
    toggle_sprint: { enabled: true },
    not_a_module: { enabled: true },
  }, ui: { theme: 'xx', font: 'Comic Sans', scale: 5 } };
  const c = C.mergeConfig(saved, R);
  assert.equal(c.modules.cps_counter.enabled, true);
  assert.equal(c.modules.cps_counter.key, 'KeyR');
  assert.equal(c.modules.cps_counter.settings.scale, 2.5);
  assert.equal(c.modules.cps_counter.settings.showRight, false);
  assert.ok(!('bogus' in c.modules.cps_counter.settings));
  assert.deepEqual(c.modules.cps_counter.pos, { x: 1, y: 0 });
  assert.equal(c.modules.crosshair.settings.style, 'Cross');
  assert.equal(c.modules.crosshair.settings.color, '#A855F7');
  assert.equal(c.modules.toggle_sprint.enabled, false, 'planned modules cannot be enabled');
  assert.ok(!c.modules.not_a_module);
  assert.equal(c.ui.theme, 'void'); assert.equal(c.ui.font, 'Space Grotesk'); assert.equal(c.ui.scale, 1.3);
});

test('bridgeState: only implemented modules, GLFW codes, streamer hidden list only when on', () => {
  const c = C.defaultConfig(R);
  c.modules.keystrokes.enabled = true; c.modules.keystrokes.key = 'KeyK';
  c.modules.coordinates.key = 'F6';
  c.streamer.hiddenHud = ['coordinates'];
  let s = C.bridgeState(c, R);
  assert.equal(Object.keys(s.modules).length, R.modules.filter((m) => m.status === 'implemented').length);
  assert.equal(s.modules.keystrokes.key, 75);
  assert.equal(s.modules.coordinates.key, 295);
  assert.equal(s.modules.fps_display.key, -1);
  assert.deepEqual(s.streamer.hidden, []);
  c.streamer.enabled = true;
  s = C.bridgeState(c, R);
  assert.deepEqual(s.streamer.hidden, ['coordinates']);
});

test('search ranks prefix matches first and finds fuzzy matches', () => {
  const r = C.search('tap', R.modules).map((m) => m.id);
  assert.deepEqual(r.slice(0, 2).sort(), ['stap_trainer', 'wtap_trainer']);
  assert.ok(C.search('cps', R.modules)[0].id === 'cps_counter');
  assert.ok(C.search('crdnts', R.modules).some((m) => m.id === 'coordinates'));
  assert.deepEqual(C.search('   ', R.modules), []);
});

test('keybind helpers', () => {
  assert.equal(C.GLFW.KeyA, 65); assert.equal(C.GLFW.F12, 301); assert.equal(C.GLFW.ShiftRight, 344); assert.equal(C.GLFW.Numpad5, 325);
  assert.equal(C.keyLabel('ShiftRight'), 'R-Shift');
  assert.equal(C.acceleratorFrom({ key: 'v', code: 'KeyV', ctrlKey: true, shiftKey: true }), 'CommandOrControl+Shift+V');
  assert.equal(C.acceleratorFrom({ key: 'v', code: 'KeyV' }), null);
  const c = C.defaultConfig(R);
  c.modules.fps_display.key = 'KeyG'; c.modules.clock.key = 'KeyG';
  assert.deepEqual(C.keybindConflicts(c), { KeyG: ['fps_display', 'clock'] });
});

test('applyGameState folds in-game menu changes back into the app config', () => {
  const c = C.defaultConfig(R);
  const out = C.applyGameState(c, { modules: { keystrokes: { enabled: true, key: 344, settings: { scale: 1.5 }, x: 0.3, y: 0.4 }, nope: {} } }, R);
  assert.equal(out.modules.keystrokes.enabled, true);
  assert.equal(out.modules.keystrokes.key, 'ShiftRight');
  assert.equal(out.modules.keystrokes.settings.scale, 1.5);
  assert.deepEqual(out.modules.keystrokes.pos, { x: 0.3, y: 0.4 });
  assert.equal(out.modules.fps_display.enabled, false);
});
