package gg.voidclient.modules.crystal;

import gg.voidclient.core.HudModule;
import gg.voidclient.core.ModuleMeta;
import gg.voidclient.modules.hud.Inv;
import gg.voidclient.render.Draw;
import net.minecraft.client.gui.GuiGraphics;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.Items;

public class TotemCounter extends HudModule {
    private static final ItemStack ICON = new ItemStack(Items.TOTEM_OF_UNDYING);

    public TotemCounter(ModuleMeta meta) { super(meta); }

    @Override
    protected Size draw(GuiGraphics g) {
        int n = Inv.count(mc.player, Items.TOTEM_OF_UNDYING);
        String s = String.valueOf(n);
        int w = 22 + mc.font.width(s);
        if (bool("background")) Draw.panel(g, 0, 0, w, 20);
        g.renderItem(ICON, 2, 2);
        g.drawString(mc.font, s, 19, 6, n <= num("warnAt") ? Draw.BAD : textColor(), true);
        return new Size(w, 20);
    }
}
