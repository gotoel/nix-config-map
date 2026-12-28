# NixOS config map

Turns your NixOS config into an interactive page: how it fits together, every file by size, and a wiring map that shows what each file pulls in.

![The example page](preview.png)

## Make yours

You need [Claude Code](https://claude.com/claude-code).

1. Get this repo:

   ```
   git clone https://github.com/gotoel/nix-config-map ~/nix-config-map
   ```

2. Open a terminal in your NixOS config folder, usually `/etc/nixos` or `~/nixos`, and run `claude`.

3. Paste this:

   ```
   Read ~/nix-config-map/PROMPT.md and follow it for the config in this folder.
   ```

Your page is saved in `~/nix-config-map/my-map/`. Git ignores that folder, so your config isn't uploaded if you push this repo.

**To update it later**, do steps 2 and 3 again.

**Before you share it**, look through the page for private details.

## What's here

- `index.html`: the design. It stays the same for everyone.
- `data.js`: example data for a made-up config. Open `index.html` to see it.
- `PROMPT.md`: tells Claude how to fill in your data.
