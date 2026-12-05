package gg.voidclient.modules.mace;

import gg.voidclient.core.HudModule;
import gg.voidclient.core.ModuleMeta;
import gg.voidclient.render.Draw;
import net.minecraft.client.gui.GuiGraphics;
import net.minecraft.world.item.Items;

import java.util.List;

/**
 * Shows the vanilla mace smash bonus for your current fall: +4/block for the first 3 blocks,
 * +2/block for the next 5, +1/block after that. A smash needs more than 1.5 blocks of fall.
 * Density/Breach enchantments are not included.
 */
public class MaceFallDisplay extends HudModule {
    public MaceFallDisplay(ModuleMeta meta) { super(meta); }

    public static double smashBonus(double fall) {
        if (fall <= 1.5) return 0;
        if (fall <= 3) return 4 * fall;
        if (fall <= 8) return 12 + 2 * (fall - 3);
        return 22 + (fall - 8);
    }

    @Override
    protected Size draw(GuiGraphics g) {
        if (!mc.player.getMainHandItem().is(Items.MACE)) return Size.NONE;
        double fall = mc.player.fallDistance;
        if (bool("onlyFalling") && fall <= 0.05) return Size.NONE;
        double bonus = smashBonus(fall);
        return textBlock(g, List.of(
                new Line(String.format("Fall %.1fm", fall), textColor()),
                new Line(bonus > 0 ? String.format("Smash +%.1f dmg", bonus) : "Smash needs 1.5m+", bonus > 0 ? Draw.GOOD : Draw.MUTED)));
    }
}
