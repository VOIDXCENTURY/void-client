package gg.voidclient.modules.combat;

import gg.voidclient.core.CombatTracker;
import gg.voidclient.core.HudModule;
import gg.voidclient.core.ModuleMeta;
import gg.voidclient.render.Draw;
import net.minecraft.client.gui.GuiGraphics;

import java.util.ArrayList;
import java.util.List;

/** Live sprint state, plus whether your last hit landed while sprinting (the knockback bonus). */
public class SprintResetIndicator extends HudModule {
    public SprintResetIndicator(ModuleMeta meta) { super(meta); }

    @Override
    protected Size draw(GuiGraphics g) {
        CombatTracker.Hit last = CombatTracker.INSTANCE.lastHit;
        boolean recent = last != null && System.currentTimeMillis() - last.time() < 3000;
        if (bool("onlyInCombat") && !recent) return Size.NONE;
        List<Line> lines = new ArrayList<>();
        boolean sprinting = mc.player.isSprinting();
        lines.add(new Line(sprinting ? "▲ SPRINT" : "▽ WALK", sprinting ? Draw.GOOD : Draw.MUTED));
        if (recent) lines.add(new Line(last.sprinting() ? "Last hit: sprint hit" : "Last hit: no sprint", last.sprinting() ? Draw.GOOD : Draw.WARN));
        return textBlock(g, lines);
    }
}
