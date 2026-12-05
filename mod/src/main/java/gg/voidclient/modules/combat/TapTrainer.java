package gg.voidclient.modules.combat;

import gg.voidclient.core.CombatTracker;
import gg.voidclient.core.HudModule;
import gg.voidclient.core.ModuleMeta;
import gg.voidclient.render.Draw;
import net.minecraft.client.gui.GuiGraphics;
import net.minecraft.world.entity.Entity;

import java.util.ArrayList;
import java.util.List;

/**
 * Feedback-only trainer. W mode: did you release W since your previous hit (a sprint reset)?
 * S mode: did you tap S since your previous hit (spacing)? It never presses keys for you.
 */
public class TapTrainer extends HudModule {
    public enum Kind { W, S }
    private final Kind kind;
    private long lastFeedback;
    private boolean lastGood;
    private int graded, good;

    public TapTrainer(ModuleMeta meta, Kind kind) { super(meta); this.kind = kind; }

    @Override public void onWorldChange() { graded = 0; good = 0; }

    @Override
    public void onAttack(Entity target, CombatTracker.Hit hit) {
        CombatTracker.Hit prev = previousHit;
        previousHit = hit;
        // only grade hits that are part of an exchange (within 1.5 s of the previous one)
        if (prev == null || hit.time() - prev.time() > 1500) return;
        lastGood = kind == Kind.W ? hit.wReleased() : hit.sTapped();
        graded++;
        if (lastGood) good++;
        lastFeedback = System.currentTimeMillis();
    }
    private CombatTracker.Hit previousHit;

    @Override
    protected Size draw(GuiGraphics g) {
        float a = Draw.fade(lastFeedback, (long) num("fadeMs"));
        boolean showRate = bool("showRate") && graded > 0;
        if (a <= 0 && !showRate) return Size.NONE;
        List<Line> lines = new ArrayList<>();
        String label = kind == Kind.W ? "W-TAP" : "S-TAP";
        if (a > 0) lines.add(new Line(label + (lastGood ? " ✔" : " ✖  missed"), Draw.withAlpha(lastGood ? Draw.GOOD : Draw.BAD, a)));
        if (showRate) lines.add(new Line(label + " rate " + Math.round(100f * good / graded) + "%  (" + good + "/" + graded + ")", textColor()));
        return textBlock(g, lines);
    }
}
