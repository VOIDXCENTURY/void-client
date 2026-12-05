package gg.voidclient.bridge;

import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import gg.voidclient.VoidClient;
import gg.voidclient.compat.Compat;
import net.minecraft.client.Minecraft;

import java.io.*;
import java.net.InetAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.util.function.Consumer;

/**
 * Localhost-only link to the desktop app. Binds 127.0.0.1, so nothing outside this PC can connect.
 * One client at a time; newline-delimited JSON both ways.
 *   app -> mod: {"type":"state","state":{...}}
 *   mod -> app: hello / status / toggle / blocked
 */
public final class BridgeServer {
    private final int port;
    private volatile Socket client;
    private volatile BufferedWriter out;
    private int statusTimer;

    public BridgeServer(int port) { this.port = port; }

    public void start() {
        Thread t = new Thread(this::acceptLoop, "VOID-Bridge");
        t.setDaemon(true);
        t.start();
    }

    private void acceptLoop() {
        try (ServerSocket server = new ServerSocket(port, 1, InetAddress.getLoopbackAddress())) {
            VoidClient.LOG.info("VOID: bridge listening on 127.0.0.1:{}", port);
            while (true) {
                Socket s = server.accept();
                closeClient();
                client = s;
                out = new BufferedWriter(new OutputStreamWriter(s.getOutputStream(), StandardCharsets.UTF_8));
                Minecraft.getInstance().execute(this::sendHello);
                readLoop(s);
            }
        } catch (IOException e) {
            VoidClient.LOG.warn("VOID: bridge unavailable on port {} ({}). Modules still work from state.json.", port, e.getMessage());
        }
    }

    private void readLoop(Socket s) {
        try (BufferedReader in = new BufferedReader(new InputStreamReader(s.getInputStream(), StandardCharsets.UTF_8))) {
            String line;
            while ((line = in.readLine()) != null) {
                if (line.length() > 1_000_000) continue; // ignore absurd payloads
                try {
                    JsonObject msg = JsonParser.parseString(line).getAsJsonObject();
                    if ("state".equals(msg.get("type").getAsString())) {
                        JsonObject state = msg.getAsJsonObject("state");
                        Minecraft.getInstance().execute(() -> {
                            VoidClient.modules().applyState(state);
                            VoidClient.config().saveSoon();
                        });
                    }
                } catch (Exception bad) {
                    VoidClient.LOG.debug("VOID: ignored malformed bridge message");
                }
            }
        } catch (IOException ignored) {
        } finally {
            closeClient();
        }
    }

    /** Called on the render thread. */
    public synchronized void send(String type, Consumer<JsonObject> fill) {
        BufferedWriter w = out;
        if (w == null) return;
        JsonObject o = new JsonObject();
        o.addProperty("type", type);
        fill.accept(o);
        try {
            w.write(o.toString());
            w.write('\n');
            w.flush();
        } catch (IOException e) {
            closeClient();
        }
    }

    /** Every 5 s, so the app sees world/server changes. */
    public void tick() {
        if (out != null && ++statusTimer >= 100) { statusTimer = 0; sendHello(); }
    }

    private void sendHello() {
        Minecraft mc = Minecraft.getInstance();
        send("hello", o -> {
            o.addProperty("mc", Compat.minecraftVersion());
            o.addProperty("player", mc.getUser().getName());
            o.addProperty("singleplayer", mc.hasSingleplayerServer());
            o.addProperty("inWorld", mc.level != null);
            if (mc.getCurrentServer() != null && !mc.hasSingleplayerServer()) o.addProperty("server", mc.getCurrentServer().ip);
        });
    }

    private synchronized void closeClient() {
        try { if (client != null) client.close(); } catch (IOException ignored) {}
        client = null;
        out = null;
    }
}
