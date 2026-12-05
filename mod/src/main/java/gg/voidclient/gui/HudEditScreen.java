package gg.voidclient.gui;

import gg.voidclient.VoidClient;
import gg.voidclient.core.HudModule;
import gg.voidclient.core.Module;
import gg.voidclient.render.Draw;
import net.minecraft.client.gui.GuiGraphics;
import net.minecraft.client.gui.screens.Screen;
import net.minecraft.client.input.KeyEvent;
import net.minecraft.client.input.MouseButtonEvent;
import net.minecraft.network.chat.Component;

/** Drag enabled HUD elements around. Positions are stored as screen fractions. */
public class HudEditScreen extends Screen {
    private final Screen parent;
    private HudModule dragging;
    private double offX, offY;

    public HudEditScreen(Screen parent) {
        super(Component.literal("VOID HUD Editor"));
        this.parent = parent;
    }

    @Override public boolean isPauseScreen() { return false; }

    @Override
    public void renderBackground(GuiGraphics g, int mouseX, int mouseY, float partialTick) {
        g.fill(0, 0, width, height, 0x33000000);
        // centre guides
        g.fill(width / 2, 0, width / 2 + 1, height, 0x22FFFFFF);
        g.fill(0, height / 2, width, height / 2 + 1, 0x22FFFFFF);
    }

    @Override
    public void render(GuiGraphics g, int mx, int my, float pt) {
        super.render(g, mx, my, pt);
        int accent = VoidClient.modules().accent | 0xFF000000;
        for (Module m : VoidClient.modules().all()) {
            if (!(m instanceof HudModule h) || !VoidClient.modules().canRun(m) || h.rectW <= 0) continue;
            boolean hot = h == dragging || (mx >= h.rectX && mx < h.rectX + h.rectW && my >= h.rectY && my < h.rectY + h.rectH);
            int c = hot ? accent : 0x88FFFFFF;
            g.fill(h.rectX - 1, h.rectY - 1, h.rectX + h.rectW + 1, h.rectY, c);
            g.fill(h.rectX - 1, h.rectY + h.rectH, h.rectX + h.rectW + 1, h.rectY + h.rectH + 1, c);
            g.fill(h.rectX - 1, h.rectY, h.rectX, h.rectY + h.rectH, c);
            g.fill(h.rectX + h.rectW, h.rectY, h.rectX + h.rectW + 1, h.rectY + h.rectH, c);
            if (hot) g.drawString(font, m.meta.name(), h.rectX, Math.max(0, h.rectY - 10), accent, true);
        }
        String hint = "Drag HUD elements  ·  Esc to go back";
        int w = font.width(hint) + 12;
        Draw.panel(g, (width - w) / 2, height - 40, w, 16, 0xCC0E0C12);
        g.drawString(font, hint, (width - w) / 2 + 6, height - 36, 0xFFEDE9F6, false);
    }

    @Override
    public boolean mouseClicked(MouseButtonEvent event, boolean doubleClick) {
        double mx = event.x(), my = event.y();
        for (Module m : VoidClient.modules().all()) {
            if (!(m instanceof HudModule h) || !VoidClient.modules().canRun(m) || h.rectW <= 0) continue;
            if (mx >= h.rectX && mx < h.rectX + h.rectW && my >= h.rectY && my < h.rectY + h.rectH) {
                dragging = h;
                offX = mx - h.rectX;
                offY = my - h.rectY;
                return true;
            }
        }
        return super.mouseClicked(event, doubleClick);
    }

    @Override
    public boolean mouseDragged(MouseButtonEvent event, double dx, double dy) {
        if (dragging == null) return super.mouseDragged(event, dx, dy);
        double nx = event.x() - offX, ny = event.y() - offY;
        // snap the element's centre to the screen centre lines
        if (Math.abs(nx + dragging.rectW / 2.0 - width / 2.0) < 4) nx = width / 2.0 - dragging.rectW / 2.0;
        if (Math.abs(ny + dragging.rectH / 2.0 - height / 2.0) < 4) ny = height / 2.0 - dragging.rectH / 2.0;
        dragging.x = (float) Math.max(0, Math.min(1, nx / width));
        dragging.y = (float) Math.max(0, Math.min(1, ny / height));
        return true;
    }

    @Override
    public boolean mouseReleased(MouseButtonEvent event) {
        if (dragging != null) { dragging = null; VoidClient.modules().changed(); return true; }
        return super.mouseReleased(event);
    }

    @Override
    public boolean keyPressed(KeyEvent event) {
        if (VoidClient.menuKey.matches(event)) { onClose(); return true; }
        return super.keyPressed(event);
    }

    @Override
    public void onClose() { minecraft.setScreen(parent); }
}
