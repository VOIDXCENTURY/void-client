package gg.voidclient.modules.combat;

import gg.voidclient.core.CombatTracker;
import gg.voidclient.core.HudModule;
import gg.voidclient.core.ModuleMeta;
import gg.voidclient.render.Draw;
import net.minecraft.client.gui.GuiGraphics;

import java.util.List;

public class CombatStats extends HudModule {
    public CombatStats(ModuleMeta meta) { super(meta); }

    @Override
    public void onWorldChange() {
        if (bool("resetOnWorld")) { CombatTracker.INSTANCE.resetStats(); ComboCounter.best = 0; }
    }

    @Override
    protected Size draw(GuiGraphics g) {
        CombatTracker t = CombatTracker.INSTANCE;
        int acc = t.swings == 0 ? 0 : Math.round(100f * Math.min(t.hits, t.swings) / t.swings);
        String avgReach = t.reachSamples == 0 ? "--" : String.format("%.2f", t.reachSum / t.reachSamples);
        return textBlock(g, List.of(
                new Line("COMBAT", color("textColor")),
                new Line("Hits " + t.hits + " / " + t.swings + " swings", textColor()),
                new Line("Accuracy " + acc + "%", acc >= 60 ? Draw.GOOD : acc >= 40 ? Draw.WARN : Draw.BAD),
                new Line("Best combo " + ComboCounter.best + "  Avg reach " + avgReach, Draw.MUTED)));
    }
}
