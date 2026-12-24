# Drawing guide

How a Corsair icon looks, so a new drawing sits well next to the others. The rules with an ID are checked by `pnpm icons:check` and listed in [CONTRIBUTING.md](../CONTRIBUTING.md). Everything else here is what the current drawings do. Follow it unless a reviewer agrees otherwise.

The numbers come from the 95 icons in `icons/most-used.json`: the ones Corsair UI and its website use. They were measured on 23 December 2026.

## Canvas and stroke

- A 24 by 24 canvas, stroke 2, round ends and joins, `currentColor` (G1, G4).
- Paint between 1 and 23 (G2), never past 0.5 and 23.5 (G3).
- At least 14 on the larger side (G10), at most 12 elements (G9). 87 of the 95 have 1 to 4 elements.
- A dot is a circle with a radius of 1 or less, filled (G7). 10 dots in the 95.

## Size on the canvas

The larger side, stroke included, depends on what the icon shows:

| Larger side | Icons | For                                                                         |
| ----------- | ----: | --------------------------------------------------------------------------- |
| 22          |    51 | Objects and shapes that fill the canvas: `circle`, `bell`, `folder`, `mail` |
| 20 to 21    |    24 | Objects with a lighter outline: `play`, `search`, `bookmark`, `user`        |
| 18          |     8 | Marks and text tools: `check`, `menu`, `bold`, `ellipsis`                   |
| 16          |     5 | Straight arrows and signs: `arrow-right`, `plus`, `minus`                   |
| 14          |     5 | Chevrons and `x`                                                            |

Two more sit between: `link` at 21.9 and `volume-x` at 21.5.

## Corners and curves

- A `rect` has a corner radius of 2 (12 of 18) or 1 (6 of 18).
- Where two straight lines meet in a curve, the radius is 2 (64 times) or 1 (55 times), then 4 (24) and 3 (7).
- A circle that holds a sign, like in `circle-check` or `info`, has a radius of 10.
- Square ends and corners are the `sharp` style, made from the regular drawing. Do not draw them in `regular`.

## The other styles

- `thin`, `light` and `bold` only change the stroke. `bold` makes each line 0.5 wider, so leave room between lines: W3 fails where a gap closes.
- `sharp` is generated; a drawing by hand is the exception (see CONTRIBUTING, Sharp).
- `filled` is drawn by hand, with details cut out, and paints where the regular drawing does (F1).
- `duotone` paints closed shapes of the regular drawing behind it (D1 to D3).

## Identity: open decisions

The list of icons to give a Corsair identity is `icons/most-used.json`, 95 drawings. It waits for approval from design (Mary Read) and Kevin. Until a decision is approved, nothing here changes the `regular` drawings: the decision of 17 December 2026 says the migration does not change how an icon looks.

A change to a regular drawing is a proposal of its own, with a before and after image reviewed in ClickUp. It never comes in the same pull request as a new style.

Questions for that review:

1. **Odd radii.** Nine of the 95 have curve radii outside 1, 2, 3 and 4, inherited from the source drawings: `star` (0.53, 2.12), `settings` (2.34), `file` (2.4), `heart` (0.56), `puzzle` (2.41, 2.5), `shield-check` (1.17), `zap` (0.5, 1.5), `volume-2` and `volume-x` (0.7, 1.4). Should they move to 1 or 2?
2. **Sizes.** Should icons at 21 (`calendar`, `house`) and 21.5 (`volume-x`) go to 20 or 22?
3. **A Corsair detail.** Is there one detail, like a corner or an end, that every icon should share? It would be drawn on a few icons first, as a before and after.

## Decisions

- **17 December 2026:** nothing changes how an icon looks during the migration from lucide-react.
- **17 December 2026:** `rounded` is a reserved name only. It comes back with a drawing of its own, with larger corners.
- `variant` is the only style prop. There is no `weight`.
