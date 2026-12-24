# Contributing

Thanks for helping out. By taking part you agree to the [code of conduct](./CODE_OF_CONDUCT.md); security issues go through [SECURITY.md](./SECURITY.md), not public issues.

## Setup

- Node.js 22.18 or newer (CI runs on the version in `.nvmrc`, on 22.18 and on the newest LTS)
- pnpm 9

```bash
pnpm install
pnpm check            # every rule, type and unit test for the web
pnpm native:install   # once, for the React Native icons
pnpm native:test
pnpm verify:fixtures  # installs the icons into Tailwind 3 and 4 projects
pnpm verify:native    # the same for Expo SDK 54 and 57; takes a few minutes
```

## How it fits together

```
icons/regular/*.svg        the drawings: the only place to edit one
icons/sharp/*.svg          the sharp style, generated from the regular drawing
icons/filled/*.svg         drawings of the filled style, when an icon has it
icons/manifest.json        categories, tags, aliases and duotone shapes of each icon
icons/exceptions.json      icons that break a drawing rule, and why
icons/pending.json         icons that wait for a drawing by hand, generated
icons/most-used.json       the icons apps use the most, and the ones without filled
docs/coverage.md           how far each style covers them and each category, generated
docs/drawing-guide.md      how an icon looks: sizes, corners, and the open identity decisions
registry/default/…         web components, generated; icon.tsx and animated/icon.tsx are written by hand
registry/native/…          React Native components, the same way
registry.json              what the shadcn CLI installs, generated
```

Never edit a generated file: `pnpm icons:build` writes them from `icons/`, and CI fails when they are out of date.

## Add or change an icon

1. Save the drawing as `icons/regular/<name>.svg`.
2. For a new icon, add its record to `icons/manifest.json`:

   ```json
   {
     "name": "anchor",
     "categories": ["transport"],
     "tags": ["boat", "harbor", "port"],
     "aliases": [],
     "since": "0.2.0",
     "source": { "kind": "original" },
     "archetype": "swing"
   }
   ```

   The main category comes first. Tags are other words people search for, not the name again. The archetype is how the animated icon moves; see [Pick the movement](#pick-the-movement).

3. Run `pnpm icons:build`. It fills in the other fields and writes the components and both registries.
4. Run `pnpm check`.
5. Look at the icon at 16, 24 and 32 px, on light and on dark, next to others of its category:

   ```bash
   pnpm icons:sheet --category transport   # writes dist/icon-sheet.html
   pnpm icons:sheet --icons anchor,ship --variants thin,regular,bold
   ```

The docs site reads the icons from `pnpm site:export`, which writes `dist/site/icons.json` from the files of the checkout. It changes nothing: the site syncs it from a commit of main.

To rename an icon, keep the old name in `aliases` with the version of the change in `deprecatedIn`.

## Drawing rules

How the drawings look beyond these rules, and the identity decisions that wait for approval, are in [docs/drawing-guide.md](./docs/drawing-guide.md).

`pnpm icons:check` checks all of them. Only G2, G9, G10, N5 and W1 to W4 take exceptions, with a reason, in `icons/exceptions.json`.

| Rule | What it asks for                                                                                               |
| ---- | -------------------------------------------------------------------------------------------------------------- |
| G0   | The file in the standard format. `pnpm icons:build` writes it.                                                 |
| G1   | `viewBox="0 0 24 24"`, without `width` or `height`.                                                            |
| G2   | Paint between 1 and 23 on both axes, stroke included.                                                          |
| G3   | Paint never past 0.5 to 23.5, or 0 to 24 in `filled`: a bolder stroke would be cut.                            |
| G4   | Stroke 2, round ends and joins and `currentColor`, set on the `<svg>` only.                                    |
| G5   | Only `path`, `rect`, `circle`, `ellipse`, `line`, `polyline` and `polygon`, without groups, styles or scripts. |
| G6   | `fill` only as `currentColor`, never a fixed colour. In `filled`, an open stroke takes `fill="none"`.          |
| G7   | A circle with a radius of 1 or less is filled; otherwise it becomes a ring in `thin`.                          |
| G8   | At most 3 decimal places.                                                                                      |
| G9   | At most 12 elements.                                                                                           |
| G10  | At least 14 on the larger side, so the icon does not look small next to others.                                |
| G11  | No comments or declarations.                                                                                   |

## Weight rules

The components draw `thin`, `light` and `bold` from the regular drawing with a stroke of 1, 1.5 and 2.5. `pnpm icons:check` draws each icon in those weights and counts its pieces of ink and the holes in them. When a count differs from the regular one, two lines touch, a gap closes or a line comes apart:

| Rule | What it asks for                                                                                 |
| ---- | ------------------------------------------------------------------------------------------------ |
| W1   | The same shape in `thin`.                                                                        |
| W2   | The same shape in `light`.                                                                       |
| W3   | The same shape in `bold`, also at 32, 24 and 16 px, where a gap under half a pixel looks closed. |

Look at the icon with `pnpm icons:sheet --icons <name> --variants thin,light,regular,bold`. Change the drawing, or add an exception that says what changes and why the icon still reads. A filled dot smaller than 0.625 shows a ring in `bold`: `pnpm icons:import` adds a round dot in its center, `M<cx> <cy>h.01`, and a drawing made by hand needs one too.

## Sharp

`sharp` draws the regular icon with square ends and mitred corners. `pnpm icons:build` writes it from the regular drawing:

- An arc of radius 3 or less that joins two straight lines, touching both, becomes the point where the lines meet. A `rect` with `rx` of 3 or less loses it. Circles, curves, larger arcs and half circles stay.
- When that changes the drawing, it goes to `icons/sharp/<name>.svg`. Otherwise the component draws the regular shapes with square ends.
- A narrow corner reaches far past its line. When the paint leaves the canvas, the shapes get `stroke-miterlimit="2"`, which cuts corners under 60 degrees flat.
- When it still leaves the canvas, or the shape changes (W4) without an exception, the icon has no `sharp` until someone draws one. `variant="sharp"` is then a TypeScript error on it, `variants` in the manifest leaves it out, and `icons/pending.json` lists it with the reason.

To draw one by hand, save it as `icons/sharp/<name>.svg` and add `"generated": false` to the icon's record. `pnpm icons:build` then keeps the file, and `pnpm icons:check` checks it like a generated one.

| Rule | What it asks for                                                         |
| ---- | ------------------------------------------------------------------------ |
| W4   | The same shape in `sharp`, where square ends or corners can close a gap. |

Compare it with `pnpm icons:sheet --icons <name> --variants regular,sharp`. An exception for W4 says what changes and why the icon still reads; `pnpm icons:build` then keeps its `sharp`.

## Filled

`filled` is drawn by hand in `icons/filled/<name>.svg`, starting with the icons in `icons/most-used.json`. The `<svg>` has `fill="currentColor"`, so every closed shape fills:

- An open stroke that must stay a line takes `fill="none"`.
- A detail inside the shape, like the check in `circle-check`, is a hole: add its outline to the same `<path>` with `fill-rule="evenodd"`. Never paint it white on top: the icon has to work on any background.
- The stroke of 2 also draws the edge of a hole, so a hole 2 units wider than the gap you want on each side ends up that gap wide. Keep holes apart, because two that overlap fill again.

| Rule | What it asks for                                                                       |
| ---- | -------------------------------------------------------------------------------------- |
| F1   | Paint within 0.5 of where the regular drawing paints, so the icon stays put on toggle. |
| M3   | `icons/most-used.json` lists icons once, and an icon in `linesOnly` has no `filled`.   |

An icon made only of lines, like `check` or `arrow-right`, would look the same filled. It goes in `linesOnly` and has no `filled`. `docs/coverage.md` shows what is done and what waits. Compare a drawing with `pnpm icons:sheet --icons <name> --variants regular,filled`, at 16 px and on dark too.

## Duotone

`duotone` paints some shapes of the regular drawing behind it, in the same colour at 20% opacity. There is no file for it: the `tone` field of the icon's record lists the shapes by their place in `icons/regular/<name>.svg`, from 0. `"tone": [0]` paints the first one. Pick the shape that reads as the body of the object, like the circle of `circle-check` or the house of `house`, and leave out details and dots.

| Rule | What it asks for                                                                                |
| ---- | ----------------------------------------------------------------------------------------------- |
| D1   | `tone` lists shapes that exist, each once and in order.                                         |
| D2   | Each one is closed, ends where it starts, and has room inside: a line would get a new edge.     |
| D3   | They do not overlap: React Native fades each shape on its own, so an overlap would show darker. |

When the regular drawing changes, check that `tone` still points at the right shapes. Compare with `pnpm icons:sheet --icons <name> --variants regular,duotone`.

## Naming rules

N2 to N4 and the category need judgement, so a reviewer checks them. The others are automatic.

| Rule | What it asks for                                                                                   |
| ---- | -------------------------------------------------------------------------------------------------- |
| N1   | Kebab-case, starting with a letter: `arrow-right`.                                                 |
| N2   | The object in the drawing, in English and singular: `trash`, not `delete-item`.                    |
| N3   | The object, then what changes it: `bell-off`, `user-plus`.                                         |
| N4   | The shape around it comes first: `circle-check`.                                                   |
| N5   | No style and no animation in a name: those are the `variant` and `animate` props.                  |
| N6   | A name or an alias belongs to one icon.                                                            |
| N7   | One drawing, one name. The same drawing under another name is an alias.                            |
| N8   | A published name never goes away: a rename leaves an alias.                                        |
| N9   | `icon`, `all`, and names that start with `category-` or `animated-` are reserved for the registry. |

The checker also reports tags that repeat the name or are not lowercase (T1), unknown categories (T2), files without a record or the other way around (M1), generated fields out of date (M2), exceptions that are no longer needed (E1), a manifest that does not match its schema (S1) and missing license texts (L1).

## Animated icons

`animated/icon.tsx` is the engine. Each icon has one movement, an archetype: `spin`, `swing`, `pulse`, `shift`, `scale`, `open` or `appear`. `open` and `appear` move parts of the drawing, picked by their index; without parts, or in `sharp`, `filled` and `duotone`, they fall back to `pulse`.

- Only `transform` and `opacity` move. A run lasts 150 to 600 ms and a loop cycle 800 to 2000 ms; a run starts and ends where the static icon is.
- Nothing goes more than 2 units out of the 24 grid, and `swing` turns 8° each way.
- With reduced motion nothing moves. Test it, and test that a loop stops off screen.
- `tests/animated.test.tsx` checks these rules for every archetype. Add a case there when you add one.

The registry item of an animated icon is `animated-<name>`, the only names that do not follow N1 to N4: the prefix keeps it next to the static icon in the CLI, and N9 reserves it.

### Pick the movement

Every record has an `archetype`, or `custom` for an [animation by hand](#an-animation-by-hand). `pnpm icons:build` writes `registry/default/components/icons/animated/<name>.tsx` from it; do not edit those files. Pick the movement that says what the object does:

| Archetype | For                                                       | Examples                                  |
| --------- | --------------------------------------------------------- | ----------------------------------------- |
| `spin`    | Things that turn: loading, syncing, settings              | `loader-circle`, `refresh-cw`, `settings` |
| `swing`   | Things that hang or stand and sway                        | `bell`, `key`, `hammer`, `tree`           |
| `shift`   | Arrows, vehicles and actions that go somewhere            | `arrow-right`, `download`, `truck`        |
| `scale`   | Confirm and act: a small press                            | `check`, `plus`, `x`, `circle-check`      |
| `open`    | A part that opens or leaves: a lid, a flap, an arrow      | `trash`, `mail`, `lock`, `external-link`  |
| `appear`  | Parts that come in one after another: rows, bars, a badge | `list`, `wifi`, `file-check-corner`       |
| `pulse`   | Everything else: the icon grows a little and comes back   | `heart`, `star`, `user`                   |

The importer suggests one from the name (`scripts/lib/motion.ts`); it never suggests `open` or `appear`, which need a person to pick the parts. `docs/coverage.md` lists every icon that is not `pulse`, to review them by sampling.

`motion` tunes it, and only with what the archetype uses:

```json
{
  "name": "trash",
  "archetype": "open",
  "motion": { "direction": "up", "parts": [3, 4] },
  "partsHash": "sha256:…"
}
```

- `direction`: `up`, `down`, `left` or `right`, or a diagonal like `up-right`, for `shift` and `open`. A diagonal moves the same 2 units; an `open` that turns takes only the four straight ones. The rules read it from the name: `arrow-up-right` goes up and right, and a `corner-` arrow goes where its last word says.
- `origin`: `"x y"` on the 24 grid, for `swing` and `open`. A swing hangs from the middle of the top of its lines; give the bottom for things that stand, like `"12 21"`. An `open` with an origin turns 20° on it like a hinge; without one it slides 2 units.
- `parts`: the elements of `icons/regular/<name>.svg` that move, by their place from 0, for `open` and `appear`. `appear` brings them in in this order.
- `partsHash`: a summary of those elements. When the drawing changes, the check stops until a person looks at the parts again and copies the new value from its message.

| Rule | What it checks                                                                                                      |
| ---- | ------------------------------------------------------------------------------------------------------------------- |
| A1   | An archetype, and `motion` fields it uses: parts that exist, each once, and not all of them; an origin on the grid. |
| A2   | `partsHash` matches the parts of the drawing.                                                                       |
| A3   | At its farthest, the movement takes the ink at most 2 units past the box. `pnpm icons:check` draws it to measure.   |

### An animation by hand

The icons people use the most get their own animation, which no archetype gives (Nível 2 of spec s3). The record says `"archetype": "custom"`, and the movement goes in `icons/motion/<name>.json`. The build writes the component from it, like any other; the API and the rules above stay the same, and the check measures it the same way.

```json
{
  "$schema": "../motion.schema.json",
  "trigger": "hover",
  "duration": 350,
  "easing": "ease-in-out",
  "tracks": [
    {
      "parts": [1],
      "origin": "5 12",
      "frames": [{}, { "x": 2, "scale": [1.15, 1], "offset": 0.4 }, {}],
      "pose": { "x": 2 }
    },
    { "parts": [0], "at": [0.3, 1], "frames": [{ "opacity": 0, "scale": 0.6 }, {}], "pose": {} }
  ]
}
```

- `trigger`: the one the icon is made for. The site previews it, and the registry item says it; people can still pick any other.
- `duration`: one run, 150 to 600 ms. `cycle`: one loop, 800 to 2000 ms; three runs when it is not there. `easing`: between each two frames, a keyword or a `cubic-bezier` that does not overshoot, so the check sees every place a part goes.
- `tracks`: each one moves the whole icon, or the `parts` of the regular drawing. Each part is in one track at most, and one track at most moves the whole icon.
- `origin`: where the track turns and grows from, as `"x y"` on the 24 grid, or `"center"` for the middle of each part. The middle of the icon when it is not there.
- `at`: when the track plays, as a share of the run, like `[0.3, 1]`. Before it, the track holds its first frame; after, its last.
- `frames`: `x` and `y` in units of the grid, `rotate` in degrees, `scale` as one number or across and down, `opacity`, and `offset` from 0 to 1. A field that is not there is at rest. The first frame may be anywhere; the last one is the icon at rest, or a full turn of it. A turn that starts at an angle where the drawing looks the same, like 90° for `x` or 72° for `star`, does not jump.
- `pose`: where `active` stays. Give one to every track, `{}` for the ones that stay, or to none: then `active` plays a run.
- `partsHash` in the record sums up every part the tracks move, as for `open`.
- `--icon-distance` does not change an animation by hand; `--icon-duration` and `--icon-ease` do.
- In `sharp`, `filled` and `duotone` the parts do not line up, so an icon whose tracks move parts falls back to `pulse` there.

Each icon goes through a design review before it lands: a person approves how it moves and when, with a preview.

| Rule | What it checks for `custom`                                                                                 |
| ---- | ----------------------------------------------------------------------------------------------------------- |
| A1   | The record and `icons/motion/<name>.json` come together, with parts that exist and tracks that end at rest. |
| A2   | `partsHash` matches the parts the tracks move.                                                              |
| A3   | At every moment of the run, and in the pose, the ink stays at most 2 units past the box.                    |
| A4   | The run, the loop and the easing are ones the engine plays as written.                                      |

## Import a folder of SVGs

```bash
pnpm icons:import <folder> --since <version> --tags <tags.json>
pnpm icons:build
```

The folder stays outside the repository, and `tags.json` is an object of icon name to list of words. The importer rounds coordinates, fills small dots, turns identical drawings into aliases and suggests a category for each new icon. It refuses any file that is not a flat 24 × 24 drawing, and lists what it refused. Running it again changes nothing, and it keeps categories and tags edited by hand.

Review every suggested category, and add the license text that the drawings need to `LICENSES` in the same PR.

## Pull requests

- PRs are squash-merged: the PR title becomes the commit on `main`, so write it as the commit message.
- Keep one icon, or one fix, per PR when you can.
- Fill in the PR template, including how you checked the result.
- `pnpm size` fails above a budget. Raise one only in the PR that needs it, and say why there.

## Update dependencies

Versions move by hand, in PRs of their own; no bot opens them. `pnpm outdated` lists what is behind at the root.

- Minor and patch versions go together in one PR; a major goes alone, so CI shows what it breaks. `@types/node` follows the Node.js line in `.nvmrc`.
- GitHub Actions stay pinned to a commit, with the version in a comment.
- Each project in `tests/fixtures` pins the versions it proves the icons work with: move them when the supported versions change.
- The React Native packages have to match one Expo SDK, so they move together with it (`npx expo install --fix`).

## Licensing

Everything here is MIT. Only submit artwork that is yours, or that comes from a source whose license allows relicensing under MIT with attribution kept.
