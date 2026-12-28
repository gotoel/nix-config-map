# Instructions for Claude: map this NixOS config

Fill in the page in this repo with the user's NixOS config. The design is finished. **Your job is only the data.**

The config is the folder Claude was started in, unless the user names another. "This repo" is the folder that holds this file.

## Rules

- Never edit `index.html`, and never write your own page, styles or layout. If something looks wrong, fix the data.
- Don't change the config, and don't rebuild anything.
- Never open or print decrypted secrets.

## Steps

1. Create `my-map/` in this repo and copy `index.html` into it unchanged. If `my-map/data.js` already exists, this is an update: read it and keep its names and wording where they are still true.
2. Read `data.js` in this repo. It is a made-up example that shows every field. Keep its shape and use none of its content.
3. Read every file in the config that git tracks, plus new files git doesn't ignore. If it isn't a git repo, read all of its files. If there is no flake, set `entry` to `configuration.nix`.
4. Write `my-map/data.js`.
5. Do the checks below, then give the user the page.

## The data

**`columns`**: the wiring map. Use the example's six columns in the same order, leaving out any that would be empty: Sources, Entry, Systems, the system modules, the home modules, Programs and scripts. Name the module columns after the config's own folders.

- **Keep it readable: about 40 entries at most in a column.** This matters most for how the page looks.
- Give a folder one entry when its files belong together: one per program in `pkgs/`, one per script project, one per app in dotfiles such as `home/.config/<app>`. Never list a dotfile folder or script project file by file. Links to anything inside a folder go to that folder's entry.
- Labels are short: drop the folder and `.nix`, so `system/audio.nix` is `audio`. Labels should stay under about 24 characters.
- Sort entries into groups with plain names (Programs, Devices, Starting up). Subfolders usually make good groups.
- Leave out lock files, licences, `.gitignore`, pictures and loose patches.

**`links`**: read them from the code: `imports`, `callPackage`, overlays, `import ./x`, `readFile`, dotfiles linked into place, and packages the config defines and uses. Don't guess. A flake input links to the file that uses it, or to `flake.nix` only if it is used nowhere else. Every id in `links` must also be in `columns`.

**`hubs`**: files that link to nearly everything, usually the overlay. Not `flake.nix`.

**`about`**: one short plain-English line for every entry except flake inputs, saying what it does for the user.

**`files`**: every text file with its real line count (use `wc -l`), including the ones inside folders you grouped above. Leave out lock files, pictures and binaries.

**`sections`**: the seven in the example, with the same titles, colours, icons and order. Leave out any that don't apply. Items are a few words each.

**`flow`, `title`, `intro`, `note`, `date`, `start`**: `date` is today. `start` is a file with a handful of links in both directions. `note` can be empty.

## Privacy

Leave out passwords, keys, tokens, IP addresses, emails, usernames, hostnames, people's names and serial numbers, in every field, including paths. Use general names such as `main-pc` and `laptop`. Change a path the same way everywhere it appears.

## Checks

- Every file and link in `my-map/data.js` exists in the config, apart from names changed for privacy.
- `my-map/index.html` is identical to this repo's `index.html`.
- The page's footer shows no "Problem:" message.
- If you have a browser, open the page at desktop and phone width. Check that the lines draw, clicking a file works, and no column is far longer than the others.

## Give the user the page

If you can publish artifacts, publish `my-map/index.html` and `my-map/data.js` together as a private one. If only one file is allowed, put the contents of `data.js` in place of its script tag in a copy. Otherwise, give the path to `my-map/index.html`, which opens in any browser.

Then say what you grouped, renamed, left out or weren't sure about, and remind the user to look it over for private details before sharing it.
