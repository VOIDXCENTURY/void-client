package gg.voidclient.modules.combat;

import gg.voidclient.core.CombatTracker;
import gg.voidclient.core.HudModule;
import gg.voidclient.core.ModuleMeta;
import gg.voidclient.render.Draw;
import net.minecraft.client.gui.GuiGraphics;
import net.minecraft.world.entity.Entity;

import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.List;

/** Attack-cooldown charge at the moment of each hit. Full charge = full damage. */
public class HitTimingTrainer extends HudModule {
    private final Deque<Integer> history = new ArrayDeque<>();
    private long lastAt;

    public HitTimingTrainer(ModuleMeta meta) { super(meta); }

    @Override
    public void onAttack(Entity target, CombatTracker.Hit hit) {
        history.addFirst(Math.round(hit.cooldown() * 100));
        while (history.size() > 5) history.removeLast();
        lastAt = System.currentTimeMillis();
    }

    private String rating(int pct) {
        if (pct >= num("perfectAt")) return "PERFECT";
        if (pct >= 80) return "GOOD";
        if (pct >= 50) return "EARLY";
        return "SPAM";
    }

    private int colorFor(int pct) {
        return pct >= num("perfectAt") ? Draw.GOOD : pct >= 80 ? 0xFFA3E635 : pct >= 50 ? Draw.WARN : Draw.BAD;
    }

    @Override
    protected Size draw(GuiGraphics g) {
        if (history.isEmpty() || System.currentTimeMillis() - lastAt > 4000) return Size.NONE;
        int last = history.peekFirst();
        List<Line> lines = new ArrayList<>();
        lines.add(new Line("HIT " + last + "% · " + rating(last), colorFor(last)));
        if (bool("showHistory") && history.size() > 1) {
            StringBuilder sb = new StringBuilder();
            for (int v : history) sb.append(v).append("  ");
            lines.add(new Line(sb.toString().trim(), textColor()));
        }
        return textBlock(g, lines);
    }
}
