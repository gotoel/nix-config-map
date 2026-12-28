// EXAMPLE DATA for a made-up config. PROMPT.md tells Claude how to replace it with yours.
window.CONFIG = {
  date: "1 January 2027",
  title: "Anatomy of a NixOS config",
  intro: "NixOS builds a whole PC from text files. This example config makes a desktop and a laptop.",
  note: "This is example data.",
  entry: "flake.nix",
  flow: {
    // two to four parts, named after the config's own top folders
    parts: [["system", "Drivers, services, apps"], ["home", "The desktop: look, shortcuts, terminal"], ["pkgs", "Programs made or changed for it"]],
    systems: "2 systems",
    systemsNote: "A desktop and a laptop",
  },
  // color: blue | yellow | green | red.  icon: in | go | all | pick | make | set | keep
  sections: [
    { color: "blue", icon: "in", title: "Source", lead: "Where each source is used", boxes: [["flake.nix", ["nixpkgs", "home-manager"]], ["system/secure-boot.nix", ["lanzaboote"]], ["home/editor.nix", ["nixvim"]]] },
    { color: "yellow", icon: "go", title: "Start", lead: "flake.nix builds two systems", boxes: [["Main PC", ["Daily desktop"]], ["Laptop", ["Same base, other parts"]]] },
    { color: "green", icon: "all", title: "Shared", lead: "Both start from the same base", boxes: [["system/default.nix", ["start-up", "network and sound", "user account"]], ["home/default.nix", ["shell", "terminal", "look"]]] },
    { color: "blue", icon: "pick", title: "Pick", lead: "Each system adds parts, one file per topic", boxes: [["Programs", ["apps", "gaming", "development"]], ["Devices", ["nvidia", "bluetooth", "power"]], ["Starting up", ["secure boot"]]] },
    { color: "red", icon: "make", title: "Make", lead: "3 custom programs, handed out by pkgs/overlay.nix", boxes: [["Made for it", ["wallpaper switcher", "update"]], ["Changed", ["file manager"]]] },
    { color: "yellow", icon: "set", title: "Tune", lead: "2 settings of its own let one file steer another", table: { head: ["Setting", "Filled in by", "Used by"], rows: [["monitors", "main PC, laptop", "desktop"], ["autostart", "apps, gaming", "desktop"]] } },
    { color: "green", icon: "keep", title: "Update", lead: "The system changes only when asked to", boxes: [["nix flake update", ["Fetches new versions"]], ["nixos-rebuild switch", ["Builds the system and switches to it"]], ["Start menu", ["Earlier versions, to go back"]]] },
  ],
  // every file, with its line count: [path, lines]
  files: [
    ["flake.nix", 64], ["README.md", 80], ["docs/install.md", 120],
    ["systems/main-pc/default.nix", 58], ["systems/main-pc/hardware.nix", 34], ["systems/laptop/default.nix", 49], ["systems/laptop/hardware.nix", 31],
    ["system/default.nix", 140], ["system/apps.nix", 96], ["system/gaming.nix", 44], ["system/development.nix", 71], ["system/nvidia.nix", 27], ["system/bluetooth.nix", 15], ["system/power.nix", 38], ["system/secure-boot.nix", 22],
    ["home/default.nix", 20], ["home/options.nix", 36], ["home/shell.nix", 88], ["home/terminal.nix", 42], ["home/look.nix", 61], ["home/desktop.nix", 154], ["home/editor.nix", 117],
    ["pkgs/overlay.nix", 24], ["pkgs/wallpaper-switcher/default.nix", 28], ["pkgs/wallpaper-switcher/main.py", 210], ["pkgs/file-manager/default.nix", 19], ["pkgs/file-manager/sidebar.patch", 175], ["scripts/update.sh", 66],
  ],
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
  // the file that is chosen when the page opens
  start: "system/development.nix",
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
