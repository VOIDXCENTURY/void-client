package gg.voidclient.modules.hud;

import gg.voidclient.core.HudModule;
import gg.voidclient.core.ModuleMeta;
import net.minecraft.client.gui.GuiGraphics;

public class FpsDisplay extends HudModule {
    public FpsDisplay(ModuleMeta meta) { super(meta); }
    @Override protected Size draw(GuiGraphics g) { return text(g, mc.getFps() + " FPS"); }
}
