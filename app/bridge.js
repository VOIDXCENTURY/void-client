// Localhost link to the VOID Fabric mod. The mod listens on 127.0.0.1:<port>; this side connects,
// pushes the full config on every change and receives status/toggle events. Newline-delimited JSON.
const net = require('net');
const { EventEmitter } = require('events');

class Bridge extends EventEmitter {
  constructor(port = 47321, host = '127.0.0.1') {
    super();
    this.port = port;
    this.host = host;
    this.socket = null;
    this.connected = false;
    this.buffer = '';
    this.lastState = null;
    this.retryTimer = null;
    this.stopped = false;
  }

  start() { this.stopped = false; this._connect(); }

  stop() {
    this.stopped = true;
    clearTimeout(this.retryTimer);
    if (this.socket) this.socket.destroy();
  }

  setPort(port) {
    if (port === this.port) return;
    this.port = port;
    if (this.socket) this.socket.destroy(); // close handler reconnects on the new port
  }

  // Remembers the latest state so it can be replayed the moment the game connects.
  sendState(state) {
    this.lastState = state;
    this._write({ type: 'state', state });
  }

  _write(obj) {
    if (this.connected && this.socket) this.socket.write(JSON.stringify(obj) + '\n');
  }

  _connect() {
    if (this.stopped) return;
    const socket = net.createConnection({ port: this.port, host: this.host });
    this.socket = socket;
    socket.setEncoding('utf8');
    socket.on('connect', () => {
      this.connected = true;
      this.emit('status', { connected: true });
      if (this.lastState) this._write({ type: 'state', state: this.lastState });
    });
    socket.on('data', (chunk) => {
      this.buffer += chunk;
      let idx;
      while ((idx = this.buffer.indexOf('\n')) >= 0) {
        const line = this.buffer.slice(0, idx).trim();
        this.buffer = this.buffer.slice(idx + 1);
        if (!line) continue;
        try { this.emit('message', JSON.parse(line)); } catch { /* ignore malformed line */ }
      }
    });
    socket.on('error', () => {}); // ECONNREFUSED while the game is closed is expected
    socket.on('close', () => {
      const was = this.connected;
      this.connected = false;
      this.buffer = '';
      if (was) this.emit('status', { connected: false });
      if (!this.stopped) this.retryTimer = setTimeout(() => this._connect(), 2000);
    });
  }
}

module.exports = { Bridge };
