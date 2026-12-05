package gg.voidclient.core;

import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import gg.voidclient.VoidClient;
import net.fabricmc.loader.api.FabricLoader;

import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;

/**
 * config/void-client/state.json - the last state received from the app (or toggled in game),
 * so modules keep working when the desktop app is closed.
 * config/void-client/bridge.json - {"port": 47321}; change it here and in the app's Settings if the port is taken.
 */
public final class ConfigStore {
    private static final Gson GSON = new GsonBuilder().setPrettyPrinting().create();
    private final Path dir = FabricLoader.getInstance().getConfigDir().resolve("void-client");
    private final Path stateFile = dir.resolve("state.json");
    private final Path bridgeFile = dir.resolve("bridge.json");
    private int saveInTicks = -1;

    public JsonObject loadState() {
        try {
            if (Files.exists(stateFile)) return JsonParser.parseString(Files.readString(stateFile, StandardCharsets.UTF_8)).getAsJsonObject();
        } catch (Exception e) {
            VoidClient.LOG.warn("VOID: state.json unreadable, using defaults", e);
        }
        return new JsonObject();
    }

    public int bridgePort() {
        try {
            if (Files.exists(bridgeFile)) {
                int p = JsonParser.parseString(Files.readString(bridgeFile)).getAsJsonObject().get("port").getAsInt();
                if (p >= 1024 && p <= 65535) return p;
            }
            Files.createDirectories(dir);
            JsonObject o = new JsonObject();
            o.addProperty("port", 47321);
            Files.writeString(bridgeFile, GSON.toJson(o));
        } catch (Exception e) {
            VoidClient.LOG.warn("VOID: bridge.json unreadable, using 47321", e);
        }
        return 47321;
    }

    /** Debounced: many changes in a row produce one write. Call tick() every client tick. */
    public void saveSoon() { saveInTicks = 20; }

    public void tick() {
        if (saveInTicks < 0 || --saveInTicks > 0) return;
        saveInTicks = -1;
        try {
            Files.createDirectories(dir);
            Path tmp = dir.resolve("state.json.tmp");
            Files.writeString(tmp, GSON.toJson(VoidClient.modules().toState()), StandardCharsets.UTF_8);
            Files.move(tmp, stateFile, StandardCopyOption.REPLACE_EXISTING, StandardCopyOption.ATOMIC_MOVE);
        } catch (Exception e) {
            VoidClient.LOG.warn("VOID: could not save state", e);
        }
    }
}
