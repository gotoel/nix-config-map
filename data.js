// EXAMPLE DATA for a made-up config. PROMPT.md tells the AI how to replace it with yours.
window.CONFIG = {
  date: "1 January 2027",
  title: "Every import in the config, from flake.nix down",
  note: "This is example data.",
  // [column, [[group or "", [[id, short label], ...]], ...]].  Flake inputs use the id "in:name".
  columns: [
    ["Sources", [["", [["in:nixpkgs", "nixpkgs"], ["in:home-manager", "home-manager"], ["in:lanzaboote", "lanzaboote"], ["in:nixvim", "nixvim"]]]]],
    ["Entry", [["", [["flake.nix", "flake.nix"], ["pkgs/overlay.nix", "pkgs/overlay.nix"]]]]],
    ["Systems", [["", [["systems/main-pc", "main-pc"], ["systems/laptop", "laptop"]]], ["Per PC", [["systems/main-pc/hardware.nix", "main-pc/hardware"], ["systems/laptop/hardware.nix", "laptop/hardware"]]]]],
    ["system: the base", [["Every PC", [["system/default.nix", "default"]]], ["Programs", [["system/apps.nix", "apps"], ["system/development.nix", "development"], ["system/gaming.nix", "gaming"]]], ["Devices", [["system/bluetooth.nix", "bluetooth"], ["system/nvidia.nix", "nvidia"], ["system/power.nix", "power"]]], ["Starting up", [["system/secure-boot.nix", "secure-boot"]]]]],
    ["home: the desktop", [["Every PC", [["home/default.nix", "default"], ["home/desktop.nix", "desktop"], ["home/look.nix", "look"], ["home/options.nix", "options"], ["home/shell.nix", "shell"], ["home/terminal.nix", "terminal"]]], ["Brought by a part", [["home/editor.nix", "editor"]]]]],
    ["Programs and scripts", [["pkgs", [["pkgs/file-manager", "file-manager"], ["pkgs/wallpaper-switcher", "wallpaper-switcher"]]], ["scripts", [["scripts/update.sh", "update.sh"]]]]],
  ],
  // [from, to, kind].  kind: "file" = imports it, "pkg" = uses the program, "src" = comes from a flake input
  links: [
    ["in:nixpkgs", "flake.nix", "src"], ["in:home-manager", "flake.nix", "src"], ["in:lanzaboote", "system/secure-boot.nix", "src"], ["in:nixvim", "home/editor.nix", "src"],
    ["flake.nix", "pkgs/overlay.nix", "file"], ["flake.nix", "systems/main-pc", "file"], ["flake.nix", "systems/laptop", "file"], ["flake.nix", "system/default.nix", "file"], ["flake.nix", "home/default.nix", "file"],
    ["systems/main-pc", "systems/main-pc/hardware.nix", "file"], ["systems/main-pc", "system/apps.nix", "file"], ["systems/main-pc", "system/development.nix", "file"], ["systems/main-pc", "system/gaming.nix", "file"], ["systems/main-pc", "system/nvidia.nix", "file"], ["systems/main-pc", "system/secure-boot.nix", "file"],
    ["systems/laptop", "systems/laptop/hardware.nix", "file"], ["systems/laptop", "system/apps.nix", "file"], ["systems/laptop", "system/development.nix", "file"], ["systems/laptop", "system/bluetooth.nix", "file"], ["systems/laptop", "system/power.nix", "file"],
    ["home/default.nix", "home/options.nix", "file"], ["home/default.nix", "home/shell.nix", "file"], ["home/default.nix", "home/terminal.nix", "file"], ["home/default.nix", "home/look.nix", "file"], ["home/default.nix", "home/desktop.nix", "file"],
    ["system/development.nix", "home/editor.nix", "file"], ["system/default.nix", "scripts/update.sh", "pkg"], ["system/apps.nix", "pkgs/file-manager", "pkg"], ["home/look.nix", "pkgs/wallpaper-switcher", "pkg"],
    ["pkgs/overlay.nix", "pkgs/file-manager", "file"], ["pkgs/overlay.nix", "pkgs/wallpaper-switcher", "file"], ["pkgs/overlay.nix", "scripts/update.sh", "file"],
  ],
  // files that link to nearly everything: their lines show only when chosen
  hubs: ["pkgs/overlay.nix"],
  // one plain-English line for every file in columns (flake inputs do not need one)
  about: {
    "flake.nix": "The entry point. Names the systems and says where everything comes from",
    "pkgs/overlay.nix": "Makes the custom programs known to the rest of the config",
    "systems/main-pc": "The desktop PC: the shared base plus the parts it picks",
    "systems/laptop": "The laptop: the same base with a different pick of parts",
    "systems/main-pc/hardware.nix": "Hardware details, written by the installer",
    "systems/laptop/hardware.nix": "Hardware details, written by the installer",
    "system/default.nix": "The shared system: start-up, sound, network, user account",
    "system/apps.nix": "Browsers and everyday tools",
    "system/development.nix": "Editors, languages and containers",
    "system/gaming.nix": "Steam and other game launchers",
    "system/bluetooth.nix": "Bluetooth devices",
    "system/nvidia.nix": "Graphics driver",
    "system/power.nix": "Battery and sleep settings",
    "system/secure-boot.nix": "Signed start-up",
    "home/default.nix": "The shared desktop: pulls in the files below",
    "home/desktop.nix": "Bars, windows and shortcuts",
    "home/look.nix": "Theme, icons, fonts and wallpaper",
    "home/options.nix": "Declares the settings that differ per PC",
    "home/shell.nix": "Shell, prompt and aliases",
    "home/terminal.nix": "Terminal colours and keys",
    "home/editor.nix": "Text editor and its plugins",
    "pkgs/file-manager": "The file manager, with a changed sidebar",
    "pkgs/wallpaper-switcher": "Changes the wallpaper on a timer",
    "scripts/update.sh": "Updates the PC with one command",
  },
};
