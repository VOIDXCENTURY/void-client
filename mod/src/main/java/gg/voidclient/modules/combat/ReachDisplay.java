package gg.voidclient.modules.combat;

import gg.voidclient.core.CombatTracker;
import gg.voidclient.core.HudModule;
import gg.voidclient.core.ModuleMeta;
import net.minecraft.client.gui.GuiGraphics;

public class ReachDisplay extends HudModule {
    public ReachDisplay(ModuleMeta meta) { super(meta); }

    @Override
    protected Size draw(GuiGraphics g) {
        CombatTracker.Hit h = CombatTracker.INSTANCE.lastHit;
        if (h == null || h.reach() < 0 || System.currentTimeMillis() - h.time() > num("holdMs")) return text(g, "-- blocks");
        return text(g, String.format("%." + (int) num("decimals") + "f blocks", h.reach()));
    }
}
