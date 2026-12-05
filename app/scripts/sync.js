// Copies shared assets into renderer/: module registry, icon set (lucide-static, ISC), fonts (@fontsource, OFL).
// Run automatically by `npm start` / `npm run dist`. Generated files are committed so the app also runs without it.
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const out = path.join(root, 'renderer', 'generated');
fs.mkdirSync(path.join(out, 'fonts'), { recursive: true });

// 1. Registry -> JS global (works over file:// without fetch)
const registry = fs.readFileSync(path.join(root, '..', 'shared', 'modules.json'), 'utf8');
fs.writeFileSync(path.join(out, 'registry.js'), `window.VOID_REGISTRY = ${registry};\n`);

// 2. Icons
const ICONS = {
  combat: 'swords', crystal: 'gem', mace: 'hammer', spear: 'move-up-right', movement: 'footprints',
  player: 'person-standing', render: 'eye', hud: 'layout-dashboard', world: 'globe', survival: 'trees',
  misc: 'boxes', settings: 'settings-2', search: 'search', configs: 'folder', theme: 'palette',
  streamer: 'radio', keybinds: 'keyboard', layout: 'move', sparkles: 'sparkles', close: 'x', minimize: 'minus',
  power: 'power', check: 'check', warn: 'circle-alert', flask: 'flask-conical', info: 'info', plus: 'plus',
  trash: 'trash-2', download: 'download', upload: 'upload', reset: 'rotate-ccw', type: 'type', scale: 'maximize-2',
  hide: 'scan-eye', zap: 'zap', shield: 'shield', key: 'key-round', monitor: 'monitor',
};
const icons = {};
for (const [name, file] of Object.entries(ICONS)) {
  const svg = fs.readFileSync(path.join(root, 'node_modules', 'lucide-static', 'icons', `${file}.svg`), 'utf8');
  icons[name] = svg.replace(/<!--.*?-->/s, '').replace(/\s*\n\s*/g, ' ').replace(/ width="24" height="24"/, '').trim();
}
fs.writeFileSync(path.join(out, 'icons.js'), `window.VOID_ICONS = ${JSON.stringify(icons)};\n`);

// 3. Fonts
const FONTS = { 'space-grotesk': 'Space Grotesk', inter: 'Inter', sora: 'Sora', 'jetbrains-mono': 'JetBrains Mono' };
let css = '';
for (const [pkg, family] of Object.entries(FONTS)) {
  for (const w of [400, 500, 600, 700]) {
    const file = `${pkg}-latin-${w}-normal.woff2`;
    const src = path.join(root, 'node_modules', '@fontsource', pkg, 'files', file);
    if (!fs.existsSync(src)) continue;
    fs.copyFileSync(src, path.join(out, 'fonts', file));
    css += `@font-face{font-family:'${family}';font-weight:${w};font-display:swap;src:url('fonts/${file}') format('woff2')}\n`;
  }
}
fs.writeFileSync(path.join(out, 'fonts.css'), css);
console.log(`synced: registry, ${Object.keys(icons).length} icons, fonts`);
