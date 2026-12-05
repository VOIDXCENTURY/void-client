window.VOID_REGISTRY = {
 "version": 1,
 "categories": [
  {
   "id": "combat",
   "name": "Combat"
  },
  {
   "id": "crystal",
   "name": "Crystal PvP"
  },
  {
   "id": "mace",
   "name": "Mace PvP"
  },
  {
   "id": "spear",
   "name": "Spear PvP"
  },
  {
   "id": "movement",
   "name": "Movement"
  },
  {
   "id": "player",
   "name": "Player"
  },
  {
   "id": "render",
   "name": "Render"
  },
  {
   "id": "hud",
   "name": "HUD"
  },
  {
   "id": "world",
   "name": "World"
  },
  {
   "id": "survival",
   "name": "Survival"
  },
  {
   "id": "misc",
   "name": "Miscellaneous"
  },
  {
   "id": "settings",
   "name": "Settings"
  }
 ],
 "modules": [
  {
   "id": "wtap_trainer",
   "name": "W-Tap Trainer",
   "category": "combat",
   "description": "Grades every hit on whether you reset sprint by releasing W since your last hit.",
   "status": "implemented",
   "safety": "safe",
   "hud": true,
   "settings": [
    {
     "key": "scale",
     "label": "Scale",
     "type": "slider",
     "default": 1.0,
     "min": 0.5,
     "max": 2.5,
     "step": 0.05
    },
    {
     "key": "background",
     "label": "Background",
     "type": "toggle",
     "default": true
    },
    {
     "key": "textColor",
     "label": "Text Color",
     "type": "color",
     "default": "#E9E4F5"
    },
    {
     "key": "showRate",
     "label": "Show success rate",
     "type": "toggle",
     "default": true
    },
    {
     "key": "fadeMs",
     "label": "Feedback duration (ms)",
     "type": "slider",
     "default": 900,
     "min": 200,
     "max": 3000,
     "step": 50
    }
   ],
   "defaultPos": {
    "x": 0.42,
    "y": 0.62
   }
  },
  {
   "id": "stap_trainer",
   "name": "S-Tap Trainer",
   "category": "combat",
   "description": "Grades every hit on whether you tapped S to create spacing since your last hit.",
   "status": "implemented",
   "safety": "safe",
   "hud": true,
   "settings": [
    {
     "key": "scale",
     "label": "Scale",
     "type": "slider",
     "default": 1.0,
     "min": 0.5,
     "max": 2.5,
     "step": 0.05
    },
    {
     "key": "background",
     "label": "Background",
     "type": "toggle",
     "default": true
    },
    {
     "key": "textColor",
     "label": "Text Color",
     "type": "color",
     "default": "#E9E4F5"
    },
    {
     "key": "showRate",
     "label": "Show success rate",
     "type": "toggle",
     "default": true
    },
    {
     "key": "fadeMs",
     "label": "Feedback duration (ms)",
     "type": "slider",
     "default": 900,
     "min": 200,
     "max": 3000,
     "step": 50
    }
   ],
   "defaultPos": {
    "x": 0.42,
    "y": 0.66
   }
  },
  {
   "id": "sprint_reset",
   "name": "Sprint Reset Indicator",
   "category": "combat",
   "description": "Shows your live sprint state and flags hits landed without a fresh sprint.",
   "status": "implemented",
   "safety": "safe",
   "hud": true,
   "settings": [
    {
     "key": "scale",
     "label": "Scale",
     "type": "slider",
     "default": 1.0,
     "min": 0.5,
     "max": 2.5,
     "step": 0.05
    },
    {
     "key": "background",
     "label": "Background",
     "type": "toggle",
     "default": true
    },
    {
     "key": "textColor",
     "label": "Text Color",
     "type": "color",
     "default": "#E9E4F5"
    },
    {
     "key": "onlyInCombat",
     "label": "Only show in combat",
     "type": "toggle",
     "default": true
    }
   ],
   "defaultPos": {
    "x": 0.42,
    "y": 0.7
   }
  },
  {
   "id": "jump_reset",
   "name": "Jump Reset Trainer",
   "category": "combat",
   "description": "When you take knockback, rates your jump timing as perfect, early, late or missed.",
   "status": "implemented",
   "safety": "safe",
   "hud": true,
   "settings": [
    {
     "key": "scale",
     "label": "Scale",
     "type": "slider",
     "default": 1.0,
     "min": 0.5,
     "max": 2.5,
     "step": 0.05
    },
    {
     "key": "background",
     "label": "Background",
     "type": "toggle",
     "default": true
    },
    {
     "key": "textColor",
     "label": "Text Color",
     "type": "color",
     "default": "#E9E4F5"
    },
    {
     "key": "windowTicks",
     "label": "Grading window (ticks)",
     "type": "slider",
     "default": 2,
     "min": 1,
     "max": 4,
     "step": 1
    },
    {
     "key": "fadeMs",
     "label": "Feedback duration (ms)",
     "type": "slider",
     "default": 1200,
     "min": 200,
     "max": 3000,
     "step": 50
    }
   ],
   "defaultPos": {
    "x": 0.42,
    "y": 0.74
   }
  },
  {
   "id": "hit_timing",
   "name": "Hit Timing Trainer",
   "category": "combat",
   "description": "Shows attack-cooldown charge at the moment of each hit and rates it.",
   "status": "implemented",
   "safety": "safe",
   "hud": true,
   "settings": [
    {
     "key": "scale",
     "label": "Scale",
     "type": "slider",
     "default": 1.0,
     "min": 0.5,
     "max": 2.5,
     "step": 0.05
    },
    {
     "key": "background",
     "label": "Background",
     "type": "toggle",
     "default": true
    },
    {
     "key": "textColor",
     "label": "Text Color",
     "type": "color",
     "default": "#E9E4F5"
    },
    {
     "key": "perfectAt",
     "label": "Perfect threshold (%)",
     "type": "slider",
     "default": 95,
     "min": 80,
     "max": 100,
     "step": 1
    },
    {
     "key": "showHistory",
     "label": "Show last 5 hits",
     "type": "toggle",
     "default": true
    }
   ],
   "defaultPos": {
    "x": 0.42,
    "y": 0.78
   }
  },
  {
   "id": "combo_counter",
   "name": "Combo Counter",
   "category": "combat",
   "description": "Counts consecutive hits before you get hit or the combo times out.",
   "status": "implemented",
   "safety": "safe",
   "hud": true,
   "settings": [
    {
     "key": "scale",
     "label": "Scale",
     "type": "slider",
     "default": 1.0,
     "min": 0.5,
     "max": 2.5,
     "step": 0.05
    },
    {
     "key": "background",
     "label": "Background",
     "type": "toggle",
     "default": true
    },
    {
     "key": "textColor",
     "label": "Text Color",
     "type": "color",
     "default": "#E9E4F5"
    },
    {
     "key": "timeoutMs",
     "label": "Combo timeout (ms)",
     "type": "slider",
     "default": 2000,
     "min": 500,
     "max": 5000,
     "step": 100
    },
    {
     "key": "showBest",
     "label": "Show best combo",
     "type": "toggle",
     "default": true
    }
   ],
   "defaultPos": {
    "x": 0.02,
    "y": 0.4
   }
  },
  {
   "id": "cps_counter",
   "name": "CPS Counter",
   "category": "combat",
   "description": "Left and right clicks per second.",
   "status": "implemented",
   "safety": "safe",
   "hud": true,
   "settings": [
    {
     "key": "scale",
     "label": "Scale",
     "type": "slider",
     "default": 1.0,
     "min": 0.5,
     "max": 2.5,
     "step": 0.05
    },
    {
     "key": "background",
     "label": "Background",
     "type": "toggle",
     "default": true
    },
    {
     "key": "textColor",
     "label": "Text Color",
     "type": "color",
     "default": "#E9E4F5"
    },
    {
     "key": "showRight",
     "label": "Show right CPS",
     "type": "toggle",
     "default": true
    }
   ],
   "defaultPos": {
    "x": 0.02,
    "y": 0.3
   }
  },
  {
   "id": "reach_display",
   "name": "Reach Display",
   "category": "combat",
   "description": "Distance from your eyes to the point you hit.",
   "status": "implemented",
   "safety": "safe",
   "hud": true,
   "settings": [
    {
     "key": "scale",
     "label": "Scale",
     "type": "slider",
     "default": 1.0,
     "min": 0.5,
     "max": 2.5,
     "step": 0.05
    },
    {
     "key": "background",
     "label": "Background",
     "type": "toggle",
     "default": true
    },
    {
     "key": "textColor",
     "label": "Text Color",
     "type": "color",
     "default": "#E9E4F5"
    },
    {
     "key": "decimals",
     "label": "Decimals",
     "type": "slider",
     "default": 2,
     "min": 0,
     "max": 3,
     "step": 1
    },
    {
     "key": "holdMs",
     "label": "Hold time (ms)",
     "type": "slider",
     "default": 2000,
     "min": 300,
     "max": 5000,
     "step": 100
    }
   ],
   "defaultPos": {
    "x": 0.02,
    "y": 0.35
   }
  },
  {
   "id": "keystrokes",
   "name": "Keystrokes",
   "category": "combat",
   "description": "WASD, jump and mouse buttons with press highlights and CPS.",
   "status": "implemented",
   "safety": "safe",
   "hud": true,
   "settings": [
    {
     "key": "scale",
     "label": "Scale",
     "type": "slider",
     "default": 1.0,
     "min": 0.5,
     "max": 2.5,
     "step": 0.05
    },
    {
     "key": "background",
     "label": "Background",
     "type": "toggle",
     "default": true
    },
    {
     "key": "textColor",
     "label": "Text Color",
     "type": "color",
     "default": "#E9E4F5"
    },
    {
     "key": "pressColor",
     "label": "Pressed color",
     "type": "color",
     "default": "#A855F7"
    },
    {
     "key": "showMouse",
     "label": "Show mouse buttons",
     "type": "toggle",
     "default": true
    },
    {
     "key": "showSpace",
     "label": "Show space bar",
     "type": "toggle",
     "default": true
    }
   ],
   "defaultPos": {
    "x": 0.02,
    "y": 0.55
   }
  },
  {
   "id": "combat_stats",
   "name": "Combat Statistics",
   "category": "combat",
   "description": "Session swings, hits, accuracy, best combo and average reach.",
   "status": "implemented",
   "safety": "safe",
   "hud": true,
   "settings": [
    {
     "key": "scale",
     "label": "Scale",
     "type": "slider",
     "default": 1.0,
     "min": 0.5,
     "max": 2.5,
     "step": 0.05
    },
    {
     "key": "background",
     "label": "Background",
     "type": "toggle",
     "default": true
    },
    {
     "key": "textColor",
     "label": "Text Color",
     "type": "color",
     "default": "#E9E4F5"
    },
    {
     "key": "resetOnWorld",
     "label": "Reset when changing world",
     "type": "toggle",
     "default": true
    }
   ],
   "defaultPos": {
    "x": 0.78,
    "y": 0.4
   }
  },
  {
   "id": "crosshair",
   "name": "Custom Crosshair",
   "category": "combat",
   "description": "Replaces the vanilla crosshair with a configurable one.",
   "status": "implemented",
   "safety": "safe",
   "hud": false,
   "settings": [
    {
     "key": "style",
     "label": "Style",
     "type": "mode",
     "default": "Cross",
     "options": [
      "Cross",
      "Dot",
      "Circle",
      "T-Shape"
     ]
    },
    {
     "key": "size",
     "label": "Size",
     "type": "slider",
     "default": 5,
     "min": 1,
     "max": 15,
     "step": 1
    },
    {
     "key": "gap",
     "label": "Gap",
     "type": "slider",
     "default": 2,
     "min": 0,
     "max": 8,
     "step": 1
    },
    {
     "key": "thickness",
     "label": "Thickness",
     "type": "slider",
     "default": 1,
     "min": 1,
     "max": 4,
     "step": 1
    },
    {
     "key": "color",
     "label": "Color",
     "type": "color",
     "default": "#A855F7"
    },
    {
     "key": "cooldownTint",
     "label": "Tint red while on cooldown",
     "type": "toggle",
     "default": true
    }
   ]
  },
  {
   "id": "totem_counter",
   "name": "Totem Counter",
   "category": "crystal",
   "description": "Totems of Undying in your inventory, red when you're on your last one.",
   "status": "implemented",
   "safety": "safe",
   "hud": true,
   "settings": [
    {
     "key": "scale",
     "label": "Scale",
     "type": "slider",
     "default": 1.0,
     "min": 0.5,
     "max": 2.5,
     "step": 0.05
    },
    {
     "key": "background",
     "label": "Background",
     "type": "toggle",
     "default": true
    },
    {
     "key": "textColor",
     "label": "Text Color",
     "type": "color",
     "default": "#E9E4F5"
    },
    {
     "key": "warnAt",
     "label": "Warn at or below",
     "type": "slider",
     "default": 1,
     "min": 0,
     "max": 5,
     "step": 1
    }
   ],
   "defaultPos": {
    "x": 0.48,
    "y": 0.86
   }
  },
  {
   "id": "crystal_counter",
   "name": "Crystal & Obsidian Counter",
   "category": "crystal",
   "description": "End crystals, obsidian and respawn anchors carried.",
   "status": "implemented",
   "safety": "safe",
   "hud": true,
   "settings": [
    {
     "key": "scale",
     "label": "Scale",
     "type": "slider",
     "default": 1.0,
     "min": 0.5,
     "max": 2.5,
     "step": 0.05
    },
    {
     "key": "background",
     "label": "Background",
     "type": "toggle",
     "default": true
    },
    {
     "key": "textColor",
     "label": "Text Color",
     "type": "color",
     "default": "#E9E4F5"
    }
   ],
   "defaultPos": {
    "x": 0.53,
    "y": 0.86
   }
  },
  {
   "id": "mace_fall",
   "name": "Mace Fall Damage Display",
   "category": "mace",
   "description": "While holding a mace: current fall distance and the vanilla smash bonus it would add.",
   "status": "implemented",
   "safety": "safe",
   "hud": true,
   "settings": [
    {
     "key": "scale",
     "label": "Scale",
     "type": "slider",
     "default": 1.0,
     "min": 0.5,
     "max": 2.5,
     "step": 0.05
    },
    {
     "key": "background",
     "label": "Background",
     "type": "toggle",
     "default": true
    },
    {
     "key": "textColor",
     "label": "Text Color",
     "type": "color",
     "default": "#E9E4F5"
    },
    {
     "key": "onlyFalling",
     "label": "Only while falling",
     "type": "toggle",
     "default": true
    }
   ],
   "defaultPos": {
    "x": 0.6,
    "y": 0.52
   }
  },
  {
   "id": "coordinates",
   "name": "Coordinates HUD",
   "category": "hud",
   "description": "XYZ, biome and Nether/Overworld converted coordinates.",
   "status": "implemented",
   "safety": "safe",
   "hud": true,
   "settings": [
    {
     "key": "scale",
     "label": "Scale",
     "type": "slider",
     "default": 1.0,
     "min": 0.5,
     "max": 2.5,
     "step": 0.05
    },
    {
     "key": "background",
     "label": "Background",
     "type": "toggle",
     "default": true
    },
    {
     "key": "textColor",
     "label": "Text Color",
     "type": "color",
     "default": "#E9E4F5"
    },
    {
     "key": "netherConvert",
     "label": "Show converted coords",
     "type": "toggle",
     "default": true
    },
    {
     "key": "showBiome",
     "label": "Show biome",
     "type": "toggle",
     "default": false
    }
   ],
   "defaultPos": {
    "x": 0.02,
    "y": 0.02
   }
  },
  {
   "id": "direction",
   "name": "Direction HUD",
   "category": "hud",
   "description": "Facing direction and exact yaw/pitch.",
   "status": "implemented",
   "safety": "safe",
   "hud": true,
   "settings": [
    {
     "key": "scale",
     "label": "Scale",
     "type": "slider",
     "default": 1.0,
     "min": 0.5,
     "max": 2.5,
     "step": 0.05
    },
    {
     "key": "background",
     "label": "Background",
     "type": "toggle",
     "default": true
    },
    {
     "key": "textColor",
     "label": "Text Color",
     "type": "color",
     "default": "#E9E4F5"
    },
    {
     "key": "showPitch",
     "label": "Show pitch",
     "type": "toggle",
     "default": false
    }
   ],
   "defaultPos": {
    "x": 0.02,
    "y": 0.1
   }
  },
  {
   "id": "armor_hud",
   "name": "Armor HUD",
   "category": "hud",
   "description": "Worn armor and held item with durability.",
   "status": "implemented",
   "safety": "safe",
   "hud": true,
   "settings": [
    {
     "key": "scale",
     "label": "Scale",
     "type": "slider",
     "default": 1.0,
     "min": 0.5,
     "max": 2.5,
     "step": 0.05
    },
    {
     "key": "background",
     "label": "Background",
     "type": "toggle",
     "default": true
    },
    {
     "key": "textColor",
     "label": "Text Color",
     "type": "color",
     "default": "#E9E4F5"
    },
    {
     "key": "durability",
     "label": "Durability format",
     "type": "mode",
     "default": "Percent",
     "options": [
      "Percent",
      "Value",
      "Bar"
     ]
    },
    {
     "key": "showHeld",
     "label": "Include held item",
     "type": "toggle",
     "default": true
    }
   ],
   "defaultPos": {
    "x": 0.86,
    "y": 0.7
   }
  },
  {
   "id": "potion_hud",
   "name": "Potion Effect Tracker",
   "category": "hud",
   "description": "Active effects with level and time left; blinks when about to expire.",
   "status": "implemented",
   "safety": "safe",
   "hud": true,
   "settings": [
    {
     "key": "scale",
     "label": "Scale",
     "type": "slider",
     "default": 1.0,
     "min": 0.5,
     "max": 2.5,
     "step": 0.05
    },
    {
     "key": "background",
     "label": "Background",
     "type": "toggle",
     "default": true
    },
    {
     "key": "textColor",
     "label": "Text Color",
     "type": "color",
     "default": "#E9E4F5"
    },
    {
     "key": "blinkBelow",
     "label": "Blink below (s)",
     "type": "slider",
     "default": 10,
     "min": 0,
     "max": 60,
     "step": 1
    }
   ],
   "defaultPos": {
    "x": 0.8,
    "y": 0.2
   }
  },
  {
   "id": "fps_display",
   "name": "FPS Display",
   "category": "hud",
   "description": "Frames per second.",
   "status": "implemented",
   "safety": "safe",
   "hud": true,
   "settings": [
    {
     "key": "scale",
     "label": "Scale",
     "type": "slider",
     "default": 1.0,
     "min": 0.5,
     "max": 2.5,
     "step": 0.05
    },
    {
     "key": "background",
     "label": "Background",
     "type": "toggle",
     "default": true
    },
    {
     "key": "textColor",
     "label": "Text Color",
     "type": "color",
     "default": "#E9E4F5"
    }
   ],
   "defaultPos": {
    "x": 0.02,
    "y": 0.15
   }
  },
  {
   "id": "ping_display",
   "name": "Ping Display",
   "category": "hud",
   "description": "Your latency to the server.",
   "status": "implemented",
   "safety": "safe",
   "hud": true,
   "settings": [
    {
     "key": "scale",
     "label": "Scale",
     "type": "slider",
     "default": 1.0,
     "min": 0.5,
     "max": 2.5,
     "step": 0.05
    },
    {
     "key": "background",
     "label": "Background",
     "type": "toggle",
     "default": true
    },
    {
     "key": "textColor",
     "label": "Text Color",
     "type": "color",
     "default": "#E9E4F5"
    }
   ],
   "defaultPos": {
    "x": 0.02,
    "y": 0.2
   }
  },
  {
   "id": "clock",
   "name": "Clock",
   "category": "hud",
   "description": "Real-world time.",
   "status": "implemented",
   "safety": "safe",
   "hud": true,
   "settings": [
    {
     "key": "scale",
     "label": "Scale",
     "type": "slider",
     "default": 1.0,
     "min": 0.5,
     "max": 2.5,
     "step": 0.05
    },
    {
     "key": "background",
     "label": "Background",
     "type": "toggle",
     "default": true
    },
    {
     "key": "textColor",
     "label": "Text Color",
     "type": "color",
     "default": "#E9E4F5"
    },
    {
     "key": "format",
     "label": "Format",
     "type": "mode",
     "default": "24h",
     "options": [
      "24h",
      "12h"
     ]
    }
   ],
   "defaultPos": {
    "x": 0.02,
    "y": 0.25
   }
  },
  {
   "id": "durability_warn",
   "name": "Durability Warnings",
   "category": "survival",
   "description": "Flashing alert and sound when armor or your held tool gets low.",
   "status": "implemented",
   "safety": "safe",
   "hud": true,
   "settings": [
    {
     "key": "scale",
     "label": "Scale",
     "type": "slider",
     "default": 1.0,
     "min": 0.5,
     "max": 2.5,
     "step": 0.05
    },
    {
     "key": "background",
     "label": "Background",
     "type": "toggle",
     "default": true
    },
    {
     "key": "textColor",
     "label": "Text Color",
     "type": "color",
     "default": "#E9E4F5"
    },
    {
     "key": "threshold",
     "label": "Warn below (%)",
     "type": "slider",
     "default": 10,
     "min": 1,
     "max": 50,
     "step": 1
    },
    {
     "key": "sound",
     "label": "Play sound",
     "type": "toggle",
     "default": true
    }
   ],
   "defaultPos": {
    "x": 0.4,
    "y": 0.2
   }
  },
  {
   "id": "click_visualizer",
   "name": "Click Visualizer",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "aim_trainer",
   "name": "Aim Trainer",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "target_tracking_visualizer",
   "name": "Target Tracking Visualizer",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "hit_detection_statistics",
   "name": "Hit Detection Statistics",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "knockback_visualizer",
   "name": "Knockback Visualizer",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "hurt_time_indicator",
   "name": "Hurt-Time Indicator",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "target_hud",
   "name": "Target HUD",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "damage_numbers",
   "name": "Damage Numbers",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "health_indicator",
   "name": "Health Indicator",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "armor_break_alert",
   "name": "Armor Break Alert",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "block_hit_trainer",
   "name": "Block-Hit Trainer",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "strafe_trainer",
   "name": "Strafe Trainer",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "rod_timing_trainer",
   "name": "Rod Timing Trainer",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "bow_charge_meter",
   "name": "Bow Charge Meter",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "projectile_prediction_practice",
   "name": "Projectile Prediction Practice",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "pearl_cooldown_hud",
   "name": "Pearl Cooldown HUD",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "item_cooldown_hud",
   "name": "Item Cooldown HUD",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "sword_cooldown_bar",
   "name": "Sword Cooldown Bar",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "axe_shield_break_indicator",
   "name": "Axe Shield-Break Indicator",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "shield_status_hud",
   "name": "Shield Status HUD",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "gap_counter",
   "name": "Gap Counter",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "potion_counter",
   "name": "Potion Counter",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "soup_counter",
   "name": "Soup Counter",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "hit_sound_customizer",
   "name": "Hit Sound Customizer",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "hit_color_customizer",
   "name": "Hit Color Customizer",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "kill_counter",
   "name": "Kill Counter",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "kill_streak_display",
   "name": "Kill Streak Display",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "death_recap",
   "name": "Death Recap",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "fight_replay_log",
   "name": "Fight Replay Log",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "duel_statistics",
   "name": "Duel Statistics",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "opponent_info",
   "name": "Opponent Info",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "low_health_vignette",
   "name": "Low Health Vignette",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "combat_timer_hud",
   "name": "Combat Timer HUD",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "reaction_time_tester",
   "name": "Reaction Time Tester",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "strafe_pattern_analyzer",
   "name": "Strafe Pattern Analyzer",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "combo_heatmap",
   "name": "Combo Heatmap",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "session_graphs",
   "name": "Session Graphs",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "pvp_warmup_routine",
   "name": "PvP Warmup Routine",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "fire_ticks_display",
   "name": "Fire Ticks Display",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "velocity_feedback_hud",
   "name": "Velocity Feedback HUD",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "hit_delay_graph",
   "name": "Hit Delay Graph",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "attack_indicator",
   "name": "Attack Indicator+",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "opponent_armor_viewer",
   "name": "Opponent Armor Viewer",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "bow_hit_counter",
   "name": "Bow Hit Counter",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "rod_hit_counter",
   "name": "Rod Hit Counter",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "arrow_damage_log",
   "name": "Arrow Damage Log",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "sumo_edge_warning",
   "name": "Sumo Edge Warning",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "bridge_duel_stats",
   "name": "Bridge Duel Stats",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "kit_layout_saver",
   "name": "Kit Layout Saver",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "match_timer",
   "name": "Match Timer",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "round_tracker",
   "name": "Round Tracker",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "elo_tracker",
   "name": "Elo Tracker",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "ranked_notes",
   "name": "Ranked Notes",
   "category": "combat",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "crystal_placement_trainer",
   "name": "Crystal Placement Trainer",
   "category": "crystal",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "crystal_break_timing_trainer",
   "name": "Crystal Break Timing Trainer",
   "category": "crystal",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "anchor_charge_trainer",
   "name": "Anchor Charge Trainer",
   "category": "crystal",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "crystal_damage_calculator",
   "name": "Crystal Damage Calculator",
   "category": "crystal",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "totem_pop_counter",
   "name": "Totem Pop Counter",
   "category": "crystal",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "totem_pop_notifications",
   "name": "Totem Pop Notifications",
   "category": "crystal",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "hotbar_swap_speed_tester",
   "name": "Hotbar Swap Speed Tester",
   "category": "crystal",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "crystal_cps_tracker",
   "name": "Crystal CPS Tracker",
   "category": "crystal",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "obsidian_placement_trainer",
   "name": "Obsidian Placement Trainer",
   "category": "crystal",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "explosion_radius_visualizer",
   "name": "Explosion Radius Visualizer",
   "category": "crystal",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "safe_block_highlighter",
   "name": "Safe Block Highlighter",
   "category": "crystal",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "crystal_practice_arena",
   "name": "Crystal Practice Arena",
   "category": "crystal",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "anchor_practice_arena",
   "name": "Anchor Practice Arena",
   "category": "crystal",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "pearl_phase_trainer",
   "name": "Pearl Phase Trainer",
   "category": "crystal",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "self_damage_estimator",
   "name": "Self-Damage Estimator",
   "category": "crystal",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "crystal_session_stats",
   "name": "Crystal Session Stats",
   "category": "crystal",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "pop_log",
   "name": "Pop Log",
   "category": "crystal",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "armor_damage_tracker",
   "name": "Armor Damage Tracker",
   "category": "crystal",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "exp_bottle_counter",
   "name": "Exp Bottle Counter",
   "category": "crystal",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "mending_repair_estimator",
   "name": "Mending Repair Estimator",
   "category": "crystal",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "double_hand_trainer",
   "name": "Double-Hand Trainer",
   "category": "crystal",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "offhand_totem_swap_trainer",
   "name": "Offhand Totem Swap Trainer",
   "category": "crystal",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "crystal_hit_sounds",
   "name": "Crystal Hit Sounds",
   "category": "crystal",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "crystal_kill_feed",
   "name": "Crystal Kill Feed",
   "category": "crystal",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "inventory_kit_checker",
   "name": "Inventory Kit Checker",
   "category": "crystal",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "mace_smash_trainer",
   "name": "Mace Smash Trainer",
   "category": "mace",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "wind_charge_counter",
   "name": "Wind Charge Counter",
   "category": "mace",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "wind_charge_cooldown_hud",
   "name": "Wind Charge Cooldown HUD",
   "category": "mace",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "elytra_dive_altitude_hud",
   "name": "Elytra Dive Altitude HUD",
   "category": "mace",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "breach_enchant_info",
   "name": "Breach Enchant Info",
   "category": "mace",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "density_damage_calculator",
   "name": "Density Damage Calculator",
   "category": "mace",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "smash_damage_log",
   "name": "Smash Damage Log",
   "category": "mace",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "mace_combo_counter",
   "name": "Mace Combo Counter",
   "category": "mace",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "dive_height_trainer",
   "name": "Dive Height Trainer",
   "category": "mace",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "wind_burst_bounce_tracker",
   "name": "Wind Burst Bounce Tracker",
   "category": "mace",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "landing_point_preview",
   "name": "Landing Point Preview",
   "category": "mace",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "mace_swap_timing_trainer",
   "name": "Mace Swap Timing Trainer",
   "category": "mace",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "fall_damage_warning",
   "name": "Fall Damage Warning",
   "category": "mace",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "mace_hit_statistics",
   "name": "Mace Hit Statistics",
   "category": "mace",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "elytra_durability_alert",
   "name": "Elytra Durability Alert",
   "category": "mace",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "firework_counter",
   "name": "Firework Counter",
   "category": "mace",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "mace_practice_arena",
   "name": "Mace Practice Arena",
   "category": "mace",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "shield_disable_timing_trainer",
   "name": "Shield-Disable Timing Trainer",
   "category": "mace",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "mace_kill_feed",
   "name": "Mace Kill Feed",
   "category": "mace",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "wind_charge_trajectory_practice",
   "name": "Wind Charge Trajectory Practice",
   "category": "mace",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "smash_sound_customizer",
   "name": "Smash Sound Customizer",
   "category": "mace",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "vertical_speed_meter",
   "name": "Vertical Speed Meter",
   "category": "mace",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "mace_session_stats",
   "name": "Mace Session Stats",
   "category": "mace",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "pearl_mace_drill",
   "name": "Pearl + Mace Drill",
   "category": "mace",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "elytra_swap_trainer",
   "name": "Elytra Swap Trainer",
   "category": "mace",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "mace_cooldown_bar",
   "name": "Mace Cooldown Bar",
   "category": "mace",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "breach_armor_calculator",
   "name": "Breach Armor Calculator",
   "category": "mace",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "spear_charge_meter",
   "name": "Spear Charge Meter",
   "category": "spear",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "spear_jab_timing_trainer",
   "name": "Spear Jab Timing Trainer",
   "category": "spear",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "lunge_enchant_tracker",
   "name": "Lunge Enchant Tracker",
   "category": "spear",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "spear_reach_display",
   "name": "Spear Reach Display",
   "category": "spear",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "spear_damage_log",
   "name": "Spear Damage Log",
   "category": "spear",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "mounted_charge_speed_hud",
   "name": "Mounted Charge Speed HUD",
   "category": "spear",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "spear_hit_statistics",
   "name": "Spear Hit Statistics",
   "category": "spear",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "charge_release_trainer",
   "name": "Charge Release Trainer",
   "category": "spear",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "spear_combo_counter",
   "name": "Spear Combo Counter",
   "category": "spear",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "spear_cooldown_hud",
   "name": "Spear Cooldown HUD",
   "category": "spear",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "spear_practice_arena",
   "name": "Spear Practice Arena",
   "category": "spear",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "spear_vs_shield_trainer",
   "name": "Spear vs Shield Trainer",
   "category": "spear",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "spear_mace_combo_drill",
   "name": "Spear + Mace Combo Drill",
   "category": "spear",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "spear_mace_swap_trainer",
   "name": "Spear/Mace Swap Trainer",
   "category": "spear",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "lunge_distance_visualizer",
   "name": "Lunge Distance Visualizer",
   "category": "spear",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "spear_durability_alert",
   "name": "Spear Durability Alert",
   "category": "spear",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "spear_kill_feed",
   "name": "Spear Kill Feed",
   "category": "spear",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "spear_session_stats",
   "name": "Spear Session Stats",
   "category": "spear",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "mount_health_hud",
   "name": "Mount Health HUD",
   "category": "spear",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "mount_speed_hud",
   "name": "Mount Speed HUD",
   "category": "spear",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "spear_hit_sounds",
   "name": "Spear Hit Sounds",
   "category": "spear",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "charge_distance_tracker",
   "name": "Charge Distance Tracker",
   "category": "spear",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "spear_tier_info",
   "name": "Spear Tier Info",
   "category": "spear",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "spear_warmup_routine",
   "name": "Spear Warmup Routine",
   "category": "spear",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "spear_aim_practice",
   "name": "Spear Aim Practice",
   "category": "spear",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "toggle_sprint",
   "name": "Toggle Sprint",
   "category": "movement",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "toggle_sneak",
   "name": "Toggle Sneak",
   "category": "movement",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "speed_meter",
   "name": "Speed Meter",
   "category": "movement",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "momentum_graph",
   "name": "Momentum Graph",
   "category": "movement",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "bridging_trainer",
   "name": "Bridging Trainer",
   "category": "movement",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "parkour_timer",
   "name": "Parkour Timer",
   "category": "movement",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "jump_height_display",
   "name": "Jump Height Display",
   "category": "movement",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "elytra_speed_hud",
   "name": "Elytra Speed HUD",
   "category": "movement",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "boat_speed_hud",
   "name": "Boat Speed HUD",
   "category": "movement",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "ice_speed_hud",
   "name": "Ice Speed HUD",
   "category": "movement",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "strafe_visualizer",
   "name": "Strafe Visualizer",
   "category": "movement",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "sprint_status_badge",
   "name": "Sprint Status Badge",
   "category": "movement",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "fall_distance_hud",
   "name": "Fall Distance HUD",
   "category": "movement",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "swim_speed_hud",
   "name": "Swim Speed HUD",
   "category": "movement",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "movement_input_display",
   "name": "Movement Input Display",
   "category": "movement",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "nametag_customizer",
   "name": "Nametag Customizer",
   "category": "player",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "own_nametag",
   "name": "Own Nametag",
   "category": "player",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "saturation_display",
   "name": "Saturation Display",
   "category": "player",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "hunger_overlay",
   "name": "Hunger Overlay",
   "category": "player",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "xp_level_tracker",
   "name": "XP Level Tracker",
   "category": "player",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "health_text",
   "name": "Health Text",
   "category": "player",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "absorption_display",
   "name": "Absorption Display",
   "category": "player",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "air_bubbles_text",
   "name": "Air Bubbles Text",
   "category": "player",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "hotbar_lock",
   "name": "Hotbar Lock",
   "category": "player",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "auto_respawn_prompt",
   "name": "Auto-Respawn Prompt",
   "category": "player",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "death_coordinates",
   "name": "Death Coordinates",
   "category": "player",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "session_playtime",
   "name": "Session Playtime",
   "category": "player",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "afk_indicator",
   "name": "AFK Indicator",
   "category": "player",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "inventory_value_estimator",
   "name": "Inventory Value Estimator",
   "category": "player",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "hand_item_info",
   "name": "Hand Item Info",
   "category": "player",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "effect_particles_toggle",
   "name": "Effect Particles Toggle",
   "category": "player",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "skin_layer_toggles",
   "name": "Skin Layer Toggles",
   "category": "player",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "cape_preview",
   "name": "Cape Preview",
   "category": "player",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "hitbox_viewer",
   "name": "Hitbox Viewer",
   "category": "player",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "player_model_preview",
   "name": "Player Model Preview",
   "category": "player",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "fullbright_gamma",
   "name": "Fullbright (Gamma)",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "zoom",
   "name": "Zoom",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "freelook",
   "name": "Freelook",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "check-server",
   "hud": false,
   "settings": []
  },
  {
   "id": "motion_blur",
   "name": "Motion Blur",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "custom_sky_color",
   "name": "Custom Sky Color",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "block_outline",
   "name": "Block Outline",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "item_physics",
   "name": "Item Physics",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "low_fire",
   "name": "Low Fire",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "low_shield",
   "name": "Low Shield",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "no_hurt_cam",
   "name": "No Hurt Cam",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "custom_hit_particles",
   "name": "Custom Hit Particles",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "hit_color",
   "name": "Hit Color",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "time_changer",
   "name": "Time Changer",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "weather_changer",
   "name": "Weather Changer",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "chunk_borders",
   "name": "Chunk Borders+",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "light_level_overlay",
   "name": "Light Level Overlay",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "entity_culling",
   "name": "Entity Culling",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "particle_limiter",
   "name": "Particle Limiter",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "clear_water",
   "name": "Clear Water",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "smooth_camera_toggle",
   "name": "Smooth Camera Toggle",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "hand_view_customizer",
   "name": "Hand View Customizer",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "item_size",
   "name": "Item Size",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "dynamic_fov_control",
   "name": "Dynamic FOV Control",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "totem_animation_scale",
   "name": "Totem Animation Scale",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "screenshot_manager",
   "name": "Screenshot Manager",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "pack_display",
   "name": "Pack Display",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "scoreboard_customizer",
   "name": "Scoreboard Customizer",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "tab_list_customizer",
   "name": "Tab List Customizer",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "bossbar_customizer",
   "name": "Bossbar Customizer",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "title_scaler",
   "name": "Title Scaler",
   "category": "render",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "speed_hud",
   "name": "Speed HUD",
   "category": "hud",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "server_address",
   "name": "Server Address",
   "category": "hud",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "day_counter",
   "name": "Day Counter",
   "category": "hud",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "memory_usage",
   "name": "Memory Usage",
   "category": "hud",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "tps_estimate",
   "name": "TPS Estimate",
   "category": "hud",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "arrow_counter",
   "name": "Arrow Counter",
   "category": "hud",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "block_counter",
   "name": "Block Counter",
   "category": "hud",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "inventory_preview",
   "name": "Inventory Preview",
   "category": "hud",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "hotbar_durability",
   "name": "Hotbar Durability",
   "category": "hud",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "chat_timestamps",
   "name": "Chat Timestamps",
   "category": "hud",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "chat_customizer",
   "name": "Chat Customizer",
   "category": "hud",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "saturation_hud",
   "name": "Saturation HUD",
   "category": "hud",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "pack_info",
   "name": "Pack Info",
   "category": "hud",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "session_timer",
   "name": "Session Timer",
   "category": "hud",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "light_level_hud",
   "name": "Light Level HUD",
   "category": "hud",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "chunk_info_hud",
   "name": "Chunk Info HUD",
   "category": "hud",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "moon_phase_hud",
   "name": "Moon Phase HUD",
   "category": "hud",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "weather_hud",
   "name": "Weather HUD",
   "category": "hud",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "custom_text_element",
   "name": "Custom Text Element",
   "category": "hud",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "custom_image_element",
   "name": "Custom Image Element",
   "category": "hud",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "notification_center",
   "name": "Notification Center",
   "category": "hud",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "world_information",
   "name": "World Information",
   "category": "world",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "waypoint_manager",
   "name": "Waypoint Manager",
   "category": "world",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "death_waypoint",
   "name": "Death Waypoint",
   "category": "world",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "minimap",
   "name": "Minimap",
   "category": "world",
   "description": "",
   "status": "planned",
   "safety": "check-server",
   "hud": false,
   "settings": []
  },
  {
   "id": "biome_finder_explored",
   "name": "Biome Finder (Explored)",
   "category": "world",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "slime_chunk_viewer",
   "name": "Slime Chunk Viewer",
   "category": "world",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "spawn_chunk_viewer",
   "name": "Spawn Chunk Viewer",
   "category": "world",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "structure_notes",
   "name": "Structure Notes",
   "category": "world",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "portal_linker",
   "name": "Portal Linker",
   "category": "world",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "nether_coordinate_converter",
   "name": "Nether Coordinate Converter",
   "category": "world",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "world_border_hud",
   "name": "World Border HUD",
   "category": "world",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "explored_area_tracker",
   "name": "Explored Area Tracker",
   "category": "world",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "location_bookmarks",
   "name": "Location Bookmarks",
   "category": "world",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "screenshot_location_tagger",
   "name": "Screenshot Location Tagger",
   "category": "world",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "height_map_viewer",
   "name": "Height Map Viewer",
   "category": "world",
   "description": "",
   "status": "planned",
   "safety": "singleplayer",
   "hud": false,
   "settings": []
  },
  {
   "id": "light_source_planner",
   "name": "Light Source Planner",
   "category": "world",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "mob_spawn_checker",
   "name": "Mob Spawn Checker",
   "category": "world",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "village_info",
   "name": "Village Info",
   "category": "world",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "seed_free_ore_notes",
   "name": "Seed-Free Ore Notes",
   "category": "world",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "server_world_notes",
   "name": "Server World Notes",
   "category": "world",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "inventory_management",
   "name": "Inventory Management",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "check-server",
   "hud": false,
   "settings": []
  },
  {
   "id": "auto_sorting",
   "name": "Auto-Sorting",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "check-server",
   "hud": false,
   "settings": []
  },
  {
   "id": "resource_tracker",
   "name": "Resource Tracker",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "mining_statistics",
   "name": "Mining Statistics",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "farming_statistics",
   "name": "Farming Statistics",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "crafting_calculator",
   "name": "Crafting Calculator",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "recipe_planner",
   "name": "Recipe Planner",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "storage_organizer",
   "name": "Storage Organizer",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "check-server",
   "hud": false,
   "settings": []
  },
  {
   "id": "chest_content_search",
   "name": "Chest Content Search",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "chest_labels",
   "name": "Chest Labels",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "shulker_preview",
   "name": "Shulker Preview",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "item_tooltip",
   "name": "Item Tooltip+",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "food_value_tooltip",
   "name": "Food Value Tooltip",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "enchant_info_tooltip",
   "name": "Enchant Info Tooltip",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "custom_alerts",
   "name": "Custom Alerts",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "low_health_alert",
   "name": "Low Health Alert",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "hunger_alert",
   "name": "Hunger Alert",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "inventory_full_alert",
   "name": "Inventory Full Alert",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "tool_break_alert",
   "name": "Tool Break Alert",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "night_fall_alert",
   "name": "Night-Fall Alert",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "phantom_timer",
   "name": "Phantom Timer",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "raid_tracker",
   "name": "Raid Tracker",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "trading_helper",
   "name": "Trading Helper",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "villager_trade_notes",
   "name": "Villager Trade Notes",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "breeding_cooldown_timer",
   "name": "Breeding Cooldown Timer",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "crop_growth_viewer",
   "name": "Crop Growth Viewer",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "furnace_timer",
   "name": "Furnace Timer",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "brewing_helper",
   "name": "Brewing Helper",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "enchanting_planner",
   "name": "Enchanting Planner",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "anvil_cost_calculator",
   "name": "Anvil Cost Calculator",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "xp_farm_rate",
   "name": "XP Farm Rate",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "item_pickup_log",
   "name": "Item Pickup Log",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "block_break_log",
   "name": "Block Break Log",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "ore_session_counter",
   "name": "Ore Session Counter",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "elytra_repair_planner",
   "name": "Elytra Repair Planner",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "beacon_range_viewer",
   "name": "Beacon Range Viewer",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "fishing_statistics",
   "name": "Fishing Statistics",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "loot_log",
   "name": "Loot Log",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "build_material_calculator",
   "name": "Build Material Calculator",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "schematic_material_list",
   "name": "Schematic Material List",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "tool_efficiency_info",
   "name": "Tool Efficiency Info",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "mending_tracker",
   "name": "Mending Tracker",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "totem_reminder",
   "name": "Totem Reminder",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "bed_respawn_tracker",
   "name": "Bed Respawn Tracker",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "hotbar_presets",
   "name": "Hotbar Presets",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "check-server",
   "hud": false,
   "settings": []
  },
  {
   "id": "inventory_snapshots",
   "name": "Inventory Snapshots",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "container_statistics",
   "name": "Container Statistics",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "resource_goals",
   "name": "Resource Goals",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "daily_playtime_goals",
   "name": "Daily Playtime Goals",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "performance_optimizer",
   "name": "Performance Optimizer",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "render_distance_presets",
   "name": "Render Distance Presets",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "fps_limiter",
   "name": "FPS Limiter",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "memory_cleaner",
   "name": "Memory Cleaner",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "custom_hud_builder",
   "name": "Custom HUD Builder",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "storage_value_calculator",
   "name": "Storage Value Calculator",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "trial_chamber_tracker",
   "name": "Trial Chamber Tracker",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "ominous_bottle_timer",
   "name": "Ominous Bottle Timer",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "armor_trim_preview",
   "name": "Armor Trim Preview",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "snow_golem_timer",
   "name": "Snow Golem Timer",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "torch_counter",
   "name": "Torch Counter",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "food_counter",
   "name": "Food Counter",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "potion_brewing_log",
   "name": "Potion Brewing Log",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "stack_size_viewer",
   "name": "Stack Size Viewer",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "item_despawn_timer",
   "name": "Item Despawn Timer",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "pet_tracker",
   "name": "Pet Tracker",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "horse_stats_viewer",
   "name": "Horse Stats Viewer",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "map_art_helper",
   "name": "Map Art Helper",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "redstone_tick_display",
   "name": "Redstone Tick Display",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "composter_helper",
   "name": "Composter Helper",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "bee_nest_viewer",
   "name": "Bee Nest Viewer",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "copper_age_tracker",
   "name": "Copper Age Tracker",
   "category": "survival",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "discord_rich_presence",
   "name": "Discord Rich Presence",
   "category": "misc",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "auto_gg_message_prompt",
   "name": "Auto-GG Message Prompt",
   "category": "misc",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "chat_filter",
   "name": "Chat Filter",
   "category": "misc",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "name_highlighting",
   "name": "Name Highlighting",
   "category": "misc",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "friend_list",
   "name": "Friend List",
   "category": "misc",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "party_notes",
   "name": "Party Notes",
   "category": "misc",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "screenshot_uploader",
   "name": "Screenshot Uploader",
   "category": "misc",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "replay_marker",
   "name": "Replay Marker",
   "category": "misc",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "clip_bookmark_hotkey",
   "name": "Clip Bookmark Hotkey",
   "category": "misc",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "config_sharing",
   "name": "Config Sharing",
   "category": "misc",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "server_rules_notes",
   "name": "Server Rules Notes",
   "category": "misc",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "keybind_conflict_checker",
   "name": "Keybind Conflict Checker",
   "category": "misc",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "crash_report_helper",
   "name": "Crash Report Helper",
   "category": "misc",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  },
  {
   "id": "startup_sound",
   "name": "Startup Sound",
   "category": "misc",
   "description": "",
   "status": "planned",
   "safety": "safe",
   "hud": false,
   "settings": []
  }
 ]
};
