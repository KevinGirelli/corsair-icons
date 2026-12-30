# Changelog

## 0.2.1 (2026-12-30)

Every icon now moves in every style it has:

- 21 drawings stayed still in one style, such as `eye`, `house` and `settings` in `filled`, and `activity` in `sharp`. Each has a movement made for that drawing, with the idea of the regular one.
- The check refuses an icon that stays still in one of its styles.
- The drawings at rest, the names and the props do not change. The 21 icons need the new `animated/icon.tsx`, which the shadcn CLI offers to update when you add them again; with the older one they still work, and stay still in that style as before.

## 0.2.0 (2026-12-30)

Every icon has an animation of its own, on the web:

- 640 more animations by hand, so all 1,865 icons have an `animated-<name>` item next to the static one. Each movement shows what the icon is, and each was approved in the design review.
- 296 of the 1,865 animations are made for a click, such as the shapes, the math signs and the Greek letters. The others are made for hover, but for 5 loops and 8 that turn to another state. `animate` still takes any trigger.
- The drawings, names, props and engine are the ones of 0.1.0. An icon you already added does not change.

## 0.1.0 (2026-12-29)

The first icons, for the web. The React Native ones are in the repository and are not published yet:

- 1,865 icons in 24 categories, with search tags and aliases.
- The notices of the drawings, in full, in the `icon.tsx` that every icon installs.
- React components for React 18 and 19, and for React Native in the repository only, with the `thin`, `light`, `regular` and `bold` styles.
- A registry for the shadcn CLI, with one item per icon, one per category, and one with everything.
- `pnpm icons:check`, which checks every drawing and name against the rules in CONTRIBUTING.md.
- The check also draws every icon in `thin`, `light` and `bold`, and at 32, 24 and 16 px in `bold`, and reports where its shape changes.
- Small filled dots stay solid in `bold`.
- `pnpm icons:sheet`, which draws the icons at 16, 24 and 32 px on light and on dark, to review them by eye.
- The `sharp` style, with square ends and corners, on 1,821 icons. `pnpm icons:build` writes it from the regular drawing, and the check draws it to see that it stays on the canvas and keeps its shape. The other 44 are listed in `icons/pending.json`; a drawing by hand, marked `"generated": false`, gives one back.
- The `filled` style on 46 of the 95 icons apps use the most, drawn by hand, with details cut out so they work on any background. The check makes sure each one paints where its regular drawing does. Another 42 are lines only and have no `filled`; `docs/coverage.md` shows what waits, by category too.
- The `duotone` style on 50 of the 95 icons apps use the most: a layer at 20% opacity behind the regular lines, set with `--icon-tone-opacity` on the web and `toneOpacity` in React Native. The record of the icon says which shapes it paints, and the check makes sure they are closed and do not overlap.
- The engine of the animated icons, `animated-icon`: hover, click, focus, loop and active triggers, CSS variables to tune them, and nothing moves with reduced motion. It has no movements of its own: each icon brings its frames, in a short list of numbers.
- Animations by hand, `animated-<name>`, for the icons people use the most: `"archetype": "custom"` and the movement in `icons/motion/<name>.json`, with tracks that move the whole icon or some of its parts, one after another, and the trigger each icon is made for. The check makes sure the parts exist and still match the drawing, and measures every moment of the run so nothing goes more than 2 units out of the box. An icon without one has no animated copy, and in a style whose drawing does not have the parts, the icon stays still.
- The first 24 animations by hand, for the icons corsair-ui uses the most: `check`, the chevrons, `x`, `plus`, `minus`, `search`, `link`, `star`, `settings`, `clock` and others. `chevron-down` is made for `active` and turns over in its pose; `plus` turns into an `x`.
- 25 more, for the next most used icons: `copy`, `download`, `menu`, `eye`, `heart`, `gauge`, `layers`, `sparkles` and others. `chevron-up` turns over like `chevron-down`, and `panel-left` closes its panel in its pose.
- The second format of an animation by hand, `"version": 2`: an `intent` for each movement, an easing or a spring per track, a `stagger` across parts, `extras` the animated copy draws and hides at rest, `split` to move pieces of one line, which the check measures against it, `variants` for what each style does, and a `base` to share a movement across a family. Extras stay where they are when the whole icon moves. A style that draws the parts in another order still plays. The first format still builds. The site catalog goes to version 3, with the intent.
- Time and weight for the second format: an easing on each frame, or a jump while nothing shows, a spring, `"firm"`, `"lively"` or `"loose"`, only on the way back to rest, runs up to 1,600 ms and cycles up to 3,600 ms, and loops that play the run at its own speed and then rest. The animations of the first format move as before.
- `setIconLoops(paused)` in the engine stops every loop of the page at the static icon and starts them again together, for the pause control WCAG 2.2.2 asks for; `subscribeIconLoops` and `iconLoopsPaused` let a pause button follow it.
- A design review for each animation by hand: `pnpm motion:sheet` plays a batch in every style with the real engine, with an optional video, and `pnpm motion:approve` writes the approval in `icons/motion/approved.json`. Only a movement approved as it is gets an animated copy; any change to it or to its drawing waits for a new review. The 49 animations of the first two batches are approved as they were reviewed.
- The check measures the quality of each movement: its weight, parts that touch as they move, movement too small to see, the pulse any icon could have, lines and dots a stretch makes uneven, and styles that stay still without saying so (A7 to A12). The 9 movements of the first batches that break them have exceptions until they are redone. `pnpm size` also shows the largest movement, with a limit of 0.60 KB.
- `pnpm site:export`, which writes the catalog the docs site reads to `dist/site/icons.json`: every icon, its drawings in each style and its movement, as the components draw and move them.
- `docs/drawing-guide.md`: how the icons are drawn today, measured on the 95 most used, and the identity decisions that wait for approval.
