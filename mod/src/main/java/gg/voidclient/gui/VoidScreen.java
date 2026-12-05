package gg.voidclient.gui;

import com.google.gson.JsonPrimitive;
import gg.voidclient.VoidClient;
import gg.voidclient.core.HudModule;
import gg.voidclient.core.Module;
import gg.voidclient.core.ModuleManager;
import gg.voidclient.core.ModuleMeta;
import gg.voidclient.render.Draw;
import net.minecraft.client.gui.GuiGraphics;
import net.minecraft.client.gui.screens.Screen;
import net.minecraft.client.input.CharacterEvent;
import net.minecraft.client.input.KeyEvent;
import net.minecraft.client.input.MouseButtonEvent;
import net.minecraft.network.chat.Component;
import net.minecraft.util.FormattedCharSequence;
import org.lwjgl.glfw.GLFW;

import java.util.*;
import java.util.function.DoubleConsumer;
import java.util.function.IntConsumer;

/**
 * The in-game VOID menu (Right Shift). Immediate-mode: every frame draws the UI and records clickable regions,
 * and mouse input is matched against the regions from the last frame.
 */
public class VoidScreen extends Screen {
    // palette
    private static final int BG = 0xF20E0C12, SIDE = 0xF209080C, LINE = 0xFF241F2C, ROW_HOVER = 0x14FFFFFF,
            TEXT = 0xFFEDE9F6, MUTED = 0xFF8C8499, FAINT = 0xFF5B5466, SW_OFF = 0xFF2A2532;
    private static final int[] COLOR_PRESETS = { 0xA855F7, 0x7C3AED, 0xC026D3, 0xB4234A, 0xE11D48, 0xF97316, 0xFBBF24, 0x22D3EE, 0x34D399, 0xE9E4F5, 0xFFFFFF };

    private static String lastCategory = "combat";
    private static String lastSelected = null;

    private final ModuleManager mm = VoidClient.modules();
    private final Map<String, Float> switchAnim = new HashMap<>();
    private final List<Region> regions = new ArrayList<>();
    private Region dragging;
    private String category = lastCategory;
    private String selected = lastSelected;
    private String query = "";
    private boolean searchFocused;
    private String listeningKey;          // module id waiting for a keybind
    private boolean swallowChar;          // the key just captured as a bind must not also start a search
    private double listScroll, listScrollTarget, setScroll, setScrollTarget;
    private float catAnimY = -1;
    private long openedAt;
    private long closingAt = -1;

    private record Region(int x, int y, int w, int h, IntConsumer click, DoubleConsumer drag) {
        boolean in(double mx, double my) { return mx >= x && mx < x + w && my >= y && my < y + h; }
    }

    public VoidScreen() { super(Component.literal("VOID Client")); }

    @Override protected void init() { if (openedAt == 0) openedAt = System.currentTimeMillis(); }
    @Override public boolean isPauseScreen() { return false; }

    @Override
    public void renderBackground(GuiGraphics g, int mouseX, int mouseY, float partialTick) {
        g.fill(0, 0, width, height, Draw.withAlpha(0x99000000, anim()));
    }

    // ------------------------------------------------------------ animation helpers
    private float anim() {
        long now = System.currentTimeMillis();
        float t = closingAt >= 0 ? 1f - Math.min(1f, (now - closingAt) / 140f) : Math.min(1f, (now - openedAt) / 220f);
        return 1f - (float) Math.pow(1f - t, 3);
    }

    private int a(int color) { return Draw.withAlpha(color, anim()); }
    private int accent() { return mm.accent | 0xFF000000; }

    @Override
    public void onClose() {
        if (closingAt < 0) closingAt = System.currentTimeMillis();
    }

    // ------------------------------------------------------------ render
    @Override
    public void render(GuiGraphics g, int mx, int my, float pt) {
        if (closingAt >= 0 && System.currentTimeMillis() - closingAt > 150) {
            lastCategory = category; lastSelected = selected;
            minecraft.setScreen(null);
            return;
        }
        super.render(g, mx, my, pt);
        regions.clear();
        listScroll += (listScrollTarget - listScroll) * 0.35;
        setScroll += (setScrollTarget - setScroll) * 0.35;

        int W = Math.min(width - 16, 480), H = Math.min(height - 16, 300);
        int x0 = (width - W) / 2, y0 = (height - H) / 2 + Math.round((1 - anim()) * 10);
        int sideW = 104, listW = Math.min(160, (W - sideW) / 2);

        // panel + glow line
        Draw.panel(g, x0, y0, W, H, a(BG));
        g.fill(x0, y0, x0 + sideW, y0 + H, a(SIDE));
        g.fill(x0 + sideW, y0, x0 + sideW + 1, y0 + H, a(LINE));
        g.fill(x0 + sideW + listW, y0 + 26, x0 + sideW + listW + 1, y0 + H, a(LINE));
        g.fill(x0 + sideW, y0 + 26, x0 + W, y0 + 27, a(LINE));
        g.fill(x0 + 1, y0, x0 + W - 1, y0 + 1, a(Draw.withAlpha(accent(), 0.8f)));

        drawSidebar(g, mx, my, x0, y0, sideW, H);
        drawHeader(g, mx, my, x0 + sideW, y0, W - sideW);
        List<ModuleMeta> mods = visibleModules();
        drawList(g, mx, my, mods, x0 + sideW, y0 + 27, listW, H - 27);
        drawSettings(g, mx, my, x0 + sideW + listW + 1, y0 + 27, W - sideW - listW - 1, H - 27);
    }

    private void drawSidebar(GuiGraphics g, int mx, int my, int x, int y, int w, int h) {
        // logo: ring + V
        int cx = x + 15, cy = y + 13;
        Draw.panel(g, cx - 7, cy - 7, 14, 14, a(accent()));
        Draw.panel(g, cx - 5, cy - 5, 10, 10, a(0xFF000000));
        g.drawString(font, "V", cx - 2, cy - 3, a(TEXT), false);
        g.drawString(font, "VOID", x + 27, y + 6, a(TEXT), false);
        g.drawString(font, "CLIENT", x + 27, y + 15, a(FAINT), false);

        int rowH = Math.max(12, Math.min(15, (h - 62) / mm.categories.size()));
        int ry = y + 32;
        int targetY = ry;
        for (ModuleMeta.Category c : mm.categories) {
            if (c.id().equals(category) && query.isEmpty()) targetY = ry;
            ry += rowH;
        }
        if (catAnimY < 0) catAnimY = targetY;
        catAnimY += (targetY - catAnimY) * 0.3f;
        if (query.isEmpty()) {
            g.fill(x + 4, Math.round(catAnimY), x + w - 4, Math.round(catAnimY) + rowH - 1, a(Draw.withAlpha(accent(), 0.22f)));
            g.fill(x + 4, Math.round(catAnimY) + 2, x + 6, Math.round(catAnimY) + rowH - 3, a(accent()));
        }
        ry = y + 32;
        for (ModuleMeta.Category c : mm.categories) {
            boolean active = c.id().equals(category) && query.isEmpty();
            boolean hover = in(mx, my, x + 4, ry, w - 8, rowH);
            if (hover && !active) g.fill(x + 4, ry, x + w - 4, ry + rowH - 1, a(ROW_HOVER));
            g.drawString(font, c.name(), x + 11, ry + (rowH - 8) / 2, a(active ? TEXT : hover ? TEXT : MUTED), false);
            long on = mm.all().stream().filter(m -> m.meta.category().equals(c.id()) && m.isEnabled()).count();
            if (on > 0) {
                String n = String.valueOf(on);
                g.drawString(font, n, x + w - 9 - font.width(n), ry + (rowH - 8) / 2, a(active ? accent() : FAINT), false);
            }
            String id = c.id();
            regions.add(new Region(x + 4, ry, w - 8, rowH, b -> { category = id; query = ""; listScrollTarget = 0; selected = null; }, null));
            ry += rowH;
        }
        // HUD editor button
        int by = y + h - 22;
        boolean hov = in(mx, my, x + 6, by, w - 12, 16);
        Draw.panel(g, x + 6, by, w - 12, 16, a(hov ? Draw.withAlpha(accent(), 0.35f) : 0xFF1A1720));
        String label = "Edit HUD";
        g.drawString(font, label, x + (w - font.width(label)) / 2, by + 4, a(TEXT), false);
        regions.add(new Region(x + 6, by, w - 12, 16, b -> minecraft.setScreen(new HudEditScreen(this)), null));
    }

    private void drawHeader(GuiGraphics g, int mx, int my, int x, int y, int w) {
        String title = query.isEmpty() ? mm.categories.stream().filter(c -> c.id().equals(category)).findFirst().map(ModuleMeta.Category::name).orElse("") : "Search";
        g.drawString(font, title, x + 10, y + 9, a(TEXT), false);
        // search box
        int sw = Math.min(140, w / 2), sx = x + w - sw - 8, sy = y + 5;
        Draw.panel(g, sx, sy, sw, 16, a(searchFocused ? Draw.withAlpha(accent(), 0.25f) : 0xFF16141B));
        String shown = query.isEmpty() && !searchFocused ? "Search modules..." : query + (searchFocused && (System.currentTimeMillis() / 500) % 2 == 0 ? "_" : "");
        g.drawString(font, shown, sx + 6, sy + 4, a(query.isEmpty() && !searchFocused ? FAINT : TEXT), false);
        regions.add(new Region(sx, sy, sw, 16, b -> searchFocused = true, null));
    }

    private List<ModuleMeta> visibleModules() {
        List<ModuleMeta> out = new ArrayList<>();
        String q = query.toLowerCase(Locale.ROOT);
        for (ModuleMeta m : mm.registry) {
            if (q.isEmpty() ? m.category().equals(category) : m.name().toLowerCase(Locale.ROOT).contains(q)) out.add(m);
        }
        out.sort(Comparator.comparing((ModuleMeta m) -> !m.implemented()).thenComparing(ModuleMeta::name));
        return out;
    }

    private void drawList(GuiGraphics g, int mx, int my, List<ModuleMeta> mods, int x, int y, int w, int h) {
        int rowH = 20;
        int content = mods.size() * rowH + 8;
        listScrollTarget = Math.max(0, Math.min(listScrollTarget, Math.max(0, content - h)));
        if (selected == null && !mods.isEmpty()) selected = mods.get(0).id();
        g.enableScissor(x + 1, y, x + w, y + h);
        int ry = y + 4 - (int) Math.round(listScroll);
        for (ModuleMeta meta : mods) {
            boolean visible = ry + rowH > y && ry < y + h;
            if (visible) {
                Module m = mm.get(meta.id());
                boolean sel = meta.id().equals(selected);
                boolean hover = in(mx, my, x + 4, ry, w - 8, rowH - 2) && my >= y && my < y + h;
                if (sel) Draw.panel(g, x + 4, ry, w - 8, rowH - 2, a(0xFF1C1823));
                else if (hover) Draw.panel(g, x + 4, ry, w - 8, rowH - 2, a(ROW_HOVER));
                int nameColor = !meta.implemented() ? FAINT : (m != null && m.isEnabled()) ? TEXT : MUTED;
                String name = font.plainSubstrByWidth(meta.name(), w - 46);
                if (m != null && m.isEnabled()) g.fill(x + 9, ry + 8, x + 11, ry + 10, a(accent()));
                g.drawString(font, name, x + 14, ry + 5, a(nameColor), false);
                if (meta.implemented() && m != null) {
                    drawSwitch(g, x + w - 28, ry + 5, meta.id(), m.isEnabled());
                    regions.add(new Region(x + w - 30, ry + 2, 24, rowH - 4, b -> toggle(m), null));
                } else {
                    g.drawString(font, "soon", x + w - 10 - font.width("soon"), ry + 5, a(FAINT), false);
                }
                String id = meta.id();
                regions.add(new Region(x + 4, ry, w - 36, rowH - 2, b -> {
                    if (b == 1 && m != null) toggle(m); else { selected = id; setScrollTarget = 0; }
                }, null));
            }
            ry += rowH;
        }
        if (mods.isEmpty()) g.drawString(font, "No modules match", x + 12, y + 12, a(MUTED), false);
        g.disableScissor();
        // clip regions from rows that are scrolled out of view
        regions.removeIf(r -> r.x() >= x && r.x() < x + w && (r.y() + r.h() <= y || r.y() >= y + h));
    }

    private void drawSettings(GuiGraphics g, int mx, int my, int x, int y, int w, int h) {
        ModuleMeta meta = selected == null ? null : mm.registry.stream().filter(m -> m.id().equals(selected)).findFirst().orElse(null);
        if (meta == null) return;
        Module m = mm.get(meta.id());
        int pad = 10, cw = w - pad * 2;
        g.enableScissor(x, y, x + w, y + h);
        int cy = y + 8 - (int) Math.round(setScroll);
        int startY = cy;

        String kicker = mm.categories.stream().filter(c -> c.id().equals(meta.category())).findFirst().map(c -> c.name().toUpperCase(Locale.ROOT)).orElse("");
        g.drawString(font, kicker, x + pad, cy, a(FAINT), false);
        cy += 11;
        g.drawString(font, meta.name(), x + pad, cy, a(TEXT), false);
        if (m != null) {
            drawSwitch(g, x + w - pad - 20, cy - 1, meta.id(), m.isEnabled());
            regions.add(new Region(x + w - pad - 22, cy - 3, 24, 13, b -> toggle(m), null));
        }
        cy += 13;
        String desc = meta.implemented() ? meta.description() : "Planned module. Coming in a later build.";
        for (FormattedCharSequence line : font.split(Component.literal(desc), cw)) {
            g.drawString(font, line, x + pad, cy, a(MUTED), false);
            cy += 10;
        }
        if (meta.singleplayerOnly()) { g.drawString(font, "Singleplayer only - paused on servers", x + pad, cy + 2, a(0xFF60A5FA), false); cy += 12; }
        if ("check-server".equals(meta.safety())) { g.drawString(font, "Check server rules before using", x + pad, cy + 2, a(Draw.WARN), false); cy += 12; }
        cy += 6;

        if (m != null) {
            // keybind
            g.fill(x + pad, cy, x + w - pad, cy + 1, a(LINE));
            cy += 5;
            g.drawString(font, "Keybind", x + pad, cy + 4, a(TEXT), false);
            String kl = meta.id().equals(listeningKey) ? "Press a key..." : keyName(m.key);
            int kw = font.width(kl) + 12;
            Draw.panel(g, x + w - pad - kw, cy, kw, 15, a(meta.id().equals(listeningKey) ? Draw.withAlpha(accent(), 0.35f) : 0xFF1C1823));
            g.drawString(font, kl, x + w - pad - kw + 6, cy + 4, a(TEXT), false);
            regions.add(new Region(x + w - pad - kw, cy, kw, 15, b -> listeningKey = meta.id(), null));
            cy += 20;

            for (ModuleMeta.SettingDef s : meta.settings()) {
                g.fill(x + pad, cy, x + w - pad, cy + 1, a(0x0AFFFFFF));
                cy += 5;
                switch (s.type()) {
                    case "toggle" -> {
                        boolean v = m.get(s.key()).getAsBoolean();
                        g.drawString(font, s.label(), x + pad, cy + 3, a(TEXT), false);
                        drawSwitch(g, x + w - pad - 20, cy + 2, meta.id() + ":" + s.key(), v);
                        regions.add(new Region(x + pad, cy, cw, 14, b -> { m.set(s.key(), new JsonPrimitive(!v)); mm.changed(); }, null));
                        cy += 18;
                    }
                    case "slider" -> {
                        double v = m.get(s.key()).getAsDouble();
                        String val = s.step() < 1 ? String.format("%.2f", v) : String.valueOf(Math.round(v));
                        g.drawString(font, s.label(), x + pad, cy + 1, a(TEXT), false);
                        g.drawString(font, val, x + w - pad - font.width(val), cy + 1, a(accent()), false);
                        int ty = cy + 14, tw = cw;
                        float f = (float) ((v - s.min()) / (s.max() - s.min()));
                        g.fill(x + pad, ty, x + pad + tw, ty + 3, a(SW_OFF));
                        g.fill(x + pad, ty, x + pad + Math.round(tw * f), ty + 3, a(accent()));
                        int kx = x + pad + Math.round(tw * f);
                        Draw.panel(g, kx - 3, ty - 2, 7, 7, a(TEXT));
                        regions.add(new Region(x + pad, ty - 5, tw, 13, null, frac -> {
                            double raw = s.min() + frac * (s.max() - s.min());
                            double snapped = Math.round(raw / s.step()) * s.step();
                            snapped = Math.max(s.min(), Math.min(s.max(), Math.round(snapped * 1000) / 1000.0));
                            m.set(s.key(), new JsonPrimitive(snapped));
                        }));
                        cy += 24;
                    }
                    case "mode" -> {
                        String v = m.get(s.key()).getAsString();
                        g.drawString(font, s.label(), x + pad, cy + 4, a(TEXT), false);
                        String shown = "< " + v + " >";
                        int bw = Math.max(60, font.width(shown) + 12);
                        Draw.panel(g, x + w - pad - bw, cy, bw, 15, a(0xFF1C1823));
                        g.drawString(font, shown, x + w - pad - bw + (bw - font.width(shown)) / 2, cy + 4, a(TEXT), false);
                        regions.add(new Region(x + w - pad - bw, cy, bw, 15, b -> {
                            int i = s.options().indexOf(v);
                            int next = Math.floorMod(i + (b == 1 ? -1 : 1), s.options().size());
                            m.set(s.key(), new JsonPrimitive(s.options().get(next)));
                            mm.changed();
                        }, null));
                        cy += 20;
                    }
                    case "color" -> {
                        int v = Draw.parseColor(m.get(s.key()).getAsString(), 0xFFFFFFFF);
                        g.drawString(font, s.label(), x + pad, cy + 4, a(TEXT), false);
                        Draw.panel(g, x + w - pad - 22, cy, 22, 15, a(0xFF1C1823));
                        g.fill(x + w - pad - 19, cy + 3, x + w - pad - 3, cy + 12, a(v));
                        regions.add(new Region(x + w - pad - 22, cy, 22, 15, b -> {
                            int idx = 0;
                            for (int i = 0; i < COLOR_PRESETS.length; i++) if ((COLOR_PRESETS[i] | 0xFF000000) == v) idx = i;
                            idx = Math.floorMod(idx + (b == 1 ? -1 : 1), COLOR_PRESETS.length);
                            m.set(s.key(), new JsonPrimitive(String.format("#%06X", COLOR_PRESETS[idx])));
                            mm.changed();
                        }, null));
                        cy += 20;
                    }
                    default -> {}
                }
            }
            if (m instanceof HudModule) {
                cy += 4;
                boolean hov = in(mx, my, x + pad, cy, cw, 16);
                Draw.panel(g, x + pad, cy, cw, 16, a(hov ? Draw.withAlpha(accent(), 0.35f) : 0xFF1C1823));
                String t = "Move on screen";
                g.drawString(font, t, x + pad + (cw - font.width(t)) / 2, cy + 4, a(TEXT), false);
                regions.add(new Region(x + pad, cy, cw, 16, b -> minecraft.setScreen(new HudEditScreen(this)), null));
                cy += 22;
            }
        }
        g.disableScissor();
        int content = cy - startY + 8;
        setScrollTarget = Math.max(0, Math.min(setScrollTarget, Math.max(0, content - h)));
        regions.removeIf(r -> r.x() >= x && (r.y() + r.h() <= y || r.y() >= y + h));
        if (content > h) { // scrollbar
            int bh = Math.max(16, h * h / content);
            int by = y + (int) ((h - bh) * (setScroll / Math.max(1, content - h)));
            g.fill(x + w - 3, by, x + w - 1, by + bh, a(0x33FFFFFF));
        }
    }

    private void drawSwitch(GuiGraphics g, int x, int y, String key, boolean on) {
        float t = switchAnim.getOrDefault(key, on ? 1f : 0f);
        t += ((on ? 1f : 0f) - t) * 0.3f;
        switchAnim.put(key, t);
        int track = blend(SW_OFF, accent(), t);
        Draw.panel(g, x, y, 20, 9, a(track));
        int kx = x + 1 + Math.round(11 * t);
        g.fill(kx, y + 1, kx + 7, y + 8, a(blend(0xFF9C95A8, 0xFFFFFFFF, t)));
    }

    private static int blend(int c1, int c2, float t) {
        int r = Math.round(((c1 >> 16) & 255) + (((c2 >> 16) & 255) - ((c1 >> 16) & 255)) * t);
        int gr = Math.round(((c1 >> 8) & 255) + (((c2 >> 8) & 255) - ((c1 >> 8) & 255)) * t);
        int b = Math.round((c1 & 255) + ((c2 & 255) - (c1 & 255)) * t);
        return 0xFF000000 | (r << 16) | (gr << 8) | b;
    }

    private static boolean in(double mx, double my, int x, int y, int w, int h) { return mx >= x && mx < x + w && my >= y && my < y + h; }

    private void toggle(Module m) {
        m.setEnabled(!m.isEnabled());
        mm.changed();
    }

    static String keyName(int key) {
        if (key < 0) return "None";
        String n = GLFW.glfwGetKeyName(key, 0);
        if (n != null) return n.toUpperCase(Locale.ROOT);
        return switch (key) {
            case GLFW.GLFW_KEY_RIGHT_SHIFT -> "R-Shift"; case GLFW.GLFW_KEY_LEFT_SHIFT -> "L-Shift";
            case GLFW.GLFW_KEY_RIGHT_CONTROL -> "R-Ctrl"; case GLFW.GLFW_KEY_LEFT_CONTROL -> "L-Ctrl";
            case GLFW.GLFW_KEY_RIGHT_ALT -> "R-Alt"; case GLFW.GLFW_KEY_LEFT_ALT -> "L-Alt";
            case GLFW.GLFW_KEY_TAB -> "Tab"; case GLFW.GLFW_KEY_CAPS_LOCK -> "Caps";
            case GLFW.GLFW_KEY_INSERT -> "Insert"; case GLFW.GLFW_KEY_DELETE -> "Delete"; case GLFW.GLFW_KEY_HOME -> "Home";
            case GLFW.GLFW_KEY_END -> "End"; case GLFW.GLFW_KEY_PAGE_UP -> "PgUp"; case GLFW.GLFW_KEY_PAGE_DOWN -> "PgDn";
            case GLFW.GLFW_KEY_UP -> "Up"; case GLFW.GLFW_KEY_DOWN -> "Down"; case GLFW.GLFW_KEY_LEFT -> "Left"; case GLFW.GLFW_KEY_RIGHT -> "Right";
            case GLFW.GLFW_KEY_SPACE -> "Space";
            default -> key >= GLFW.GLFW_KEY_F1 && key <= GLFW.GLFW_KEY_F25 ? "F" + (key - GLFW.GLFW_KEY_F1 + 1) : "Key " + key;
        };
    }

    // ------------------------------------------------------------ input
    @Override
    public boolean mouseClicked(MouseButtonEvent event, boolean doubleClick) {
        double mx = event.x(), my = event.y();
        int button = event.button();
        searchFocused = false;
        for (int i = regions.size() - 1; i >= 0; i--) {
            Region r = regions.get(i);
            if (!r.in(mx, my)) continue;
            if (r.drag() != null) {
                dragging = r;
                r.drag().accept(Math.max(0, Math.min(1, (mx - r.x()) / r.w())));
            } else if (r.click() != null) {
                r.click().accept(button);
            }
            return true;
        }
        return super.mouseClicked(event, doubleClick);
    }

    @Override
    public boolean mouseDragged(MouseButtonEvent event, double dx, double dy) {
        if (dragging != null) {
            dragging.drag().accept(Math.max(0, Math.min(1, (event.x() - dragging.x()) / dragging.w())));
            return true;
        }
        return super.mouseDragged(event, dx, dy);
    }

    @Override
    public boolean mouseReleased(MouseButtonEvent event) {
        if (dragging != null) { dragging = null; mm.changed(); return true; }
        return super.mouseReleased(event);
    }

    @Override
    public boolean mouseScrolled(double mx, double my, double sx, double sy) {
        int W = Math.min(width - 16, 480);
        int x0 = (width - W) / 2, sideW = 104, listW = Math.min(160, (W - sideW) / 2);
        if (mx < x0 + sideW + listW) listScrollTarget -= sy * 24; else setScrollTarget -= sy * 24;
        return true;
    }

    @Override
    public boolean keyPressed(KeyEvent event) {
        int key = event.key();
        if (listeningKey != null) {
            Module m = mm.get(listeningKey);
            if (m != null && key != GLFW.GLFW_KEY_ESCAPE) {
                m.key = (key == GLFW.GLFW_KEY_BACKSPACE || key == GLFW.GLFW_KEY_DELETE) ? -1 : key;
                mm.changed();
            }
            listeningKey = null;
            swallowChar = true;
            return true;
        }
        swallowChar = false;
        if (searchFocused) {
            if (key == GLFW.GLFW_KEY_BACKSPACE && !query.isEmpty()) { query = query.substring(0, query.length() - 1); return true; }
            if (key == GLFW.GLFW_KEY_ESCAPE || key == GLFW.GLFW_KEY_ENTER) { searchFocused = false; return true; }
            return true;
        }
        if (VoidClient.menuKey.matches(event)) { onClose(); return true; }
        if (key == GLFW.GLFW_KEY_F && event.hasControlDown()) { searchFocused = true; return true; }
        return super.keyPressed(event);
    }

    @Override
    public boolean charTyped(CharacterEvent event) {
        if (swallowChar) { swallowChar = false; return true; }
        if (!searchFocused) {
            // start searching just by typing
            if (listeningKey != null) return false;
            searchFocused = true;
        }
        String s = new String(Character.toChars(event.codepoint()));
        if (query.length() < 24 && !s.isBlank() || (s.equals(" ") && !query.isEmpty())) { query += s; listScrollTarget = 0; selected = null; }
        return true;
    }
}
