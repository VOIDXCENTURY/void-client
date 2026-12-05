package gg.voidclient.modules.combat;

import gg.voidclient.core.CombatTracker;
import gg.voidclient.core.HudModule;
import gg.voidclient.core.ModuleMeta;
import net.minecraft.client.gui.GuiGraphics;

public class CpsCounter extends HudModule {
    public CpsCounter(ModuleMeta meta) { super(meta); }

    @Override
    protected Size draw(GuiGraphics g) {
        CombatTracker t = CombatTracker.INSTANCE;
        return text(g, bool("showRight") ? t.leftCps() + " | " + t.rightCps() + " CPS" : t.leftCps() + " CPS");
    }
}
