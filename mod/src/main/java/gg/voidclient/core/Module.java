package gg.voidclient.core;

import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import gg.voidclient.render.Draw;
import net.minecraft.client.Minecraft;
import net.minecraft.world.entity.Entity;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * Base class for every VOID module. Modules only observe the game and draw information;
 * none of them send inputs or packets on the player's behalf.
 */
public abstract class Module {
    protected final Minecraft mc = Minecraft.getInstance();
    public final ModuleMeta meta;
    private boolean enabled;
    public int key = -1;
    private final Map<String, JsonElement> settings = new LinkedHashMap<>();

    protected Module(ModuleMeta meta) {
        this.meta = meta;
        settings.putAll(meta.defaults());
    }

    public boolean isEnabled() { return enabled; }

    public final void setEnabled(boolean on) {
        if (on == enabled) return;
        enabled = on;
        if (on) onEnable(); else onDisable();
    }

    /** Settings arrive from the desktop app; unknown keys are ignored, missing keys keep defaults. */
    public void applySettings(JsonObject incoming) {
        for (Map.Entry<String, JsonElement> e : incoming.entrySet()) {
            if (settings.containsKey(e.getKey()) && !e.getValue().isJsonNull()) settings.put(e.getKey(), e.getValue());
        }
    }

    public JsonObject settingsJson() {
        JsonObject o = new JsonObject();
        settings.forEach(o::add);
        return o;
    }

    public JsonElement get(String k) { return settings.get(k); }
    public void set(String k, JsonElement v) { if (settings.containsKey(k)) settings.put(k, v); }

    protected double num(String k) { JsonElement e = settings.get(k); return e == null ? 0 : e.getAsDouble(); }
    protected boolean bool(String k) { JsonElement e = settings.get(k); return e != null && e.getAsBoolean(); }
    protected String str(String k) { JsonElement e = settings.get(k); return e == null ? "" : e.getAsString(); }
    protected int color(String k) { return Draw.parseColor(str(k), 0xFFFFFFFF); }

    // ---- lifecycle hooks (all on the render thread) ----
    public void onEnable() {}
    public void onDisable() {}
    public void onTick() {}
    public void onAttack(Entity target, CombatTracker.Hit hit) {}
    public void onHurt() {}
    public void onWorldChange() {}
}
