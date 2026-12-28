# NixOS config map

Turns your NixOS config into an interactive wiring map. Point at or click a file to trace everything it pulls in and everything that leads to it.

<img src="docs/demo.gif" alt="The pointer runs down a column and each file lights up its wires, then a program is traced back to flake.nix and a PC fans out to every file it pulls in">

## Make yours

Open any AI coding tool that can read files and run commands (Claude Code, Codex, Gemini CLI and so on) in your NixOS config folder, usually `/etc/nixos` or `~/nixos`. Paste this one line:

```
Clone https://github.com/gotoel/nix-config-map to ~/nix-config-map (if it's already there, git pull), then read ~/nix-config-map/PROMPT.md and follow it for the NixOS config in this folder.
```

Your map is saved in `~/nix-config-map/my-map/`. Open `index.html` there in any browser. Git ignores that folder, so your config isn't uploaded if you push this repo.

**To update it later**, paste the same line again.

**Before you share it**, look through the page for private details.

## What's here

- `index.html`: the design. It stays the same for everyone.
- `data.js`: example data for a made-up config. Open `index.html` to see it.
- `PROMPT.md`: tells the AI how to fill in your data.
