package gg.voidclient.modules.hud;

import gg.voidclient.core.HudModule;
import gg.voidclient.core.ModuleMeta;
import net.minecraft.client.gui.GuiGraphics;
import net.minecraft.util.Mth;

public class DirectionHud extends HudModule {
    private static final String[] NAMES = { "S", "SW", "W", "NW", "N", "NE", "E", "SE" };
    private static final String[] AXIS = { "+Z", "", "-X", "", "-Z", "", "+X", "" };

    public DirectionHud(ModuleMeta meta) { super(meta); }

    @Override
    protected Size draw(GuiGraphics g) {
        float yaw = Mth.wrapDegrees(mc.player.getYRot());
        int idx = Math.floorMod(Math.round(yaw / 45f), 8);
        String axis = AXIS[idx].isEmpty() ? "" : "  " + AXIS[idx];
        String s = String.format("%s%s  (%.1f°)", NAMES[idx], axis, yaw);
        if (bool("showPitch")) s += String.format("  pitch %.1f°", mc.player.getXRot());
        return text(g, s);
    }
}
