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
     "source": { "kind": "original" }
   }
   ```

   The main category comes first. Tags are other words people search for, not the name again. A new icon has no animated copy until it gets an [animation by hand](#an-animation-by-hand).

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

`pnpm icons:check` checks all of them. Only G2, G9, G10, N5, W1 to W4, and A7, A8, A10 and A11 of the animations, take exceptions, with a reason, in `icons/exceptions.json`.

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

- An arc of radius 3 or less that joins two straight lines, touching both, becomes the point where the lines meet. A cubic curve counts as that arc when it stays within 0.1 of it, so `c0 1.1.9 2 2 2` is a corner like `a2 2 0 0 0 2 2`. A `rect` with `rx` of 3 or less loses it. Circles, other curves, larger arcs, half circles and a corner at the open end of a line stay.
- When that changes the drawing, it goes to `icons/sharp/<name>.svg`. Otherwise the component draws the regular shapes with square ends.
- A narrow corner reaches far past its line. When the paint leaves the canvas, the shapes get `stroke-miterlimit="2"`, which cuts corners under 60 degrees flat.
- When it still leaves the canvas, or the shape changes (W4) without an exception, the icon has no `sharp` until someone draws one. `variant="sharp"` is then a TypeScript error on it, `variants` in the manifest leaves it out, and `icons/pending.json` lists it with the reason.

To draw one by hand, save it as `icons/sharp/<name>.svg` and add `"generated": false` to the icon's record. `pnpm icons:build` then keeps the file, and `pnpm icons:check` checks it like a generated one. Two icons do this: `container`, whose top and bottom corners join a curve that the rule leaves round while the other four are points, and `party-popper`, whose streamers are curves by nature.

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

| Rule | What it asks for                                                                                               |
| ---- | -------------------------------------------------------------------------------------------------------------- |
| N1   | Kebab-case, starting with a letter: `arrow-right`.                                                             |
| N2   | The object in the drawing, in English and singular: `trash`, not `delete-item`.                                |
| N3   | The object, then what changes it: `bell-off`, `user-plus`.                                                     |
| N4   | The shape around it comes first: `circle-check`.                                                               |
| N5   | No style and no animation in a name: those are the `variant` and `animate` props.                              |
| N6   | A name or an alias belongs to one icon.                                                                        |
| N7   | One drawing, one name. The same drawing under another name is an alias.                                        |
| N8   | A published name never goes away: a rename leaves an alias.                                                    |
| N9   | `icon`, `all`, `approved`, and names that start with `category-` or `animated-` are reserved for the registry. |

The checker also reports tags that repeat the name or are not lowercase (T1), unknown categories (T2), files without a record or the other way around (M1), generated fields out of date (M2), exceptions that are no longer needed (E1), a manifest that does not match its schema (S1) and missing license texts (L1).

## Animated icons

`animated/icon.tsx` is the engine. It has no movements of its own: each animated icon brings its frames, made by hand for what the icon shows. An icon without an animation by hand has no animated copy and stays static.

- Only `transform` and `opacity` move. A run lasts 150 to 1600 ms and a loop cycle 800 to 3600 ms; a run ends where the static icon is. The longest times are a ceiling, for weight and balance to settle, not a default: each family of the motion guide has its own.
- Nothing goes more than 2 units out of the 24 grid.
- With reduced motion nothing moves. Test it, and test that a loop stops off screen.
- `tests/animated.test.tsx` checks the engine.

The registry item of an animated icon is `animated-<name>`, the only names that do not follow N1 to N4: the prefix keeps it next to the static icon in the CLI, and N9 reserves it.

### An animation by hand

The record says `"archetype": "custom"`, and the movement goes in `icons/motion/<name>.json`. `pnpm icons:build` writes `registry/default/components/icons/animated/<name>.tsx` from it; do not edit those files. New files use the second format, `"version": 2`:

```json
{
  "$schema": "../motion.schema.json",
  "version": 2,
  "intent": "the clapper snaps shut and a spark flies off",
  "trigger": "hover",
  "duration": 450,
  "extras": ["<path d=\"M19 3l1-1\" />"],
  "split": [{ "part": 0, "segments": ["M3 9h9", "M12 9h9"] }],
  "tracks": [
    {
      "parts": ["0.0"],
      "origin": "3 9",
      "frames": [
        { "easing": "ease-out" },
        { "rotate": -12, "easing": "ease-in" },
        { "rotate": 3 },
        {}
      ],
      "spring": "lively"
    },
    { "parts": ["0.1"], "at": [0.1, 1], "frames": [{}, { "y": 1 }, {}], "easing": "ease-in-out" },
    { "parts": [1, 2], "at": [0, 0.8], "stagger": 0.15, "frames": [{}, { "scale": 0.9 }, {}] },
    {
      "parts": ["e0"],
      "at": [0.4, 0.9],
      "frames": [{ "opacity": 0 }, { "opacity": 1, "x": 1, "y": -1 }, { "opacity": 0 }]
    }
  ],
  "variants": { "filled": { "tracks": [{ "parts": [1], "frames": [{}, { "y": -1 }, {}] }] } }
}
```

- `intent`: what the movement says, in a sentence. The site shows it, and the design review reads the movement against it.
- `trigger`: the one the icon is made for. The site previews it, and the registry item says it; people can still pick any other.
- `duration`: one run, 150 to 1600 ms. `cycle`: one loop, 800 to 3600 ms; three runs when it is not there. A loop plays the run at its own speed, then the icon stands still until the cycle ends; with `cycle` equal to `duration` it never rests, as a loader needs. In the first format the run stretches over the whole cycle. `easing`: between each two frames, a keyword or a `cubic-bezier` that does not overshoot, so the check sees every place a part goes; `ease-out` when it is not there.
- `tracks`: each one moves the whole icon, or its `parts`. A part is an element of the regular drawing (`1`), an extra (`"e0"`) or a piece of a split element (`"0.1"`, piece 1 of element 0). Each part is in one track at most, and one track at most moves the whole icon.
- `origin`: where the track turns and grows from, as `"x y"` on the 24 grid, or `"center"` for the middle of each part. The middle of the icon when it is not there.
- `at`: when the track plays, as a share of the run, like `[0.3, 1]`. Before it, the track holds its first frame; after, its last.
- `frames`: `x` and `y` in units of the grid, `rotate` in degrees, `scale` as one number or across and down, `opacity`, and `offset` from 0 to 1. A field that is not there is at rest. The first frame may be anywhere; the last one is the icon at rest, or a full turn of it. When a part and the whole icon both move, the two together end at rest: a turn of 216° and one of 144° are a full turn. A turn that starts at an angle where the drawing looks the same, like 90° for `x` or 72° for `star`, does not jump.
- `easing` of a frame: how it goes to the next one, so going up can slow down and falling can speed up in one track; the last frame has none. `"steps(1, end)"` jumps to the next frame, only to switch the opacity in place, or between two frames at opacity 0, to move what is hidden. `easing` of a track: for the frames without one, in place of the file's. `spring`: only for the way from the last frame but one to the last, in place of an easing there: `"firm"` goes 5% past its last frame, `"lively"` 16% and `"loose"` 30%, and each ends when 0.8% of the way is left. The engine plays it as a `linear()` easing, and as `ease-out` where the browser has no `linear()`; the check follows the same curve. In `active`, the way to the pose takes the easing or the spring of that last part, so the check follows it there too: a spring goes past the pose, and `steps(1, end)` would jump to it.
- `stagger`: the track's parts play one after the other, each this share of the run later. `at` is the window of the first one; the others are as long, and end past it. It needs two parts or more, and an `at` that leaves the last one inside the run: with three parts and a stagger of 0.15, up to 0.7.
- `extras`: shapes the animated copy draws after the drawing, one element each, like a spark or a motion line. They rest hidden, at opacity 0, and only show while a track moves them: a track of extras moves no drawn parts, and ends at opacity 0, in any place. They stay where they are when the whole icon moves, so a wave or a trail does not go along. For that the engine wraps the drawing in a group: the children a person adds to the icon stay with the extras then, and move with the whole icon when it has none. In `pose`, `{}` shows them; `{ "opacity": 0 }` keeps them hidden.
- `split`: draws an element of the regular drawing again in pieces, so each piece moves on its own. `segments` is the path data of each one, in any order. Together they draw the element, no more and no less, or the check says where they do not. They only show while the icon moves, in place of the element, so the icon stands still as the static one. Where two pieces meet their round ends overlap: in a colour with alpha, a darker dot shows there during the movement, so keep the cuts where the pieces come apart. Lines, polylines, polygons and paths without fill can be split. When the drawing changes, write the pieces again.
- `touch`: `true` on a track whose parts are meant to meet another part, like the two halves of a clasp, so A8 lets them.
- `pose`: where `active` stays. Give one to every track, `{}` for the ones that stay, or to none: then `active` plays a run.
- `partsHash` in the record sums up every element of the regular drawing the tracks move, the split ones included. When the drawing changes, the check stops until a person looks at the parts again and copies the new value from its message.
- `--icon-duration` and `--icon-ease` tune it; a track or a frame with its own easing or spring keeps it, and the rest of a loop grows and shrinks with the run.
- `variants`: what each style does. The weights and `duotone` draw the regular elements, so the parts are the same, and the layer behind in `duotone` moves with the parts it copies; they take `"auto"`. In `sharp` and `filled` the build compares each drawing with the regular one (`"auto"`): when the elements line up it plays; when they are the same elements in another order it finds each moved part, with about the same middle and size; when not, the icon stays still in that style (`still` in the generated file). With `split` it plays in `sharp` when the pieces, with square ends, draw the icon again to within 0.2% of its ink: a cut on a straight stretch or a wide curve does, one on a tight corner sticks out and the icon stays still there. It also stays still in a `filled` with its own drawing, and in `duotone` when the layer behind copies the split element. A list gives the element of that drawing for each regular one, by hand; two parts that move cannot be the same one. A movement of the whole icon works in every style. When none of that fits, an object is a movement of its own for `sharp` or `filled`: `tracks`, and `extras` and `split` if it needs them, with parts counted in that drawing. Its extras go along when the whole icon moves, so one can cover a cut-out detail and draw back to show it. The trigger and the times are the ones of the file, and the rules below measure it on that drawing. There `split` also cuts a solid element, into areas that paint it again. A style that stays still, or says `"static"`, does not pass (A12).
- `base`: the name of an icon whose movement this one shares, for a family of icons drawn alike. Its tracks, extras and pieces come first, with its elements found in this drawing by their text; the file may change the timing and add tracks of its own. A base has no base. `family` names the group of the motion guide the icon follows; nothing reads it yet.

The first format, without `version`, still builds: it needs `easing`, and has none of the fields above from `intent` on, nor parts other than numbers.

### The design review

Each movement goes through a design review before it lands: a person approves how it moves and when, on a sheet that plays it.

1. `pnpm motion:sheet heart star bell` writes `dist/motion-sheet.html`: each icon in each of its styles, at 24 and 64 px, with its trigger and in a loop, on light and on dark, with the real engine. It has a button that stops the loops and a link that turns on reduced motion. `--video` also records `dist/motion-sheet-video/motion-sheet.webm` in Chromium (`pnpm exec playwright-core install chromium` once). The sheet plays a movement whether it is approved or not, and says which.
2. The reviewer approves it, in the pull request or its task.
3. `pnpm motion:approve heart star bell --by "Mary Read" --ref "#30"` writes their approval in `icons/motion/approved.json`, with a summary of each movement as it is. Commas between the names work too.

The build makes an animated copy, and the site a preview, only of a movement approved as it is now. Any change to its file, to the file of its base, or to a drawing it moves (regular, sharp, filled or its duotone tones) needs a new review: until then, the icon stays static and the check says so (A6). The layout of the files and `$schema` do not count.

| Rule | What it checks for `custom`                                                                                                                                                                                                                                                                                              |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A1   | The record and `icons/motion/<name>.json` come together, with parts that exist and tracks that end at rest, together with the one of the whole icon, in the regular drawing and in the `sharp` and `filled` that play, with every element those draw. Extras end hidden.                                                 |
| A2   | `partsHash` matches the parts the tracks move.                                                                                                                                                                                                                                                                           |
| A3   | At every moment of the run, and in the pose, the ink stays at most 2 units past the box.                                                                                                                                                                                                                                 |
| A4   | The run, the loop, the easings and the springs are ones the engine plays as written, and nothing jumps in sight: not by `steps(1, end)`, not between two frames less than 8 ms apart (one image of a 120 Hz screen), not on the way to the pose. The opacity alone may switch at once.                                   |
| A5   | Extras, pieces, the base and the order of each style are found, and every extra is in a track.                                                                                                                                                                                                                           |
| A6   | `approved.json` approves the movement and its drawings as they are, and lists only icons with a movement, in order.                                                                                                                                                                                                      |
| A7   | The movement takes at most 0.60 KB with gzip, 6 tracks as written and 8 frames a track.                                                                                                                                                                                                                                  |
| A8   | Parts apart at rest stay at least 0.5 apart at every moment, in the regular drawing and in the `sharp` that plays, unless a track says `touch`. A part that does not show, under 0.2 of opacity, touches nothing.                                                                                                        |
| A9   | Each track moves enough to see at 24 px: 1 unit, 6°, 8% of its size, or half its opacity.                                                                                                                                                                                                                                |
| A10  | The movement is more than the whole icon growing or fading, the pulse any icon could have. Tracks that name every part and move them alike are the whole icon too, and so are tracks that undo each other or move while nothing shows. Two icons of different families that move alike get a warning.                    |
| A11  | A stretch thickens a line at most 1.25 times more one way than another: a line along the stretch keeps its width, a curve does not. The track of the part and the one of the whole icon count together. A small solid dot, a filled circle of radius 1 or less or an `h.01`, has no line: it stretches up to 1.67 times. |
| A12  | Every style the icon has moves: with the movement of the icon, or with one of its own in `variants`.                                                                                                                                                                                                                     |

A7 to A12 are measured only when A1 to A5 pass. Their numbers come from the movement plan and may change with the motion guide. The movements approved before these rules take exceptions with a reason, until they are redone.

## Import a folder of SVGs

```bash
pnpm icons:import <folder> --since <version> --tags <tags.json>
pnpm icons:build
```

The folder stays outside the repository, and `tags.json` is an object of icon name to list of words. The importer rounds coordinates, fills small dots, turns identical drawings into aliases and suggests a category for each new icon. It refuses any file that is not a flat 24 × 24 drawing, and lists what it refused. Running it again changes nothing, and it keeps categories and tags edited by hand.

Review every suggested category, and add the license text that the drawings need to `LICENSES` and to the comment below the imports of both `icon.tsx` files in the same PR.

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
