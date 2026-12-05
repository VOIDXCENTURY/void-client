package gg.voidclient.modules.hud;

import gg.voidclient.VoidClient;
import gg.voidclient.compat.Compat;
import gg.voidclient.core.HudModule;
import gg.voidclient.core.ModuleMeta;
import gg.voidclient.render.Draw;
import net.minecraft.client.gui.GuiGraphics;
import net.minecraft.world.level.Level;

import java.util.ArrayList;
import java.util.List;

public class CoordinatesHud extends HudModule {
    public CoordinatesHud(ModuleMeta meta) { super(meta); }

    @Override
    protected Size draw(GuiGraphics g) {
        var mods = VoidClient.modules();
        if (mods.streamerEnabled && mods.streamerHideCoords) return text(g, "XYZ  hidden");
        var p = mc.player;
        List<Line> lines = new ArrayList<>();
        lines.add(new Line(String.format("XYZ  %d / %d / %d", p.getBlockX(), p.getBlockY(), p.getBlockZ()), textColor()));
        if (bool("netherConvert")) {
            var dim = mc.level.dimension();
            if (dim == Level.NETHER) lines.add(new Line(String.format("Overworld  %d / %d", p.getBlockX() * 8, p.getBlockZ() * 8), Draw.MUTED));
            else if (dim == Level.OVERWORLD) lines.add(new Line(String.format("Nether  %d / %d", Math.floorDiv(p.getBlockX(), 8), Math.floorDiv(p.getBlockZ(), 8)), Draw.MUTED));
        }
        if (bool("showBiome")) lines.add(new Line("Biome  " + Compat.biomeName(p.blockPosition()), Draw.MUTED));
        return textBlock(g, lines);
    }
}
