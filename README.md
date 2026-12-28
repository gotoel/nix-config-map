# NixOS config map

Turns your NixOS config into an interactive wiring map. Point at or click a file to trace everything it pulls in and everything that leads to it.

<img src="docs/demo.gif" alt="The pointer runs down a column and each file lights up its wires, then a program is traced back to flake.nix and a PC fans out to every file it pulls in">

## Make yours

Open any AI coding tool that can read files and run commands (Claude Code, Codex, Gemini CLI and so on). Any folder will do. Paste this, with your config's folder if it isn't `/etc/nixos`:

```
Clone https://github.com/gotoel/nix-config-map to ~/nix-config-map (or git pull if it's there), then follow its PROMPT.md for my NixOS config in /etc/nixos. Only read my config, don't change or add anything there.
```

Your map is saved in `~/nix-config-map/my-map/`. Open `index.html` there in any browser. Nothing is added to your config. Git ignores `my-map/`, so your map isn't uploaded if you push this repo.

**To update it later**, paste the same thing again.

### Other ways

**Keep only the map.** Nothing else is left on your PC:

```
Clone https://github.com/gotoel/nix-config-map to a temporary folder and follow its PROMPT.md for my NixOS config in /etc/nixos. Only read my config. Save the finished map as one file, ~/nixos-map.html, then delete the temporary folder.
```

**Use a copy from Git.** The AI never opens your real config folder, so this works on any PC. It only sees what you've pushed:

```
Clone https://github.com/gotoel/nix-config-map and MY_CONFIG_REPO_URL side by side in a new folder, then follow nix-config-map's PROMPT.md for my config.
```

**Before you share it**, look through the page for private details.

## What's here

- `index.html`: the design. It stays the same for everyone.
- `data.js`: example data for a made-up config. Open `index.html` to see it.
- `PROMPT.md`: tells the AI how to fill in your data.
