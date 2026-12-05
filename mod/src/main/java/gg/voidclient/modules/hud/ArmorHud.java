package gg.voidclient.modules.hud;

import gg.voidclient.core.HudModule;
import gg.voidclient.core.ModuleMeta;
import gg.voidclient.render.Draw;
import net.minecraft.client.gui.GuiGraphics;
import net.minecraft.world.entity.EquipmentSlot;
import net.minecraft.world.item.ItemStack;

import java.util.ArrayList;
import java.util.List;

public class ArmorHud extends HudModule {
    private static final EquipmentSlot[] SLOTS = { EquipmentSlot.HEAD, EquipmentSlot.CHEST, EquipmentSlot.LEGS, EquipmentSlot.FEET };

    public ArmorHud(ModuleMeta meta) { super(meta); }

    @Override
    protected Size draw(GuiGraphics g) {
        List<ItemStack> items = new ArrayList<>();
        for (EquipmentSlot s : SLOTS) { ItemStack st = mc.player.getItemBySlot(s); if (!st.isEmpty()) items.add(st); }
        if (bool("showHeld") && !mc.player.getMainHandItem().isEmpty()) items.add(mc.player.getMainHandItem());
        if (items.isEmpty()) return Size.NONE;
        String fmt = str("durability");
        int w = 20;
        for (ItemStack st : items) w = Math.max(w, 20 + (fmt.equals("Bar") ? 30 : mc.font.width(label(st, fmt))));
        int h = items.size() * 18 + 2;
        if (bool("background")) Draw.panel(g, 0, 0, w + 3, h);
        int y = 1;
        for (ItemStack st : items) {
            g.renderItem(st, 2, y);
            float d = Inv.durability(st);
            int col = d < 0 ? textColor() : d < 0.15f ? Draw.BAD : d < 0.4f ? Draw.WARN : textColor();
            if (fmt.equals("Bar") && d >= 0) {
                g.fill(20, y + 7, 50, y + 10, 0xFF1A1A1A);
                g.fill(20, y + 7, 20 + Math.round(30 * d), y + 10, col == textColor() ? Draw.GOOD : col);
            } else {
                g.drawString(mc.font, label(st, fmt), 20, y + 5, col, true);
            }
            y += 18;
        }
        return new Size(w + 3, h);
    }

    private String label(ItemStack st, String fmt) {
        float d = Inv.durability(st);
        if (d < 0) return st.getCount() > 1 ? String.valueOf(st.getCount()) : "";
        if (fmt.equals("Value")) return (st.getMaxDamage() - st.getDamageValue()) + "/" + st.getMaxDamage();
        return Math.round(d * 100) + "%";
    }
}
