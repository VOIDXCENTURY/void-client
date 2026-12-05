package gg.voidclient;

import gg.voidclient.bridge.BridgeServer;
import gg.voidclient.compat.Compat;
import gg.voidclient.core.ConfigStore;
import gg.voidclient.core.ModuleManager;
import com.mojang.blaze3d.platform.InputConstants;
import gg.voidclient.gui.VoidScreen;
import gg.voidclient.modules.combat.CustomCrosshair;
import net.fabricmc.fabric.api.client.keybinding.v1.KeyBindingHelper;
import net.minecraft.client.KeyMapping;
import org.lwjgl.glfw.GLFW;
import net.fabricmc.api.ClientModInitializer;
import net.fabricmc.fabric.api.client.event.lifecycle.v1.ClientTickEvents;
import net.fabricmc.fabric.api.client.rendering.v1.hud.HudElementRegistry;
import net.fabricmc.fabric.api.client.rendering.v1.hud.VanillaHudElements;
import net.fabricmc.fabric.api.event.player.AttackEntityCallback;
import net.minecraft.world.InteractionResult;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public final class VoidClient implements ClientModInitializer {
    public static final Logger LOG = LoggerFactory.getLogger("VOID");
    private static ModuleManager modules;
    private static ConfigStore config;
    private static BridgeServer bridge;
    /** Opens the in-game menu (default Right Ctrl). Rebindable in Options > Controls > Key Binds > VOID Client. */
    public static KeyMapping menuKey;

    public static ModuleManager modules() { return modules; }
    public static ConfigStore config() { return config; }
    public static BridgeServer bridge() { return bridge; }

    @Override
    public void onInitializeClient() {
        config = new ConfigStore();
        modules = new ModuleManager();
        modules.applyState(config.loadState());
        bridge = new BridgeServer(config.bridgePort());
        bridge.start();

        menuKey = KeyBindingHelper.registerKeyBinding(new KeyMapping("key.voidclient.menu", InputConstants.Type.KEYSYM,
                GLFW.GLFW_KEY_RIGHT_CONTROL, KeyMapping.Category.register(Compat.id("main"))));

        ClientTickEvents.END_CLIENT_TICK.register(mc -> {
            while (menuKey.consumeClick()) if (mc.screen == null && mc.player != null) mc.setScreen(new VoidScreen());
            modules.tick();
            config.tick();
            bridge.tick();
        });

        // Observes the player's own attacks (client side) - never cancels or changes them.
        AttackEntityCallback.EVENT.register((player, level, hand, entity, hitResult) -> {
            if (level.isClientSide() && player == net.minecraft.client.Minecraft.getInstance().player) modules.attack(entity);
            return InteractionResult.PASS;
        });

        HudElementRegistry.addLast(Compat.id("hud"), (graphics, tickCounter) -> modules.renderHud(graphics));
        HudElementRegistry.replaceElement(VanillaHudElements.CROSSHAIR, vanilla -> (graphics, tickCounter) -> {
            CustomCrosshair ch = (CustomCrosshair) modules.get("crosshair");
            if (ch != null && modules.canRun(ch) && ch.shouldReplace()) ch.drawCrosshair(graphics);
            else vanilla.render(graphics, tickCounter);
        });
        LOG.info("VOID Client ready");
    }
}
