package gg.voidclient.modules.combat;

import gg.voidclient.core.CombatTracker;
import gg.voidclient.core.HudModule;
import gg.voidclient.core.ModuleMeta;
import gg.voidclient.render.Draw;
import net.minecraft.client.gui.GuiGraphics;
import net.minecraft.world.entity.Entity;

import java.util.ArrayList;
import java.util.List;

public class ComboCounter extends HudModule {
    public static int best;   // shared with Combat Statistics
    private int combo;
    private long lastHit;

    public ComboCounter(ModuleMeta meta) { super(meta); }

    @Override public void onWorldChange() { combo = 0; }
    @Override public void onHurt() { combo = 0; }

    @Override
    public void onAttack(Entity target, CombatTracker.Hit hit) {
        long now = System.currentTimeMillis();
        combo = now - lastHit <= num("timeoutMs") ? combo + 1 : 1;
        lastHit = now;
        best = Math.max(best, combo);
    }

    @Override
    protected Size draw(GuiGraphics g) {
        if (System.currentTimeMillis() - lastHit > num("timeoutMs")) combo = 0;
        List<Line> lines = new ArrayList<>();
        lines.add(new Line(combo + " COMBO", combo >= 3 ? Draw.GOOD : textColor()));
        if (bool("showBest") && best > 0) lines.add(new Line("best " + best, Draw.MUTED));
        return textBlock(g, lines);
    }
}
