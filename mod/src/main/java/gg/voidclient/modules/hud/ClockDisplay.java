package gg.voidclient.modules.hud;

import gg.voidclient.core.HudModule;
import gg.voidclient.core.ModuleMeta;
import net.minecraft.client.gui.GuiGraphics;

import java.time.LocalTime;
import java.time.format.DateTimeFormatter;

public class ClockDisplay extends HudModule {
    private static final DateTimeFormatter H24 = DateTimeFormatter.ofPattern("HH:mm");
    private static final DateTimeFormatter H12 = DateTimeFormatter.ofPattern("h:mm a");

    public ClockDisplay(ModuleMeta meta) { super(meta); }

    @Override
    protected Size draw(GuiGraphics g) {
        return text(g, LocalTime.now().format("12h".equals(str("format")) ? H12 : H24));
    }
}
