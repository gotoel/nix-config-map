// Made-up config, bigger than the example, for the demo recording (docs/demo/scenes.sh).
{
  const inputs = { nixpkgs: ["flake.nix"], "home-manager": ["flake.nix"], disko: ["systems/server"], lanzaboote: ["system/secure-boot.nix"], "sops-nix": ["system/secrets.nix"], stylix: ["home/look.nix"], nixvim: ["home/editor.nix"], "nix-index": ["home/shell.nix"], "nixos-hardware": ["systems/laptop"], "flake-utils": ["flake.nix"] };
  const system = { "Every PC": ["default", "network", "sound", "users"], Programs: ["apps", "containers", "development", "gaming", "media"], Devices: ["bluetooth", "nvidia", "power", "printing"], "Starting up": ["boot-splash", "login-screen", "secure-boot"], Services: ["backup", "monitoring", "secrets"] };
  const home = { "Every PC": ["default", "look", "options", "prompt", "shell", "terminal"], Desktop: ["bar", "launcher", "lock-screen", "notifications", "shortcuts", "windows"], "Brought by a part": ["browser", "editor", "game-overlay", "git", "music"] };
  const pkgs = ["cursor-theme", "file-manager", "game-launcher", "icon-theme", "screenshot", "status-bar", "wallpaper", "weather"], scripts = ["backup.sh", "clean.sh", "install.sh", "update.sh"];
  const col = (dir, groups) => Object.entries(groups).map(([g, a]) => [g, a.map(n => [`${dir}/${n}.nix`, n])]);
  const file = (from, ...to) => to.map(t => [from, t, "file"]), use = (from, ...to) => to.map(t => [from, t.endsWith(".sh") ? `scripts/${t}` : `pkgs/${t}`, "pkg"]), s = (...a) => a.map(n => `system/${n}.nix`), h = (...a) => a.map(n => `home/${n}.nix`);
  window.CONFIG = {
    date: "1 January 2027",
    note: "This is example data.",
    columns: [
      ["Sources", [["", Object.keys(inputs).map(i => ["in:" + i, i])]]],
      ["Entry", [["", [["flake.nix", "flake.nix"], ["pkgs/overlay.nix", "pkgs/overlay.nix"]]]]],
      ["Systems", [["", [["systems/main-pc", "main-pc"], ["systems/laptop", "laptop"], ["systems/server", "server"]]], ["Per PC", ["main-pc", "laptop", "server"].map(p => [`systems/${p}/hardware.nix`, `${p}/hardware`])]]],
      ["system: the base", col("system", system)],
      ["home: the desktop", col("home", home)],
      ["Programs and scripts", [["pkgs", pkgs.map(p => ["pkgs/" + p, p])], ["scripts", scripts.map(p => ["scripts/" + p, p])]]],
    ],
    links: [
      ...Object.entries(inputs).flatMap(([i, a]) => a.map(f => ["in:" + i, f, "src"])),
      ...file("flake.nix", "pkgs/overlay.nix", "systems/main-pc", "systems/laptop", "systems/server", "system/default.nix", "home/default.nix"),
      ...["main-pc", "laptop", "server"].flatMap(p => file("systems/" + p, `systems/${p}/hardware.nix`)),
      ...file("systems/main-pc", ...s("apps", "containers", "development", "gaming", "media", "bluetooth", "nvidia", "printing", "boot-splash", "login-screen", "secure-boot", "backup", "secrets")),
      ...file("systems/laptop", ...s("apps", "development", "media", "bluetooth", "power", "boot-splash", "login-screen", "backup")),
      ...file("systems/server", ...s("containers", "backup", "monitoring", "secrets")),
      ...file("system/default.nix", ...s("network", "sound", "users")),
      ...file("home/default.nix", ...h("look", "options", "prompt", "shell", "terminal", "bar", "launcher", "lock-screen", "notifications", "shortcuts", "windows")),
      ...file("system/apps.nix", ...h("browser")), ...file("system/development.nix", ...h("editor", "git")), ...file("system/gaming.nix", ...h("game-overlay")), ...file("system/media.nix", ...h("music")),
      ...use("system/apps.nix", "file-manager", "screenshot"), ...use("system/gaming.nix", "game-launcher"), ...use("system/backup.nix", "backup.sh"), ...use("system/default.nix", "update.sh", "clean.sh"), ...use("systems/server", "install.sh"),
      ...use("home/look.nix", "cursor-theme", "icon-theme", "wallpaper"), ...use("home/bar.nix", "status-bar", "weather"), ...use("home/lock-screen.nix", "wallpaper"), ...use("home/shortcuts.nix", "screenshot"),
      ...pkgs.map(p => ["pkgs/overlay.nix", "pkgs/" + p, "file"]),
    ],
    hubs: ["pkgs/overlay.nix"],
    about: {
      "systems/main-pc": "The desktop PC: the shared base plus the parts it picks",
      "systems/laptop": "The laptop: the same base with a different pick of parts",
      "system/apps.nix": "Browsers and everyday tools",
      "system/containers.nix": "Runs services in containers",
      "system/development.nix": "Editors, languages and tools",
      "system/gaming.nix": "Steam and other game launchers",
      "system/media.nix": "Music and video",
      "system/bluetooth.nix": "Bluetooth devices",
      "home/look.nix": "Theme, icons, fonts and wallpaper",
      "pkgs/wallpaper": "Changes the wallpaper on a timer",
    },
  };
}
