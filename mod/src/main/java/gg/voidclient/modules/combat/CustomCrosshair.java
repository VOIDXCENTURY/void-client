package gg.voidclient.modules.combat;

import gg.voidclient.core.Module;
import gg.voidclient.core.ModuleMeta;
import gg.voidclient.render.Draw;
import net.minecraft.client.gui.GuiGraphics;

/** Drawn in place of the vanilla crosshair (see VoidClient#onInitializeClient). */
public class CustomCrosshair extends Module {
    public CustomCrosshair(ModuleMeta meta) { super(meta); }

    public boolean shouldReplace() {
        return mc.player != null && !mc.options.hideGui && mc.options.getCameraType().isFirstPerson();
    }

    public void drawCrosshair(GuiGraphics g) {
        int cx = g.guiWidth() / 2, cy = g.guiHeight() / 2;
        int size = (int) num("size"), gap = (int) num("gap"), t = (int) num("thickness");
        int col = color("color");
        if (bool("cooldownTint") && mc.player.getAttackStrengthScale(0f) < 1f) col = Draw.BAD;
        int h1 = t / 2, h2 = t - h1; // split thickness around the centre pixel
        switch (str("style")) {
            case "Dot" -> g.fill(cx - h1 - 1, cy - h1 - 1, cx + h2 + 1, cy + h2 + 1, col);
            case "Circle" -> {
                int r = size + gap;
                for (int deg = 0; deg < 360; deg += 6) {
                    double a = Math.toRadians(deg);
                    int px = cx + (int) Math.round(Math.cos(a) * r), py = cy + (int) Math.round(Math.sin(a) * r);
                    g.fill(px - h1, py - h1, px + h2, py + h2, col);
                }
                g.fill(cx - 1, cy - 1, cx + 1, cy + 1, col);
            }
            case "T-Shape" -> {
                g.fill(cx - gap - size, cy - h1, cx - gap, cy + h2, col);
                g.fill(cx + gap, cy - h1, cx + gap + size, cy + h2, col);
                g.fill(cx - h1, cy + gap, cx + h2, cy + gap + size, col);
            }
            default -> { // Cross
                g.fill(cx - gap - size, cy - h1, cx - gap, cy + h2, col);
                g.fill(cx + gap, cy - h1, cx + gap + size, cy + h2, col);
                g.fill(cx - h1, cy - gap - size, cx + h2, cy - gap, col);
                g.fill(cx - h1, cy + gap, cx + h2, cy + gap + size, col);
            }
        }
    }
}
