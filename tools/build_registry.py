#!/usr/bin/env python3
"""Generates shared/modules.json — the single source of truth for every VOID module.

Both the desktop app and the Fabric mod read this file, so module names, categories,
settings and defaults never drift apart. Edit this script, then run:
    python3 tools/build_registry.py

Safety tags
  safe          display / info / client-only QoL; fine on any server
  check-server  some servers forbid it (e.g. inventory sorting, freelook) - user is warned
  singleplayer  practice tools; the mod force-disables them outside singleplayer
"""
import json, re, pathlib

CATEGORIES = [
    ("combat", "Combat"), ("crystal", "Crystal PvP"), ("mace", "Mace PvP"),
    ("spear", "Spear PvP"), ("movement", "Movement"), ("player", "Player"),
    ("render", "Render"), ("hud", "HUD"), ("world", "World"),
    ("survival", "Survival"), ("misc", "Miscellaneous"), ("settings", "Settings"),
]

# ---- setting helpers ---------------------------------------------------------
def toggle(key, label, default): return {"key": key, "label": label, "type": "toggle", "default": default}
def slider(key, label, default, lo, hi, step=1): return {"key": key, "label": label, "type": "slider", "default": default, "min": lo, "max": hi, "step": step}
def mode(key, label, default, options): return {"key": key, "label": label, "type": "mode", "default": default, "options": options}
def color(key, label, default): return {"key": key, "label": label, "type": "color", "default": default}

HUD_BASE = [slider("scale", "Scale", 1.0, 0.5, 2.5, 0.05), toggle("background", "Background", True), color("textColor", "Text Color", "#E9E4F5")]

# ---- implemented modules (have real code in the mod) -------------------------
IMPLEMENTED = [
    # id, name, category, description, safety, hud(x,y) or None, settings
    ("wtap_trainer", "W-Tap Trainer", "combat", "Grades every hit on whether you reset sprint by releasing W since your last hit.", "safe", (0.42, 0.62),
        [toggle("showRate", "Show success rate", True), slider("fadeMs", "Feedback duration (ms)", 900, 200, 3000, 50)]),
    ("stap_trainer", "S-Tap Trainer", "combat", "Grades every hit on whether you tapped S to create spacing since your last hit.", "safe", (0.42, 0.66),
        [toggle("showRate", "Show success rate", True), slider("fadeMs", "Feedback duration (ms)", 900, 200, 3000, 50)]),
    ("sprint_reset", "Sprint Reset Indicator", "combat", "Shows your live sprint state and flags hits landed without a fresh sprint.", "safe", (0.42, 0.70),
        [toggle("onlyInCombat", "Only show in combat", True)]),
    ("jump_reset", "Jump Reset Trainer", "combat", "When you take knockback, rates your jump timing as perfect, early, late or missed.", "safe", (0.42, 0.74),
        [slider("windowTicks", "Grading window (ticks)", 2, 1, 4), slider("fadeMs", "Feedback duration (ms)", 1200, 200, 3000, 50)]),
    ("hit_timing", "Hit Timing Trainer", "combat", "Shows attack-cooldown charge at the moment of each hit and rates it.", "safe", (0.42, 0.78),
        [slider("perfectAt", "Perfect threshold (%)", 95, 80, 100), toggle("showHistory", "Show last 5 hits", True)]),
    ("combo_counter", "Combo Counter", "combat", "Counts consecutive hits before you get hit or the combo times out.", "safe", (0.02, 0.40),
        [slider("timeoutMs", "Combo timeout (ms)", 2000, 500, 5000, 100), toggle("showBest", "Show best combo", True)]),
    ("cps_counter", "CPS Counter", "combat", "Left and right clicks per second.", "safe", (0.02, 0.30),
        [toggle("showRight", "Show right CPS", True)]),
    ("reach_display", "Reach Display", "combat", "Distance from your eyes to the point you hit.", "safe", (0.02, 0.35),
        [slider("decimals", "Decimals", 2, 0, 3), slider("holdMs", "Hold time (ms)", 2000, 300, 5000, 100)]),
    ("keystrokes", "Keystrokes", "combat", "WASD, jump and mouse buttons with press highlights and CPS.", "safe", (0.02, 0.55),
        [color("pressColor", "Pressed color", "#A855F7"), toggle("showMouse", "Show mouse buttons", True), toggle("showSpace", "Show space bar", True)]),
    ("combat_stats", "Combat Statistics", "combat", "Session swings, hits, accuracy, best combo and average reach.", "safe", (0.78, 0.40),
        [toggle("resetOnWorld", "Reset when changing world", True)]),
    ("crosshair", "Custom Crosshair", "combat", "Replaces the vanilla crosshair with a configurable one.", "safe", None,
        [mode("style", "Style", "Cross", ["Cross", "Dot", "Circle", "T-Shape"]), slider("size", "Size", 5, 1, 15), slider("gap", "Gap", 2, 0, 8),
         slider("thickness", "Thickness", 1, 1, 4), color("color", "Color", "#A855F7"), toggle("cooldownTint", "Tint red while on cooldown", True)]),
    ("totem_counter", "Totem Counter", "crystal", "Totems of Undying in your inventory, red when you're on your last one.", "safe", (0.48, 0.86),
        [slider("warnAt", "Warn at or below", 1, 0, 5)]),
    ("crystal_counter", "Crystal & Obsidian Counter", "crystal", "End crystals, obsidian and respawn anchors carried.", "safe", (0.53, 0.86), []),
    ("mace_fall", "Mace Fall Damage Display", "mace", "While holding a mace: current fall distance and the vanilla smash bonus it would add.", "safe", (0.60, 0.52),
        [toggle("onlyFalling", "Only while falling", True)]),
    ("coordinates", "Coordinates HUD", "hud", "XYZ, biome and Nether/Overworld converted coordinates.", "safe", (0.02, 0.02),
        [toggle("netherConvert", "Show converted coords", True), toggle("showBiome", "Show biome", False)]),
    ("direction", "Direction HUD", "hud", "Facing direction and exact yaw/pitch.", "safe", (0.02, 0.10),
        [toggle("showPitch", "Show pitch", False)]),
    ("armor_hud", "Armor HUD", "hud", "Worn armor and held item with durability.", "safe", (0.86, 0.70),
        [mode("durability", "Durability format", "Percent", ["Percent", "Value", "Bar"]), toggle("showHeld", "Include held item", True)]),
    ("potion_hud", "Potion Effect Tracker", "hud", "Active effects with level and time left; blinks when about to expire.", "safe", (0.80, 0.20),
        [slider("blinkBelow", "Blink below (s)", 10, 0, 60)]),
    ("fps_display", "FPS Display", "hud", "Frames per second.", "safe", (0.02, 0.15), []),
    ("ping_display", "Ping Display", "hud", "Your latency to the server.", "safe", (0.02, 0.20), []),
    ("clock", "Clock", "hud", "Real-world time.", "safe", (0.02, 0.25), [mode("format", "Format", "24h", ["24h", "12h"])]),
    ("durability_warn", "Durability Warnings", "survival", "Flashing alert and sound when armor or your held tool gets low.", "safe", (0.40, 0.20),
        [slider("threshold", "Warn below (%)", 10, 1, 50), toggle("sound", "Play sound", True)]),
]

# ---- planned modules (registered in UI, code still to be written) ------------
PLANNED = {
"combat": [
 ("Click Visualizer", "safe"), ("Aim Trainer", "singleplayer"), ("Target Tracking Visualizer", "singleplayer"),
 ("Hit Detection Statistics", "safe"), ("Knockback Visualizer", "safe"), ("Hurt-Time Indicator", "safe"),
 ("Target HUD", "safe"), ("Damage Numbers", "safe"), ("Health Indicator", "safe"), ("Armor Break Alert", "safe"),
 ("Block-Hit Trainer", "singleplayer"), ("Strafe Trainer", "singleplayer"), ("Rod Timing Trainer", "singleplayer"),
 ("Bow Charge Meter", "safe"), ("Projectile Prediction Practice", "singleplayer"), ("Pearl Cooldown HUD", "safe"),
 ("Item Cooldown HUD", "safe"), ("Sword Cooldown Bar", "safe"), ("Axe Shield-Break Indicator", "safe"),
 ("Shield Status HUD", "safe"), ("Gap Counter", "safe"), ("Potion Counter", "safe"), ("Soup Counter", "safe"),
 ("Hit Sound Customizer", "safe"), ("Hit Color Customizer", "safe"), ("Kill Counter", "safe"), ("Kill Streak Display", "safe"),
 ("Death Recap", "safe"), ("Fight Replay Log", "safe"), ("Duel Statistics", "safe"), ("Opponent Info", "safe"),
 ("Low Health Vignette", "safe"), ("Combat Timer HUD", "safe"), ("Reaction Time Tester", "singleplayer"),
 ("Strafe Pattern Analyzer", "safe"), ("Combo Heatmap", "safe"), ("Session Graphs", "safe"), ("PvP Warmup Routine", "singleplayer"),
 ("Fire Ticks Display", "safe"), ("Velocity Feedback HUD", "safe"), ("Hit Delay Graph", "safe"), ("Attack Indicator+", "safe"),
 ("Opponent Armor Viewer", "safe"), ("Bow Hit Counter", "safe"), ("Rod Hit Counter", "safe"), ("Arrow Damage Log", "safe"),
 ("Sumo Edge Warning", "safe"), ("Bridge Duel Stats", "safe"), ("Kit Layout Saver", "safe"), ("Match Timer", "safe"),
 ("Round Tracker", "safe"), ("Elo Tracker", "safe"), ("Ranked Notes", "safe"),
],
"crystal": [
 ("Crystal Placement Trainer", "singleplayer"), ("Crystal Break Timing Trainer", "singleplayer"), ("Anchor Charge Trainer", "singleplayer"),
 ("Crystal Damage Calculator", "singleplayer"), ("Totem Pop Counter", "safe"), ("Totem Pop Notifications", "safe"),
 ("Hotbar Swap Speed Tester", "singleplayer"), ("Crystal CPS Tracker", "safe"), ("Obsidian Placement Trainer", "singleplayer"),
 ("Explosion Radius Visualizer", "singleplayer"), ("Safe Block Highlighter", "singleplayer"), ("Crystal Practice Arena", "singleplayer"),
 ("Anchor Practice Arena", "singleplayer"), ("Pearl Phase Trainer", "singleplayer"), ("Self-Damage Estimator", "singleplayer"),
 ("Crystal Session Stats", "safe"), ("Pop Log", "safe"), ("Armor Damage Tracker", "safe"), ("Exp Bottle Counter", "safe"),
 ("Mending Repair Estimator", "safe"), ("Double-Hand Trainer", "singleplayer"), ("Offhand Totem Swap Trainer", "singleplayer"),
 ("Crystal Hit Sounds", "safe"), ("Crystal Kill Feed", "safe"), ("Inventory Kit Checker", "safe"),
],
"mace": [
 ("Mace Smash Trainer", "singleplayer"), ("Wind Charge Counter", "safe"), ("Wind Charge Cooldown HUD", "safe"),
 ("Elytra Dive Altitude HUD", "safe"), ("Breach Enchant Info", "safe"), ("Density Damage Calculator", "safe"),
 ("Smash Damage Log", "safe"), ("Mace Combo Counter", "safe"), ("Dive Height Trainer", "singleplayer"),
 ("Wind Burst Bounce Tracker", "safe"), ("Landing Point Preview", "singleplayer"), ("Mace Swap Timing Trainer", "singleplayer"),
 ("Fall Damage Warning", "safe"), ("Mace Hit Statistics", "safe"), ("Elytra Durability Alert", "safe"),
 ("Firework Counter", "safe"), ("Mace Practice Arena", "singleplayer"), ("Shield-Disable Timing Trainer", "singleplayer"),
 ("Mace Kill Feed", "safe"), ("Wind Charge Trajectory Practice", "singleplayer"), ("Smash Sound Customizer", "safe"),
 ("Vertical Speed Meter", "safe"), ("Mace Session Stats", "safe"), ("Pearl + Mace Drill", "singleplayer"),
 ("Elytra Swap Trainer", "singleplayer"), ("Mace Cooldown Bar", "safe"), ("Breach Armor Calculator", "safe"),
],
"spear": [
 ("Spear Charge Meter", "safe"), ("Spear Jab Timing Trainer", "singleplayer"), ("Lunge Enchant Tracker", "safe"),
 ("Spear Reach Display", "safe"), ("Spear Damage Log", "safe"), ("Mounted Charge Speed HUD", "safe"),
 ("Spear Hit Statistics", "safe"), ("Charge Release Trainer", "singleplayer"), ("Spear Combo Counter", "safe"),
 ("Spear Cooldown HUD", "safe"), ("Spear Practice Arena", "singleplayer"), ("Spear vs Shield Trainer", "singleplayer"),
 ("Spear + Mace Combo Drill", "singleplayer"), ("Spear/Mace Swap Trainer", "singleplayer"), ("Lunge Distance Visualizer", "singleplayer"),
 ("Spear Durability Alert", "safe"), ("Spear Kill Feed", "safe"), ("Spear Session Stats", "safe"),
 ("Mount Health HUD", "safe"), ("Mount Speed HUD", "safe"), ("Spear Hit Sounds", "safe"), ("Charge Distance Tracker", "safe"),
 ("Spear Tier Info", "safe"), ("Spear Warmup Routine", "singleplayer"), ("Spear Aim Practice", "singleplayer"),
],
"movement": [
 ("Toggle Sprint", "safe"), ("Toggle Sneak", "safe"), ("Speed Meter", "safe"), ("Momentum Graph", "safe"),
 ("Bridging Trainer", "singleplayer"), ("Parkour Timer", "safe"), ("Jump Height Display", "safe"), ("Elytra Speed HUD", "safe"),
 ("Boat Speed HUD", "safe"), ("Ice Speed HUD", "safe"), ("Strafe Visualizer", "safe"), ("Sprint Status Badge", "safe"),
 ("Fall Distance HUD", "safe"), ("Swim Speed HUD", "safe"), ("Movement Input Display", "safe"),
],
"player": [
 ("Nametag Customizer", "safe"), ("Own Nametag", "safe"), ("Saturation Display", "safe"), ("Hunger Overlay", "safe"),
 ("XP Level Tracker", "safe"), ("Health Text", "safe"), ("Absorption Display", "safe"), ("Air Bubbles Text", "safe"),
 ("Hotbar Lock", "safe"), ("Auto-Respawn Prompt", "safe"), ("Death Coordinates", "safe"), ("Session Playtime", "safe"),
 ("AFK Indicator", "safe"), ("Inventory Value Estimator", "safe"), ("Hand Item Info", "safe"), ("Effect Particles Toggle", "safe"),
 ("Skin Layer Toggles", "safe"), ("Cape Preview", "safe"), ("Hitbox Viewer", "safe"), ("Player Model Preview", "safe"),
],
"render": [
 ("Fullbright (Gamma)", "safe"), ("Zoom", "safe"), ("Freelook", "check-server"), ("Motion Blur", "safe"), ("Custom Sky Color", "safe"),
 ("Block Outline", "safe"), ("Item Physics", "safe"), ("Low Fire", "safe"), ("Low Shield", "safe"), ("No Hurt Cam", "safe"),
 ("Custom Hit Particles", "safe"), ("Hit Color", "safe"), ("Time Changer", "safe"), ("Weather Changer", "safe"),
 ("Chunk Borders+", "safe"), ("Light Level Overlay", "safe"), ("Entity Culling", "safe"), ("Particle Limiter", "safe"),
 ("Clear Water", "safe"), ("Smooth Camera Toggle", "safe"), ("Hand View Customizer", "safe"), ("Item Size", "safe"),
 ("Dynamic FOV Control", "safe"), ("Totem Animation Scale", "safe"), ("Screenshot Manager", "safe"), ("Pack Display", "safe"),
 ("Scoreboard Customizer", "safe"), ("Tab List Customizer", "safe"), ("Bossbar Customizer", "safe"), ("Title Scaler", "safe"),
],
"hud": [
 ("Speed HUD", "safe"), ("Server Address", "safe"), ("Day Counter", "safe"), ("Memory Usage", "safe"), ("TPS Estimate", "safe"),
 ("Arrow Counter", "safe"), ("Block Counter", "safe"), ("Inventory Preview", "safe"), ("Hotbar Durability", "safe"),
 ("Chat Timestamps", "safe"), ("Chat Customizer", "safe"), ("Saturation HUD", "safe"), ("Pack Info", "safe"), ("Session Timer", "safe"),
 ("Light Level HUD", "safe"), ("Chunk Info HUD", "safe"), ("Moon Phase HUD", "safe"), ("Weather HUD", "safe"),
 ("Custom Text Element", "safe"), ("Custom Image Element", "safe"), ("Notification Center", "safe"),
],
"world": [
 ("World Information", "safe"), ("Waypoint Manager", "safe"), ("Death Waypoint", "safe"), ("Minimap", "check-server"),
 ("Biome Finder (Explored)", "safe"), ("Slime Chunk Viewer", "singleplayer"), ("Spawn Chunk Viewer", "safe"),
 ("Structure Notes", "safe"), ("Portal Linker", "safe"), ("Nether Coordinate Converter", "safe"), ("World Border HUD", "safe"),
 ("Explored Area Tracker", "safe"), ("Location Bookmarks", "safe"), ("Screenshot Location Tagger", "safe"),
 ("Height Map Viewer", "singleplayer"), ("Light Source Planner", "safe"), ("Mob Spawn Checker", "safe"),
 ("Village Info", "safe"), ("Seed-Free Ore Notes", "safe"), ("Server World Notes", "safe"),
],
"survival": [
 ("Inventory Management", "check-server"), ("Auto-Sorting", "check-server"), ("Resource Tracker", "safe"), ("Mining Statistics", "safe"),
 ("Farming Statistics", "safe"), ("Crafting Calculator", "safe"), ("Recipe Planner", "safe"), ("Storage Organizer", "check-server"),
 ("Chest Content Search", "safe"), ("Chest Labels", "safe"), ("Shulker Preview", "safe"), ("Item Tooltip+", "safe"),
 ("Food Value Tooltip", "safe"), ("Enchant Info Tooltip", "safe"), ("Custom Alerts", "safe"), ("Low Health Alert", "safe"),
 ("Hunger Alert", "safe"), ("Inventory Full Alert", "safe"), ("Tool Break Alert", "safe"), ("Night-Fall Alert", "safe"),
 ("Phantom Timer", "safe"), ("Raid Tracker", "safe"), ("Trading Helper", "safe"), ("Villager Trade Notes", "safe"),
 ("Breeding Cooldown Timer", "safe"), ("Crop Growth Viewer", "safe"), ("Furnace Timer", "safe"), ("Brewing Helper", "safe"),
 ("Enchanting Planner", "safe"), ("Anvil Cost Calculator", "safe"), ("XP Farm Rate", "safe"), ("Item Pickup Log", "safe"),
 ("Block Break Log", "safe"), ("Ore Session Counter", "safe"), ("Elytra Repair Planner", "safe"), ("Beacon Range Viewer", "safe"),
 ("Fishing Statistics", "safe"), ("Loot Log", "safe"), ("Build Material Calculator", "safe"), ("Schematic Material List", "safe"),
 ("Tool Efficiency Info", "safe"), ("Mending Tracker", "safe"), ("Totem Reminder", "safe"), ("Bed Respawn Tracker", "safe"),
 ("Hotbar Presets", "check-server"), ("Inventory Snapshots", "safe"), ("Container Statistics", "safe"), ("Resource Goals", "safe"),
 ("Daily Playtime Goals", "safe"), ("Performance Optimizer", "safe"), ("Render Distance Presets", "safe"), ("FPS Limiter", "safe"),
 ("Memory Cleaner", "safe"), ("Custom HUD Builder", "safe"), ("Storage Value Calculator", "safe"), ("Trial Chamber Tracker", "safe"),
 ("Ominous Bottle Timer", "safe"), ("Armor Trim Preview", "safe"), ("Snow Golem Timer", "safe"),
 ("Torch Counter", "safe"), ("Food Counter", "safe"), ("Potion Brewing Log", "safe"), ("Stack Size Viewer", "safe"),
 ("Item Despawn Timer", "safe"), ("Pet Tracker", "safe"), ("Horse Stats Viewer", "safe"), ("Map Art Helper", "safe"),
 ("Redstone Tick Display", "safe"), ("Composter Helper", "safe"), ("Bee Nest Viewer", "safe"), ("Copper Age Tracker", "safe"),
],
"misc": [
 ("Discord Rich Presence", "safe"), ("Auto-GG Message Prompt", "safe"), ("Chat Filter", "safe"),
 ("Name Highlighting", "safe"), ("Friend List", "safe"), ("Party Notes", "safe"), ("Screenshot Uploader", "safe"),
 ("Replay Marker", "safe"), ("Clip Bookmark Hotkey", "safe"), ("Config Sharing", "safe"), ("Server Rules Notes", "safe"),
 ("Keybind Conflict Checker", "safe"), ("Crash Report Helper", "safe"), ("Startup Sound", "safe"),
],
}

def slug(s): return re.sub(r"[^a-z0-9]+", "_", s.lower()).strip("_")

def main():
    modules, seen = [], set()
    for mid, name, cat, desc, safety, hud, settings in IMPLEMENTED:
        m = {"id": mid, "name": name, "category": cat, "description": desc, "status": "implemented",
             "safety": safety, "hud": hud is not None, "settings": (HUD_BASE + settings) if hud else settings}
        if hud: m["defaultPos"] = {"x": hud[0], "y": hud[1]}
        modules.append(m); seen.add(mid)
    for cat, items in PLANNED.items():
        for name, safety in items:
            mid = slug(name)
            if mid in seen: mid = f"{cat}_{mid}"
            assert mid not in seen, mid
            seen.add(mid)
            modules.append({"id": mid, "name": name, "category": cat, "description": "", "status": "planned",
                            "safety": safety, "hud": False, "settings": []})
    out = {"version": 1, "categories": [{"id": c, "name": n} for c, n in CATEGORIES], "modules": modules}
    root = pathlib.Path(__file__).resolve().parent.parent
    (root / "shared" / "modules.json").write_text(json.dumps(out, indent=1))
    pvp = sum(1 for m in modules if m["category"] in ("combat", "crystal", "mace", "spear"))
    surv = sum(1 for m in modules if m["category"] in ("survival", "world"))
    impl = sum(1 for m in modules if m["status"] == "implemented")
    print(f"total={len(modules)} pvp={pvp} survival+world={surv} implemented={impl}")

if __name__ == "__main__":
    main()
