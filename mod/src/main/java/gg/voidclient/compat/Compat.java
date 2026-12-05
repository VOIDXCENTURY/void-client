package gg.voidclient.compat;

import com.mojang.blaze3d.platform.InputConstants;
import net.fabricmc.loader.api.FabricLoader;
import net.minecraft.client.Minecraft;
import net.minecraft.core.BlockPos;
import net.minecraft.resources.Identifier;

/**
 * Every call that changed name or signature across recent Minecraft versions lives here,
 * so porting VOID to a new version means editing this one file.
 * Targets 1.21.11 with official Mojang mappings.
 */
public final class Compat {
    private Compat() {}

    /** 1.21.11 renamed ResourceLocation to Identifier. On 1.21.10 and older: ResourceLocation.fromNamespaceAndPath. */
    public static Identifier id(String path) {
        return Identifier.fromNamespaceAndPath("voidclient", path);
    }

    /** Raw keyboard poll by GLFW key code. Before 1.21.9 this took the long window handle (window.getWindow()). */
    public static boolean isKeyDown(int glfwKey) {
        return InputConstants.isKeyDown(Minecraft.getInstance().getWindow(), glfwKey);
    }

    public static String minecraftVersion() {
        return FabricLoader.getInstance().getModContainer("minecraft")
                .map(c -> c.getMetadata().getVersion().getFriendlyString()).orElse("unknown");
    }

    /** Biome path, e.g. "plains". Parses ResourceKey#toString so it survives accessor renames. */
    public static String biomeName(BlockPos pos) {
        Minecraft mc = Minecraft.getInstance();
        if (mc.level == null) return "";
        String raw = mc.level.getBiome(pos).unwrapKey().map(Object::toString).orElse("");
        int slash = raw.lastIndexOf(" / ");
        String full = slash >= 0 ? raw.substring(slash + 3).replace("]", "") : raw;
        int colon = full.indexOf(':');
        return (colon >= 0 ? full.substring(colon + 1) : full).replace('_', ' ');
    }
}
