package gg.voidclient.modules.hud;

import gg.voidclient.core.HudModule;
import gg.voidclient.core.ModuleMeta;
import gg.voidclient.render.Draw;
import net.minecraft.client.gui.GuiGraphics;
import net.minecraft.world.effect.MobEffectInstance;

import java.util.ArrayList;
import java.util.List;

public class PotionHud extends HudModule {
    private static final String[] ROMAN = { "", " II", " III", " IV", " V", " VI", " VII", " VIII", " IX", " X" };

    public PotionHud(ModuleMeta meta) { super(meta); }

    @Override
    protected Size draw(GuiGraphics g) {
        List<Line> lines = new ArrayList<>();
        boolean blinkOff = (System.currentTimeMillis() / 300) % 2 == 0;
        for (MobEffectInstance e : mc.player.getActiveEffects()) {
            String name = e.getEffect().value().getDisplayName().getString();
            int amp = e.getAmplifier();
            String level = amp < ROMAN.length ? ROMAN[amp] : " " + (amp + 1);
            String time;
            int col = textColor();
            if (e.isInfiniteDuration()) time = "∞";
            else {
                int secs = e.getDuration() / 20;
                time = String.format("%d:%02d", secs / 60, secs % 60);
                if (secs < num("blinkBelow")) col = blinkOff ? Draw.withAlpha(Draw.WARN, 0.35f) : Draw.WARN;
            }
            lines.add(new Line(name + level + "  " + time, col));
        }
        return textBlock(g, lines);
    }
}
