package gg.voidclient.modules.combat;

import gg.voidclient.core.CombatTracker;
import gg.voidclient.core.HudModule;
import gg.voidclient.core.ModuleMeta;
import gg.voidclient.render.Draw;
import net.minecraft.client.KeyMapping;
import net.minecraft.client.gui.GuiGraphics;

public class Keystrokes extends HudModule {
    private static final int K = 22, GAP = 2, W = K * 3 + GAP * 2;

    public Keystrokes(ModuleMeta meta) { super(meta); }

    @Override
    protected Size draw(GuiGraphics g) {
        var o = mc.options;
        int y = 0;
        key(g, K + GAP, y, K, K, "W", o.keyUp);
        y += K + GAP;
        key(g, 0, y, K, K, "A", o.keyLeft);
        key(g, K + GAP, y, K, K, "S", o.keyDown);
        key(g, (K + GAP) * 2, y, K, K, "D", o.keyRight);
        y += K + GAP;
        if (bool("showMouse")) {
            int half = (W - GAP) / 2;
            CombatTracker t = CombatTracker.INSTANCE;
            key(g, 0, y, half, K, "LMB " + t.leftCps(), o.keyAttack);
            key(g, half + GAP, y, W - half - GAP, K, "RMB " + t.rightCps(), o.keyUse);
            y += K + GAP;
        }
        if (bool("showSpace")) {
            key(g, 0, y, W, 11, "", o.keyJump);
            if (!o.keyJump.isDown()) g.fill(W / 2 - 12, y + 5, W / 2 + 12, y + 6, textColor());
            y += 11 + GAP;
        }
        return new Size(W, y - GAP);
    }

    private void key(GuiGraphics g, int x, int y, int w, int h, String label, KeyMapping km) {
        boolean down = km.isDown();
        int fill = down ? Draw.withAlpha(color("pressColor"), 0.85f) : (bool("background") ? Draw.PANEL : 0);
        if (fill != 0) Draw.panel(g, x, y, w, h, fill);
        if (!label.isEmpty()) {
            int tw = mc.font.width(label);
            g.drawString(mc.font, label, x + (w - tw) / 2, y + (h - 8) / 2, down ? 0xFFFFFFFF : textColor(), true);
        }
    }
}
