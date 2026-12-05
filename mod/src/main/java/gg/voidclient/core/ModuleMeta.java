package gg.voidclient.core;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;

import java.io.InputStream;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/** One entry of shared/modules.json (bundled at assets/voidclient/modules.json). */
public record ModuleMeta(String id, String name, String category, String safety, boolean implemented, boolean hud,
                         float defaultX, float defaultY, Map<String, JsonElement> defaults) {

    public boolean singleplayerOnly() { return "singleplayer".equals(safety); }

    public static List<ModuleMeta> loadRegistry() {
        try (InputStream in = ModuleMeta.class.getResourceAsStream("/assets/voidclient/modules.json")) {
            if (in == null) throw new IllegalStateException("modules.json missing from the jar");
            JsonObject root = JsonParser.parseReader(new InputStreamReader(in, StandardCharsets.UTF_8)).getAsJsonObject();
            List<ModuleMeta> out = new ArrayList<>();
            for (JsonElement e : root.getAsJsonArray("modules")) {
                JsonObject m = e.getAsJsonObject();
                Map<String, JsonElement> defaults = new LinkedHashMap<>();
                JsonArray settings = m.getAsJsonArray("settings");
                for (JsonElement s : settings) {
                    JsonObject so = s.getAsJsonObject();
                    defaults.put(so.get("key").getAsString(), so.get("default"));
                }
                float dx = 0, dy = 0;
                if (m.has("defaultPos")) {
                    dx = m.getAsJsonObject("defaultPos").get("x").getAsFloat();
                    dy = m.getAsJsonObject("defaultPos").get("y").getAsFloat();
                }
                out.add(new ModuleMeta(m.get("id").getAsString(), m.get("name").getAsString(), m.get("category").getAsString(),
                        m.get("safety").getAsString(), "implemented".equals(m.get("status").getAsString()),
                        m.get("hud").getAsBoolean(), dx, dy, defaults));
            }
            return out;
        } catch (Exception ex) {
            throw new RuntimeException("VOID: could not read module registry", ex);
        }
    }
}
