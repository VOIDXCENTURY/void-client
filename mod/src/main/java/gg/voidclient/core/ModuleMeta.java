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
public record ModuleMeta(String id, String name, String category, String description, String safety, boolean implemented,
                         boolean hud, float defaultX, float defaultY, Map<String, JsonElement> defaults, List<SettingDef> settings) {

    public record SettingDef(String key, String label, String type, double min, double max, double step, List<String> options) {}
    public record Category(String id, String name) {}

    public boolean singleplayerOnly() { return "singleplayer".equals(safety); }

    private static JsonObject root;

    private static synchronized JsonObject root() {
        if (root != null) return root;
        try (InputStream in = ModuleMeta.class.getResourceAsStream("/assets/voidclient/modules.json")) {
            if (in == null) throw new IllegalStateException("modules.json missing from the jar");
            root = JsonParser.parseReader(new InputStreamReader(in, StandardCharsets.UTF_8)).getAsJsonObject();
            return root;
        } catch (Exception ex) {
            throw new RuntimeException("VOID: could not read module registry", ex);
        }
    }

    public static List<Category> loadCategories() {
        List<Category> out = new ArrayList<>();
        for (JsonElement e : root().getAsJsonArray("categories")) {
            JsonObject c = e.getAsJsonObject();
            out.add(new Category(c.get("id").getAsString(), c.get("name").getAsString()));
        }
        return out;
    }

    public static List<ModuleMeta> loadRegistry() {
        List<ModuleMeta> out = new ArrayList<>();
        for (JsonElement e : root().getAsJsonArray("modules")) {
            JsonObject m = e.getAsJsonObject();
            Map<String, JsonElement> defaults = new LinkedHashMap<>();
            List<SettingDef> defs = new ArrayList<>();
            for (JsonElement s : m.getAsJsonArray("settings")) {
                JsonObject so = s.getAsJsonObject();
                defaults.put(so.get("key").getAsString(), so.get("default"));
                List<String> opts = new ArrayList<>();
                if (so.has("options")) for (JsonElement o : so.getAsJsonArray("options")) opts.add(o.getAsString());
                defs.add(new SettingDef(so.get("key").getAsString(), so.get("label").getAsString(), so.get("type").getAsString(),
                        so.has("min") ? so.get("min").getAsDouble() : 0, so.has("max") ? so.get("max").getAsDouble() : 1,
                        so.has("step") ? so.get("step").getAsDouble() : 1, opts));
            }
            float dx = 0, dy = 0;
            if (m.has("defaultPos")) {
                dx = m.getAsJsonObject("defaultPos").get("x").getAsFloat();
                dy = m.getAsJsonObject("defaultPos").get("y").getAsFloat();
            }
            out.add(new ModuleMeta(m.get("id").getAsString(), m.get("name").getAsString(), m.get("category").getAsString(),
                    m.get("description").getAsString(), m.get("safety").getAsString(),
                    "implemented".equals(m.get("status").getAsString()), m.get("hud").getAsBoolean(), dx, dy, defaults, defs));
        }
        return out;
    }
}
