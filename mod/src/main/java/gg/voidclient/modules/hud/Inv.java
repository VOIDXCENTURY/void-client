package gg.voidclient.modules.hud;

import net.minecraft.world.entity.player.Inventory;
import net.minecraft.world.entity.player.Player;
import net.minecraft.world.item.Item;
import net.minecraft.world.item.ItemStack;

public final class Inv {
    private Inv() {}

    /** Counts an item across the whole inventory, including offhand. */
    public static int count(Player p, Item item) {
        Inventory inv = p.getInventory();
        int n = 0;
        for (int i = 0; i < inv.getContainerSize(); i++) {
            ItemStack s = inv.getItem(i);
            if (s.is(item)) n += s.getCount();
        }
        return n;
    }

    /** Remaining durability 0..1, or -1 if the item can't be damaged. */
    public static float durability(ItemStack s) {
        if (s.isEmpty() || !s.isDamageableItem() || s.getMaxDamage() <= 0) return -1;
        return 1f - s.getDamageValue() / (float) s.getMaxDamage();
    }
}
