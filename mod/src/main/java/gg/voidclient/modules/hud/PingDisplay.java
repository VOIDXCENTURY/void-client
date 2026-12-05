package gg.voidclient.modules.hud;

import gg.voidclient.core.HudModule;
import gg.voidclient.core.ModuleMeta;
import gg.voidclient.render.Draw;
import net.minecraft.client.gui.GuiGraphics;

import java.util.List;

public class PingDisplay extends HudModule {
    public PingDisplay(ModuleMeta meta) { super(meta); }

    @Override
    protected Size draw(GuiGraphics g) {
        if (mc.hasSingleplayerServer() || mc.getConnection() == null) return text(g, "0 ms");
        var info = mc.getConnection().getPlayerInfo(mc.player.getUUID());
        int ms = info == null ? 0 : info.getLatency();
        return textBlock(g, List.of(new Line(ms + " ms", ms < 80 ? textColor() : ms < 150 ? Draw.WARN : Draw.BAD)));
    }
}
