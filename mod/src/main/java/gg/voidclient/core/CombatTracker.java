package gg.voidclient.core;

import net.minecraft.client.Minecraft;
import net.minecraft.client.player.LocalPlayer;
import net.minecraft.world.entity.Entity;
import net.minecraft.world.phys.EntityHitResult;
import net.minecraft.world.phys.HitResult;

import java.util.ArrayDeque;
import java.util.Deque;

/**
 * Shared, read-only view of the player's combat inputs and events. Sampled every frame (for click accuracy)
 * and every tick (for game-state changes). Several trainer modules read from this.
 */
public final class CombatTracker {
    public static final CombatTracker INSTANCE = new CombatTracker();

    public record Hit(long time, int tick, double reach, float cooldown, boolean sprinting,
                      boolean wReleased, boolean sTapped, int targetId) {}

    private final Minecraft mc = Minecraft.getInstance();
    private final Deque<Long> leftClicks = new ArrayDeque<>();
    private final Deque<Long> rightClicks = new ArrayDeque<>();
    private boolean prevW, prevS, prevAttack, prevUse, prevJump;
    private boolean wReleasedSinceHit, sTappedSinceHit;
    private int prevHurtTime;

    public int tick;
    public int lastJumpTick = -1000;
    public boolean lastJumpFromGround;
    public int lastHurtTick = -1000;
    public Hit lastHit;
    public int swings, hits, reachSamples;
    public double reachSum;

    private CombatTracker() {}

    /** Called every frame and every tick: catches short key taps that a tick-only poll would miss. */
    public void sampleInput() {
        LocalPlayer p = mc.player;
        if (p == null) return;
        long now = System.currentTimeMillis();
        boolean inGame = mc.screen == null;
        boolean w = mc.options.keyUp.isDown();
        boolean s = mc.options.keyDown.isDown();
        boolean atk = mc.options.keyAttack.isDown();
        boolean use = mc.options.keyUse.isDown();
        boolean jump = mc.options.keyJump.isDown();

        if (prevW && !w) wReleasedSinceHit = true;
        if (!prevS && s) sTappedSinceHit = true;
        if (inGame && atk && !prevAttack) { leftClicks.addLast(now); swings++; }
        if (inGame && use && !prevUse) rightClicks.addLast(now);
        if (inGame && jump && !prevJump) { lastJumpTick = tick; lastJumpFromGround = p.onGround(); }

        prevW = w; prevS = s; prevAttack = atk; prevUse = use; prevJump = jump;
        prune(leftClicks, now);
        prune(rightClicks, now);
    }

    /** Returns true if the player was just hurt this tick. */
    public boolean onTick() {
        tick++;
        sampleInput();
        LocalPlayer p = mc.player;
        if (p == null) return false;
        boolean hurt = p.hurtTime > prevHurtTime;
        prevHurtTime = p.hurtTime;
        if (hurt) lastHurtTick = tick;
        return hurt;
    }

    public Hit onAttack(Entity target) {
        LocalPlayer p = mc.player;
        double reach = -1;
        HitResult hr = mc.hitResult;
        if (p != null && hr instanceof EntityHitResult ehr && ehr.getEntity() == target) {
            reach = p.getEyePosition().distanceTo(ehr.getLocation());
        } else if (p != null) {
            reach = p.getEyePosition().distanceTo(target.getBoundingBox().getCenter());
        }
        float cooldown = p == null ? 1f : p.getAttackStrengthScale(0.5f);
        boolean sprinting = p != null && p.isSprinting();
        Hit hit = new Hit(System.currentTimeMillis(), tick, reach, cooldown, sprinting, wReleasedSinceHit, sTappedSinceHit, target.getId());
        wReleasedSinceHit = false;
        sTappedSinceHit = false;
        hits++;
        if (reach > 0) { reachSum += reach; reachSamples++; }
        lastHit = hit;
        return hit;
    }

    public int leftCps() { prune(leftClicks, System.currentTimeMillis()); return leftClicks.size(); }
    public int rightCps() { prune(rightClicks, System.currentTimeMillis()); return rightClicks.size(); }

    public void resetStats() { swings = 0; hits = 0; reachSum = 0; reachSamples = 0; }

    private static void prune(Deque<Long> q, long now) {
        while (!q.isEmpty() && now - q.peekFirst() > 1000) q.pollFirst();
    }
}
