package gg.voidclient.render;

import net.minecraft.client.gui.GuiGraphics;

public final class Draw {
    private Draw() {}

    public static final int GOOD = 0xFF34D399;
    public static final int BAD = 0xFFF43F5E;
    public static final int WARN = 0xFFFBBF24;
    public static final int MUTED = 0xFF9C95A8;
    public static final int PANEL = 0x8C0A080E;

    /** "#RRGGBB" -> opaque ARGB. Colors without alpha are invisible since 1.21.6, so alpha is always set. */
    public static int parseColor(String hex, int fallback) {
        if (hex == null || !hex.matches("#[0-9a-fA-F]{6}")) return fallback;
        return 0xFF000000 | Integer.parseInt(hex.substring(1), 16);
    }

    public static int withAlpha(int argb, float alpha) {
        int a = Math.max(0, Math.min(255, Math.round(((argb >>> 24) & 0xFF) * alpha)));
        return (a << 24) | (argb & 0x00FFFFFF);
    }

    /** Panel with 1px rounded corners (corner pixels left out). */
    public static void panel(GuiGraphics g, int x, int y, int w, int h) { panel(g, x, y, w, h, PANEL); }

    public static void panel(GuiGraphics g, int x, int y, int w, int h, int color) {
        g.fill(x + 1, y, x + w - 1, y + h, color);
        g.fill(x, y + 1, x + 1, y + h - 1, color);
        g.fill(x + w - 1, y + 1, x + w, y + h - 1, color);
    }

    /** Fade-out alpha for transient feedback: 1 while fresh, then linear to 0 over the last 30%. */
    public static float fade(long since, long durationMs) {
        long age = System.currentTimeMillis() - since;
        if (age >= durationMs) return 0;
        float t = age / (float) durationMs;
        return t < 0.7f ? 1f : 1f - (t - 0.7f) / 0.3f;
    }
}
