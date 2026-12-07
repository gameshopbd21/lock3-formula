# Lock-3 Formula — Milo and the Rain Lantern

Entry for the make.fun bounty "Best AI Video Formula for Animation".

`main.ts` writes the formula text (998 characters) to `entry.txt` in the
output directory: `MAKEFUN_OUTPUT_DIR` if set, otherwise `/output`.

Run locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/lock3-out node main.ts
cat /tmp/lock3-out/entry.txt
```

The formula locks character (character sheet, verbatim character block,
reference image, fixed seed), sound (one piano theme, continuous rain bed,
one fixed meow voice sample) and quality (one verbatim style block,
9:16 2160x3840, 24fps, frame checks), then applies it to three scenes.
