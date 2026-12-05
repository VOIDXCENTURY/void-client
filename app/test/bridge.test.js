// End-to-end protocol test: a fake "mod" server speaking the same newline-JSON protocol as BridgeServer.java.
const test = require('node:test');
const assert = require('node:assert');
const net = require('net');
const { Bridge } = require('../bridge.js');

const once = (em, ev) => new Promise((r) => em.once(ev, r));

test('bridge connects, replays state, receives events, and reconnects', async () => {
  const received = [];
  let sock;
  const server = net.createServer((s) => {
    sock = s;
    s.setEncoding('utf8');
    let buf = '';
    s.on('data', (d) => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) { received.push(JSON.parse(buf.slice(0, i))); buf = buf.slice(i + 1); } });
    s.write(JSON.stringify({ type: 'hello', player: 'VOIDX', mc: '1.21.11', singleplayer: true }) + '\n');
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;

  const b = new Bridge(port);
  b.sendState({ modules: { fps_display: { enabled: true } } }); // queued before connecting
  const msgs = [];
  b.on('message', (m) => msgs.push(m));
  b.start();
  assert.deepEqual(await once(b, 'status'), { connected: true });
  await new Promise((r) => setTimeout(r, 100));
  assert.equal(msgs[0].type, 'hello');
  assert.equal(received[0].type, 'state');
  assert.equal(received[0].state.modules.fps_display.enabled, true);

  // split + coalesced frames from the mod
  sock.write('{"type":"toggle","id":"keystrokes",');
  sock.write('"enabled":true}\n{"type":"toggle","id":"clock","enabled":false}\nnot json\n');
  await new Promise((r) => setTimeout(r, 100));
  assert.deepEqual(msgs.slice(1).map((m) => m.id), ['keystrokes', 'clock']);

  // game restarts -> app reconnects and replays the latest state
  b.sendState({ modules: { fps_display: { enabled: false } } });
  sock.destroy();
  assert.deepEqual(await once(b, 'status'), { connected: false });
  assert.deepEqual(await once(b, 'status'), { connected: true });
  await new Promise((r) => setTimeout(r, 100));
  assert.equal(received.at(-1).state.modules.fps_display.enabled, false);

  b.stop();
  server.close();
});
