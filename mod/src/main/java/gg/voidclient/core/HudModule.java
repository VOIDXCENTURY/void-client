package gg.voidclient.core;

import gg.voidclient.render.Draw;
import net.minecraft.client.gui.GuiGraphics;

import java.util.List;

/** A module that draws a movable element. Position is a 0..1 fraction of the screen, so layouts survive resizes. */
public abstract class HudModule extends Module {
    public float x, y;
    private int lastW = 40, lastH = 12;
    /** Last drawn rectangle in GUI pixels, used by the HUD editor. */
    public int rectX, rectY, rectW, rectH;

    protected HudModule(ModuleMeta meta) {
        super(meta);
        x = meta.defaultX();
        y = meta.defaultY();
    }

    public record Size(int w, int h) {
        public static final Size NONE = new Size(0, 0);
    }

    public record Line(String text, int color) {}

    /** Draw at the origin; return the drawn size (used to keep the element on screen). */
    protected abstract Size draw(GuiGraphics g);

    public final void renderHud(GuiGraphics g, int screenW, int screenH) {
        float s = (float) Math.max(0.25, num("scale"));
        float px = clamp(x * screenW, 0, screenW - lastW * s);
        float py = clamp(y * screenH, 0, screenH - lastH * s);
        g.pose().pushMatrix();
        g.pose().translate(Math.round(px), Math.round(py));
        g.pose().scale(s, s);
        Size size = draw(g);
        g.pose().popMatrix();
        if (size.w() > 0) { lastW = size.w(); lastH = size.h(); }
        rectX = Math.round(px); rectY = Math.round(py);
        rectW = size.w() > 0 ? Math.round(size.w() * s) : 0; rectH = size.h() > 0 ? Math.round(size.h() * s) : 0;
    }

    private static float clamp(float v, float lo, float hi) { return Math.max(lo, Math.min(Math.max(lo, hi), v)); }

    protected int textColor() { return color("textColor"); }

    /** Standard text panel used by most HUD modules. */
    protected Size textBlock(GuiGraphics g, List<Line> lines) {
        if (lines.isEmpty()) return Size.NONE;
        int w = 0;
        for (Line l : lines) w = Math.max(w, mc.font.width(l.text()));
        w += 8;
        int h = lines.size() * 10 + 5;
        if (bool("background")) Draw.panel(g, 0, 0, w, h);
        for (int i = 0; i < lines.size(); i++) {
            g.drawString(mc.font, lines.get(i).text(), 4, 3 + i * 10, lines.get(i).color(), true);
        }
        return new Size(w, h);
    }

    protected Size text(GuiGraphics g, String s) { return textBlock(g, List.of(new Line(s, textColor()))); }
}
