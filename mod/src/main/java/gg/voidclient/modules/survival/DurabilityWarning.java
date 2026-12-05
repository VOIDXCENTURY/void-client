package gg.voidclient.modules.survival;

import gg.voidclient.core.HudModule;
import gg.voidclient.core.ModuleMeta;
import gg.voidclient.modules.hud.Inv;
import gg.voidclient.render.Draw;
import net.minecraft.client.gui.GuiGraphics;
import net.minecraft.sounds.SoundEvents;
import net.minecraft.world.entity.EquipmentSlot;
import net.minecraft.world.item.ItemStack;

import java.util.*;

/** Flashing warning when worn armor or held items drop below the threshold. Plays a sound once per item. */
public class DurabilityWarning extends HudModule {
    private static final EquipmentSlot[] SLOTS = { EquipmentSlot.HEAD, EquipmentSlot.CHEST, EquipmentSlot.LEGS,
            EquipmentSlot.FEET, EquipmentSlot.MAINHAND, EquipmentSlot.OFFHAND };
    private final Set<EquipmentSlot> alerted = EnumSet.noneOf(EquipmentSlot.class);
    private final List<Line> current = new ArrayList<>();

    public DurabilityWarning(ModuleMeta meta) { super(meta); }

    @Override
    public void onTick() {
        current.clear();
        float limit = (float) (num("threshold") / 100.0);
        for (EquipmentSlot slot : SLOTS) {
            ItemStack st = mc.player.getItemBySlot(slot);
            float d = Inv.durability(st);
            if (d >= 0 && d < limit) {
                current.add(new Line("!! " + st.getHoverName().getString() + "  " + Math.round(d * 100) + "%", Draw.BAD));
                if (alerted.add(slot) && bool("sound")) mc.player.playSound(SoundEvents.EXPERIENCE_ORB_PICKUP, 0.7f, 0.5f);
            } else {
                alerted.remove(slot);
            }
        }
    }

    @Override
    protected Size draw(GuiGraphics g) {
        if (current.isEmpty()) return Size.NONE;
        boolean on = (System.currentTimeMillis() / 400) % 2 == 0;
        List<Line> lines = new ArrayList<>();
        for (Line l : current) lines.add(new Line(l.text(), on ? l.color() : Draw.withAlpha(l.color(), 0.45f)));
        return textBlock(g, lines);
    }
}
