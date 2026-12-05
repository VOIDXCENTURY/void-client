package gg.voidclient.modules.combat;

import gg.voidclient.core.CombatTracker;
import gg.voidclient.core.HudModule;
import gg.voidclient.core.ModuleMeta;
import gg.voidclient.render.Draw;
import net.minecraft.client.gui.GuiGraphics;

/**
 * When you take a hit, grades how close your own jump press was to the hit tick.
 * Jumping as knockback arrives reduces how far you fly back; this only tells you how well you timed it.
 */
public class JumpResetTrainer extends HudModule {
    private int pendingHurtTick = -1;
    private String verdict = "";
    private int verdictColor;
    private long verdictAt;
    private int attempts, perfect;

    public JumpResetTrainer(ModuleMeta meta) { super(meta); }

    @Override public void onWorldChange() { attempts = 0; perfect = 0; pendingHurtTick = -1; }

    @Override
    public void onHurt() {
        CombatTracker t = CombatTracker.INSTANCE;
        int window = (int) num("windowTicks");
        int delta = t.lastJumpTick - t.tick; // <= 0: pressed before or on the hit tick
        if (delta >= -window && delta <= 0 && t.lastJumpFromGround) grade(delta);
        else pendingHurtTick = t.tick;   // wait a few ticks for a late jump
    }

    @Override
    public void onTick() {
        if (pendingHurtTick < 0) return;
        CombatTracker t = CombatTracker.INSTANCE;
        int window = (int) num("windowTicks");
        if (t.lastJumpTick > pendingHurtTick - 1 && t.lastJumpTick <= pendingHurtTick + window) {
            grade(t.lastJumpTick - pendingHurtTick);
        } else if (t.tick > pendingHurtTick + window) {
            pendingHurtTick = -1;
            attempts++;
            show("JUMP RESET ✖ missed", Draw.BAD);
        }
    }

    private void grade(int delta) {
        pendingHurtTick = -1;
        attempts++;
        if (delta == 0) { perfect++; show("JUMP RESET ✔ PERFECT", Draw.GOOD); }
        else if (Math.abs(delta) == 1) show("JUMP RESET ✔ good (" + (delta < 0 ? "1t early" : "1t late") + ")", Draw.GOOD);
        else show("JUMP RESET " + (delta < 0 ? "early " : "late ") + Math.abs(delta) + "t", Draw.WARN);
    }

    private void show(String text, int color) { verdict = text; verdictColor = color; verdictAt = System.currentTimeMillis(); }

    @Override
    protected Size draw(GuiGraphics g) {
        float a = Draw.fade(verdictAt, (long) num("fadeMs"));
        if (a <= 0) return Size.NONE;
        return textBlock(g, java.util.List.of(new Line(verdict, Draw.withAlpha(verdictColor, a)),
                new Line("perfect " + perfect + "/" + attempts, Draw.withAlpha(textColor(), a))));
    }
}
