package gg.voidclient.core;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import gg.voidclient.VoidClient;
import gg.voidclient.compat.Compat;
import gg.voidclient.modules.combat.*;
import gg.voidclient.modules.crystal.CrystalCounter;
import gg.voidclient.modules.crystal.TotemCounter;
import gg.voidclient.modules.hud.*;
import gg.voidclient.modules.mace.MaceFallDisplay;
import gg.voidclient.modules.survival.DurabilityWarning;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.GuiGraphics;
import net.minecraft.network.chat.Component;
import net.minecraft.world.entity.Entity;

import java.util.*;
import java.util.function.Function;

public final class ModuleManager {
    /** Registry id -> implementation. Ids must match shared/modules.json. */
    private static final Map<String, Function<ModuleMeta, Module>> IMPL = Map.ofEntries(
            Map.entry("wtap_trainer", m -> new TapTrainer(m, TapTrainer.Kind.W)),
            Map.entry("stap_trainer", m -> new TapTrainer(m, TapTrainer.Kind.S)),
            Map.entry("sprint_reset", SprintResetIndicator::new),
            Map.entry("jump_reset", JumpResetTrainer::new),
            Map.entry("hit_timing", HitTimingTrainer::new),
            Map.entry("combo_counter", ComboCounter::new),
            Map.entry("cps_counter", CpsCounter::new),
            Map.entry("reach_display", ReachDisplay::new),
            Map.entry("keystrokes", Keystrokes::new),
            Map.entry("combat_stats", CombatStats::new),
            Map.entry("crosshair", CustomCrosshair::new),
            Map.entry("totem_counter", TotemCounter::new),
            Map.entry("crystal_counter", CrystalCounter::new),
            Map.entry("mace_fall", MaceFallDisplay::new),
            Map.entry("coordinates", CoordinatesHud::new),
            Map.entry("direction", DirectionHud::new),
            Map.entry("armor_hud", ArmorHud::new),
            Map.entry("potion_hud", PotionHud::new),
            Map.entry("fps_display", FpsDisplay::new),
            Map.entry("ping_display", PingDisplay::new),
            Map.entry("clock", ClockDisplay::new),
            Map.entry("durability_warn", DurabilityWarning::new)
    );

    private final Minecraft mc = Minecraft.getInstance();
    private final Map<String, Module> modules = new LinkedHashMap<>();
    private final Map<Integer, Boolean> keyWasDown = new HashMap<>();
    private final Set<String> blockedNotified = new HashSet<>();
    private Object lastLevel;

    public final List<ModuleMeta> registry = ModuleMeta.loadRegistry();
    public final List<ModuleMeta.Category> categories = ModuleMeta.loadCategories();
    public int accent = 0xFFA855F7;
    public boolean streamerEnabled, streamerHideCoords;
    public final Set<String> streamerHidden = new HashSet<>();

    public ModuleManager() {
        for (ModuleMeta meta : registry) {
            if (!meta.implemented()) continue;
            Function<ModuleMeta, Module> f = IMPL.get(meta.id());
            if (f == null) { VoidClient.LOG.warn("VOID: no implementation for {}", meta.id()); continue; }
            modules.put(meta.id(), f.apply(meta));
        }
        VoidClient.LOG.info("VOID: {} modules loaded", modules.size());
    }

    public Collection<Module> all() { return modules.values(); }
    public Module get(String id) { return modules.get(id); }

    /** Practice tools only run in singleplayer worlds. */
    public boolean canRun(Module m) {
        return m.isEnabled() && (!m.meta.singleplayerOnly() || mc.hasSingleplayerServer());
    }

    // ------------------------------------------------------------- state sync
    /** Full state from the desktop app (or from disk on startup). */
    public void applyState(JsonObject state) {
        JsonObject mods = state.has("modules") ? state.getAsJsonObject("modules") : new JsonObject();
        for (Map.Entry<String, JsonElement> e : mods.entrySet()) {
            Module m = modules.get(e.getKey());
            if (m == null || !e.getValue().isJsonObject()) continue;
            JsonObject o = e.getValue().getAsJsonObject();
            if (o.has("settings")) m.applySettings(o.getAsJsonObject("settings"));
            if (o.has("key")) m.key = o.get("key").getAsInt();
            if (m instanceof HudModule h && o.has("x") && o.has("y")) {
                h.x = clamp01(o.get("x").getAsFloat());
                h.y = clamp01(o.get("y").getAsFloat());
            }
            if (o.has("enabled")) m.setEnabled(o.get("enabled").getAsBoolean());
        }
        if (state.has("ui") && state.getAsJsonObject("ui").has("accent")) {
            accent = gg.voidclient.render.Draw.parseColor(state.getAsJsonObject("ui").get("accent").getAsString(), accent);
        }
        if (state.has("streamer")) {
            JsonObject s = state.getAsJsonObject("streamer");
            streamerEnabled = s.has("enabled") && s.get("enabled").getAsBoolean();
            streamerHideCoords = s.has("hideCoords") && s.get("hideCoords").getAsBoolean();
            streamerHidden.clear();
            if (s.has("hidden")) for (JsonElement id : s.getAsJsonArray("hidden")) streamerHidden.add(id.getAsString());
        }
    }

    public JsonObject toState() {
        JsonObject mods = new JsonObject();
        for (Module m : modules.values()) {
            JsonObject o = new JsonObject();
            o.addProperty("enabled", m.isEnabled());
            o.addProperty("key", m.key);
            o.add("settings", m.settingsJson());
            if (m instanceof HudModule h) { o.addProperty("x", h.x); o.addProperty("y", h.y); }
            mods.add(m.meta.id(), o);
        }
        JsonObject streamer = new JsonObject();
        streamer.addProperty("enabled", streamerEnabled);
        streamer.addProperty("hideCoords", streamerHideCoords);
        JsonArray hidden = new JsonArray();
        streamerHidden.forEach(hidden::add);
        streamer.add("hidden", hidden);
        JsonObject state = new JsonObject();
        JsonObject ui = new JsonObject();
        ui.addProperty("accent", String.format("#%06X", accent & 0xFFFFFF));
        state.add("ui", ui);
        state.add("modules", mods);
        state.add("streamer", streamer);
        return state;
    }

    // ------------------------------------------------------------- events
    public void tick() {
        if (mc.player == null) return;
        if (mc.level != lastLevel) {
            lastLevel = mc.level;
            for (Module m : modules.values()) m.onWorldChange();
        }
        handleKeybinds();
        boolean hurt = CombatTracker.INSTANCE.onTick();
        for (Module m : modules.values()) {
            if (m.isEnabled() && m.meta.singleplayerOnly() && !mc.hasSingleplayerServer() && blockedNotified.add(m.meta.id())) {
                VoidClient.bridge().send("blocked", o -> o.addProperty("id", m.meta.id()));
            }
            if (!canRun(m)) continue;
            if (hurt) m.onHurt();
            m.onTick();
        }
        if (mc.hasSingleplayerServer()) blockedNotified.clear();
    }

    public void attack(Entity target) {
        CombatTracker.Hit hit = CombatTracker.INSTANCE.onAttack(target);
        for (Module m : modules.values()) if (canRun(m)) m.onAttack(target, hit);
    }

    public void renderHud(GuiGraphics g) {
        if (mc.player == null || mc.options.hideGui) return;
        CombatTracker.INSTANCE.sampleInput();
        int w = g.guiWidth(), h = g.guiHeight();
        for (Module m : modules.values()) {
            if (!(m instanceof HudModule hud) || !canRun(m)) continue;
            if (streamerEnabled && streamerHidden.contains(m.meta.id())) continue;
            hud.renderHud(g, w, h);
        }
    }

    /** Called after the in-game menu changes something: save and tell the desktop app. */
    public void changed() {
        VoidClient.config().saveSoon();
        JsonObject state = toState();
        VoidClient.bridge().send("state", o -> o.add("state", state));
    }

    private void handleKeybinds() {
        boolean typing = mc.screen != null;
        for (Module m : modules.values()) {
            if (m.key < 0) continue;
            boolean down = !typing && Compat.isKeyDown(m.key);
            boolean was = keyWasDown.getOrDefault(m.key, false);
            if (down && !was) {
                m.setEnabled(!m.isEnabled());
                mc.gui.setOverlayMessage(Component.literal(m.meta.name() + (m.isEnabled() ? " §aenabled" : " §7disabled")), false);
                VoidClient.bridge().send("toggle", o -> { o.addProperty("id", m.meta.id()); o.addProperty("enabled", m.isEnabled()); });
                VoidClient.config().saveSoon();
            }
        }
        // update edge state once per key code (several modules may share a key)
        keyWasDown.clear();
        for (Module m : modules.values()) if (m.key >= 0) keyWasDown.put(m.key, !typing && Compat.isKeyDown(m.key));
    }

    private static float clamp01(float v) { return Math.max(0f, Math.min(1f, v)); }
}
