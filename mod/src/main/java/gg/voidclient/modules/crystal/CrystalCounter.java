package gg.voidclient.modules.crystal;

import gg.voidclient.core.HudModule;
import gg.voidclient.core.ModuleMeta;
import gg.voidclient.modules.hud.Inv;
import gg.voidclient.render.Draw;
import net.minecraft.client.gui.GuiGraphics;
import net.minecraft.world.item.Item;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.Items;

public class CrystalCounter extends HudModule {
    private static final Item[] ITEMS = { Items.END_CRYSTAL, Items.OBSIDIAN, Items.RESPAWN_ANCHOR, Items.GLOWSTONE };
    private static final ItemStack[] ICONS = { new ItemStack(Items.END_CRYSTAL), new ItemStack(Items.OBSIDIAN),
            new ItemStack(Items.RESPAWN_ANCHOR), new ItemStack(Items.GLOWSTONE) };

    public CrystalCounter(ModuleMeta meta) { super(meta); }

    @Override
    protected Size draw(GuiGraphics g) {
        int[] counts = new int[ITEMS.length];
        int w = 2;
        for (int i = 0; i < ITEMS.length; i++) {
            counts[i] = Inv.count(mc.player, ITEMS[i]);
            if (counts[i] > 0) w += 20 + mc.font.width(String.valueOf(counts[i]));
        }
        if (w == 2) return Size.NONE;
        if (bool("background")) Draw.panel(g, 0, 0, w, 20);
        int x = 2;
        for (int i = 0; i < ITEMS.length; i++) {
            if (counts[i] == 0) continue;
            g.renderItem(ICONS[i], x, 2);
            String s = String.valueOf(counts[i]);
            g.drawString(mc.font, s, x + 17, 6, textColor(), true);
            x += 20 + mc.font.width(s);
        }
        return new Size(w, 20);
    }
}
