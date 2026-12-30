// @vitest-environment node
import { expect, test } from "vitest";

import {
  choreographyMoments,
  engineChoreography,
  resolveChoreography,
  styleMotion,
  type Choreography,
  type Moving,
} from "../scripts/lib/choreography.ts";
import {
  collisionFindings,
  genericFindings,
  motionBytes,
  motionShape,
  perceptibleFindings,
  qualityFindings,
  QUALITY,
  strokeFindings,
  styleFindings,
  weightFindings,
} from "../scripts/lib/quality.ts";
import { withSquareEnds } from "../scripts/lib/sharp.ts";
import { svg } from "./icon-files.ts";

/** Two solid dots 4 apart, part 0 and part 1, and a line across the bottom, part 2. */
const dots = svg(
  '<circle cx="9" cy="12" r="1" fill="currentColor" /><circle cx="15" cy="12" r="1" fill="currentColor" /><path d="M4 20h16" />'
);

const hop = (tracks: Choreography["tracks"], extra: Partial<Choreography> = {}): Choreography => ({
  version: 2,
  intent: "the dots hop",
  trigger: "hover",
  duration: 400,
  tracks,
  ...extra,
});

function moving(choreography: Choreography, drawing = dots): Moving {
  const { moving, problems } = resolveChoreography(choreography, drawing);
  if (!moving) throw new Error(JSON.stringify(problems));
  return moving;
}

const rules = (findings: { rule: string }[]) => findings.map(({ rule }) => rule);

test("A7: the movement of an icon stays under its bytes, tracks and frames", () => {
  const light = moving(hop([{ parts: [0], frames: [{}, { y: -2 }, {}] }]));
  expect(weightFindings(light, engineChoreography(light))).toEqual([]);
  expect(motionBytes(engineChoreography(light))).toBeLessThan(QUALITY.bytes);

  const steps = Array.from({ length: 9 }, (_, index) => (index % 2 ? { y: -2 } : {}));
  const busy = moving(hop([{ parts: [0], frames: steps }]));
  expect(weightFindings(busy, engineChoreography(busy))).toEqual([
    { rule: "A7", message: "track 0 has 9 frames; at most 8" },
  ]);

  const many = moving(
    hop(
      Array.from({ length: 7 }, (_, index) => ({
        parts: [index % 3],
        at: [index / 10, index / 10 + 0.3] as [number, number],
        frames: [{}, { y: -2 }, {}],
      }))
    )
  );
  const heavy = {
    ...engineChoreography(light),
    add: Array.from({ length: 80 }, (_, index): [tag: "path", props: Record<string, string>] => [
      "path",
      { d: `M${(index * 7919) % 997} ${(index * 104729) % 991}L${index ** 3 % 983} 3` },
    ]),
  };
  expect(weightFindings(light, heavy)).toEqual([
    {
      rule: "A7",
      message: expect.stringMatching(
        /^the movement takes \d\.\d\d KB with gzip; the limit is 0\.60 KB$/
      ),
    },
  ]);
  expect(weightFindings(many, engineChoreography(many))).toContainEqual({
    rule: "A7",
    message: "7 tracks; at most 6: a stagger moves many parts in one",
  });
});

test("A8: parts apart at rest keep room between them, unless the track says touch", async () => {
  // Each dot moves 2.5 toward the other: their lines meet in the middle.
  const meet = hop([
    { parts: [0], frames: [{}, { x: 2.5 }, {}] },
    { parts: [1], frames: [{}, { x: -2.5 }, {}] },
  ]);
  expect(await collisionFindings(moving(meet))).toEqual([
    { rule: "A8", message: expect.stringMatching(/^parts 0 and 1 come within 0.5 of each other/) },
  ]);
  const touching = hop([
    { parts: [0], touch: true, frames: [{}, { x: 2.5 }, {}] },
    { parts: [1], frames: [{}, { x: -2.5 }, {}] },
  ]);
  expect(await collisionFindings(moving(touching))).toEqual([]);
  // The limit is a real distance: 2 between the lines of the two dots.
  const close = (x: number) =>
    collisionFindings(moving(hop([{ parts: [0], frames: [{}, { x }, {}] }])));
  expect(await close(1.5)).toEqual([]);
  expect(rules(await close(1.62))).toEqual(["A8"]);
  // One unit each still leaves room.
  const near = hop([
    { parts: [0], frames: [{}, { x: 0.5 }, {}] },
    { parts: [1], frames: [{}, { x: -0.5 }, {}] },
  ]);
  expect(await collisionFindings(moving(near))).toEqual([]);
});

test("A8: parts that touch at rest, or that move together, are left alone", async () => {
  const joined = svg('<path d="M4 12h8" /><path d="M12 12h8" />');
  expect(
    await collisionFindings(moving(hop([{ parts: [0], frames: [{}, { y: -2 }, {}] }]), joined))
  ).toEqual([]);
  // What does not show touches nothing: an extra before it appears, or a part that faded.
  const passing = (opacity: number) =>
    moving(
      hop([{ parts: ["e0"], frames: [{ y: 4, opacity: 0 }, { y: 1, opacity }, { opacity: 0 }] }], {
        extras: ['<path d="M4 15h2" />'],
      })
    );
  expect(await collisionFindings(passing(0.1))).toEqual([]);
  expect(rules(await collisionFindings(passing(1)))).toEqual(["A8"]);
  const faded = (opacity: number) =>
    moving(hop([{ parts: [0], frames: [{}, { x: 3, opacity }, { opacity: 0, offset: 0.9 }, {}] }]));
  expect(rules(await collisionFindings(faded(1)))).toEqual(["A8"]);
  // The whole icon goes to an extra, which stays where it is; its drawing keeps its distances.
  const down = async (tracks: Choreography["tracks"]) =>
    rules(
      await collisionFindings(
        moving(
          hop(
            [
              ...tracks,
              {
                parts: ["e0"],
                frames: [{ opacity: 0 }, { offset: 0.1 }, { offset: 0.9 }, { opacity: 0 }],
              },
            ],
            { extras: ['<path d="M9 6v1" />'] }
          )
        )
      )
    );
  expect(await down([{ frames: [{}, { y: 2 }, {}] }])).toEqual([]);
  expect(await down([{ frames: [{}, { y: -4 }, {}] }])).toEqual(["A8"]);
  expect(
    await down([{ frames: [{}, { y: -4, opacity: 0.1 }, {}], easing: "steps(1, end)" }])
  ).toEqual([]);
  // The whole icon moves as one.
  expect(await collisionFindings(moving(hop([{ frames: [{}, { scale: 1.2 }, {}] }])))).toEqual([]);
});

test("A8: an extra that rests out of the image is measured where it comes in", async () => {
  const line = svg('<path d="M9 9h2" />');
  const visit = (extra: string, x: number, y = 0) =>
    collisionFindings(
      moving(
        hop(
          [
            {
              parts: ["e0"],
              frames: [
                { opacity: 0, x, y },
                { x, y },
                { opacity: 0, x, y },
              ],
            },
          ],
          { extras: [extra] }
        ),
        line
      )
    );
  // Half out of the image, and all out of it, on each side.
  expect(rules(await visit('<path d="M26 9h10" />', -25))).toEqual(["A8"]);
  expect(rules(await visit('<path d="M40 9h2" />', -31))).toEqual(["A8"]);
  expect(rules(await visit('<path d="M-16 9h12" />', 14))).toEqual(["A8"]);
  expect(rules(await visit('<path d="M9 26v10" />', 0, -25))).toEqual(["A8"]);
  expect(rules(await visit('<path d="M9 -16v12" />', 0, 14))).toEqual(["A8"]);
  // One that comes in and stays far.
  expect(await visit('<path d="M26 18h10" />', -25)).toEqual([]);
});

test("A8: the square ends of sharp count too, and a pair that meets in both is said once", async () => {
  // Two short lines, end to end with 3 between them: round ends reach as far, square corners farther.
  const ends = svg('<path d="M4 12h4" /><path d="M13 8l3 3" />');
  const sharp = (movement: Moving) =>
    collisionFindings(movement, { drawing: withSquareEnds(movement.regular) });
  const slide = (x: number) => moving(hop([{ parts: [0], frames: [{}, { x, y: -3 }, {}] }]), ends);
  expect(await sharp(slide(1))).toEqual([]);
  expect(await collisionFindings(slide(2.5))).toEqual([]);
  expect(await sharp(slide(2.5))).toEqual([
    {
      rule: "A8",
      message: expect.stringMatching(
        /^part 0 and part 1 come within 0.5 of each other in sharp at/
      ),
    },
  ]);
  const both = await sharp(slide(4));
  expect(both).toEqual([
    {
      rule: "A8",
      message: expect.stringMatching(/^parts 0 and 1 come within 0.5 of each other at/),
    },
  ]);
  // `touch` lets them in every style.
  expect(
    await sharp(
      moving(hop([{ parts: [0], touch: true, frames: [{}, { x: 2.5, y: -3 }, {}] }]), ends)
    )
  ).toEqual([]);
});

test("A8 names the parts of sharp as the movement does, in whatever order it draws them", async () => {
  const meet = moving(hop([{ parts: [0], frames: [{}, { x: 5 }, {}] }]));
  // The same dots the other way round, and one only sharp has where nothing else goes.
  const drawing = svg(
    '<circle cx="15" cy="16" r="1" fill="currentColor" /><path d="M4 20h16" /><circle cx="9" cy="12" r="1" fill="currentColor" /><circle cx="14" cy="12" r="1" fill="currentColor" />',
    "sharp"
  );
  const still = moving(hop([{ parts: [0], frames: [{}, { y: -2 }, {}] }]));
  expect(await collisionFindings(still, { drawing, order: [2, 0, 1] })).toEqual([]);
  expect(rules(await collisionFindings(meet))).toEqual(["A8"]);
  expect(await collisionFindings(meet, { drawing, order: [2, 0, 1] })).toEqual([
    { rule: "A8", message: expect.stringMatching(/^parts 0 and 1 /) },
    { rule: "A8", message: expect.stringMatching(/^part 0 and element 3 of sharp .* in sharp at/) },
  ]);
});

test("A8 finds parts that meet far from where they rest", async () => {
  // The part turns on a point away from it, half a turn, and lands on the other.
  const far = svg('<path d="M4 4h2" /><path d="M18 20h2" />');
  const turn = (rotate: number) =>
    collisionFindings(
      moving(hop([{ parts: [0], origin: "12 12", frames: [{}, { rotate }, {}] }]), far)
    );
  expect(rules(await turn(180))).toEqual(["A8"]);
  expect(await turn(90)).toEqual([]);
});

test("A8 lets the event loop turn at every moment, so the drawings do not pile up", async () => {
  let turns = 0;
  let measuring = true;
  const count = () => {
    turns++;
    if (measuring) setImmediate(count);
  };
  setImmediate(count);
  const movement = moving(hop([{ parts: [0], frames: [{}, { x: 1 }, {}] }]));
  await collisionFindings(movement);
  measuring = false;
  expect(turns).toBeGreaterThanOrEqual(choreographyMoments(movement).length);
});

test("A9: every track moves enough to see at 24 px", () => {
  expect(perceptibleFindings(moving(hop([{ parts: [0], frames: [{}, { y: -1 }, {}] }])))).toEqual(
    []
  );
  expect(
    perceptibleFindings(
      moving(
        hop([
          { parts: [0], frames: [{}, { y: -0.4 }, {}] },
          { parts: [1], frames: [{}, { rotate: 6 }, {}] },
          { parts: [2], frames: [{}, { scale: 1.05 }, {}] },
        ])
      )
    )
  ).toEqual([
    { rule: "A9", message: expect.stringMatching(/^track 0 barely moves: 0.40 units/) },
    { rule: "A9", message: expect.stringMatching(/^track 2 barely moves: .* 5% of its size/) },
  ]);
  // Right at the limits: 8% smaller, half faded, and an extra that half shows.
  const least = hop(
    [
      { parts: [0], frames: [{}, { scale: 0.92 }, {}] },
      { parts: [1], frames: [{}, { opacity: 0.5 }, {}] },
      { parts: ["e0"], frames: [{ opacity: 0 }, { opacity: 0.5 }, { opacity: 0 }] },
    ],
    { extras: ['<path d="M12 4v2" />'] }
  );
  expect(perceptibleFindings(moving(least))).toEqual([]);
  // Just under them, and the message says how much it fades.
  const faint = hop(
    [
      { parts: [1], frames: [{}, { opacity: 0.6 }, {}] },
      { parts: ["e0"], frames: [{ opacity: 0 }, { opacity: 0.3 }, { opacity: 0 }] },
    ],
    { extras: ['<path d="M12 4v2" />'] }
  );
  expect(perceptibleFindings(moving(faint)).map(({ message }) => message)).toEqual([
    expect.stringMatching(/^track 0 barely moves: .* 40% of its opacity; .* 50% of its opacity$/),
    expect.stringMatching(/^track 1 barely moves: .* 30% of its opacity;/),
  ]);
});

test("A10: the whole icon growing or fading alone is the pulse any icon could have", () => {
  expect(rules(genericFindings(moving(hop([{ frames: [{}, { scale: 1.2 }, {}] }]))))).toEqual([
    "A10",
  ]);
  expect(
    rules(genericFindings(moving(hop([{ frames: [{}, { opacity: 0.4, scale: 0.9 }, {}] }]))))
  ).toEqual(["A10"]);
  // Naming every element, in one track or in many, is still the whole icon.
  const heart = svg('<path d="M12 20 4 12a5 5 0 0 1 8-6 5 5 0 0 1 8 6Z" />');
  expect(
    rules(
      genericFindings(
        moving(hop([{ parts: [0], origin: "center", frames: [{}, { scale: 1.2 }, {}] }]), heart)
      )
    )
  ).toEqual(["A10"]);
  const grow = [{}, { scale: 1.2 }, {}];
  expect(rules(genericFindings(moving(hop([{ parts: [0, 1, 2], frames: grow }]))))).toEqual([
    "A10",
  ]);
  expect(
    rules(
      genericFindings(
        moving(
          hop([
            { parts: [0, 2], frames: grow },
            { parts: [1], frames: grow },
          ])
        )
      )
    )
  ).toEqual(["A10"]);
  const pieces = hop([{ parts: [0, 1, "2.0", "2.1"], frames: grow }], {
    split: [{ part: 2, segments: ["M4 20h8", "M12 20h8"] }],
  });
  expect(rules(genericFindings(moving(pieces)))).toEqual(["A10"]);
  // Some of the parts, one after the other, or with an extra: the movement says something.
  expect(genericFindings(moving(hop([{ parts: [0, 1], frames: grow }])))).toEqual([]);
  expect(
    genericFindings(moving(hop([{ parts: [0, 1, 2], at: [0, 0.6], stagger: 0.2, frames: grow }])))
  ).toEqual([]);
  const spark = hop(
    [{ frames: grow }, { parts: ["e0"], frames: [{ opacity: 0 }, {}, { opacity: 0 }] }],
    { extras: ['<path d="M12 4v2" />'] }
  );
  expect(genericFindings(moving(spark))).toEqual([]);
  // A turn, a hop or a part of its own says more.
  expect(genericFindings(moving(hop([{ frames: [{}, { rotate: 10 }, {}] }])))).toEqual([]);
  expect(genericFindings(moving(hop([{ frames: [{}, { y: -2 }, {}] }])))).toEqual([]);
  expect(
    genericFindings(
      moving(
        hop([{ frames: [{}, { scale: 1.2 }, {}] }, { parts: [0], frames: [{}, { y: -2 }, {}] }])
      )
    )
  ).toEqual([]);
});

test("A10: tracks that undo each other, or that move while nothing shows, are the pulse too", () => {
  const grow = (scale: number) => [{}, { scale }, {}];
  // A turn one way and the same turn back leave only the growth.
  const undone = (part: number) =>
    rules(
      genericFindings(
        moving(
          hop([
            { frames: [{}, { rotate: 40, scale: 1.2 }, {}] },
            { parts: [0, 1, 2], frames: [{}, { rotate: part }, {}] },
          ])
        )
      )
    );
  expect(undone(-40)).toEqual(["A10"]);
  expect(undone(-10)).toEqual([]);
  expect(
    rules(
      genericFindings(moving(hop([{ frames: grow(1.2) }, { parts: [0, 1, 2], frames: grow(1.1) }])))
    )
  ).toEqual(["A10"]);
  // It hides, goes elsewhere and comes back: only the fade shows.
  const away = hop([
    {
      frames: [
        { easing: "steps(1, end)" },
        { opacity: 0, easing: "steps(1, end)" },
        { opacity: 0, x: 4, rotate: 90 },
        { opacity: 0, easing: "steps(1, end)" },
        {},
      ],
    },
  ]);
  expect(rules(genericFindings(moving(away)))).toEqual(["A10"]);
  // In sight, the same trip says something.
  const seen = hop([{ frames: [{}, { opacity: 0.5, x: 4, rotate: 90 }, {}] }]);
  expect(genericFindings(moving(seen))).toEqual([]);
  // Each part around its own middle is not the whole icon growing.
  const own = hop([
    { parts: [0, 1, 2], origin: "center", stagger: 0.1, at: [0, 0.6], frames: grow(1.2) },
  ]);
  expect(genericFindings(moving(own))).toEqual([]);
});

test("A10 warning: the shape of a movement leaves out which parts move", () => {
  const a = moving(hop([{ parts: [0], frames: [{}, { y: -2 }, {}] }]));
  const b = moving(hop([{ parts: [1], frames: [{}, { y: -2 }, {}] }]));
  const c = moving(hop([{ parts: [1], frames: [{}, { y: -3 }, {}] }]));
  expect(motionShape(engineChoreography(a))).toBe(motionShape(engineChoreography(b)));
  expect(motionShape(engineChoreography(a))).not.toBe(motionShape(engineChoreography(c)));
});

test("A11: a stretch may not thicken a line one way more than another", () => {
  // A line along the stretch keeps its width.
  expect(
    strokeFindings(moving(hop([{ parts: [2], frames: [{}, { scale: [0.4, 1] }, {}] }])))
  ).toEqual([]);
  // A ring turns every way: a squash makes its line uneven.
  const ring = svg('<circle cx="12" cy="12" r="6" />');
  expect(
    strokeFindings(moving(hop([{ parts: [0], frames: [{}, { scale: [1, 0.5] }, {}] }]), ring))
  ).toEqual([
    {
      rule: "A11",
      message:
        "track 0 stretches its lines 2.00 times thicker one way than the other; at most 1.25",
    },
  ]);
  // A little is fine, and a uniform scale keeps every line even.
  expect(
    strokeFindings(moving(hop([{ parts: [0], frames: [{}, { scale: [1, 0.85] }, {}] }])))
  ).toEqual([]);
  expect(
    strokeFindings(moving(hop([{ parts: [0, 1], frames: [{}, { scale: 0.5 }, {}] }])))
  ).toEqual([]);
  // An extra stretched while it does not show looks like nothing.
  const hidden = hop(
    [{ parts: ["e0"], frames: [{ opacity: 0, scale: [1, 0.3] }, { opacity: 1 }, { opacity: 0 }] }],
    { extras: ['<circle cx="12" cy="4" r="2" />'], easing: "linear" }
  );
  expect(strokeFindings(moving(hidden))).not.toContainEqual(
    expect.objectContaining({ message: expect.stringContaining("3.33") })
  );
  // The whole icon has the dots too.
  expect(rules(strokeFindings(moving(hop([{ frames: [{}, { scale: [1, 0.5] }, {}] }]))))).toEqual([
    "A11",
  ]);
});

test("A11: the track of a part and the one of the whole icon count together", () => {
  const ring = svg('<circle cx="12" cy="12" r="6" /><path d="M4 21h16" />');
  const both = (whole: [number, number], part: [number, number]) =>
    strokeFindings(
      moving(
        hop([
          { frames: [{}, { scale: whole }, {}] },
          { parts: [0], frames: [{}, { scale: part }, {}] },
        ]),
        ring
      )
    );
  expect(both([1.2, 1], [1, 1.2])).toEqual([]);
  // 1.2 each is under the limit alone, and 1.44 together.
  expect(both([1.2, 1], [1.2, 1])).toEqual([
    { rule: "A11", message: expect.stringMatching(/^track 1 stretches its lines 1\.44 /) },
  ]);
  // One undoes the other: on the screen the ring keeps its line.
  expect(both([1.5, 1], [1 / 1.5, 1]).map(({ message }) => message)).toEqual([]);
  // An extra stays out of the stretch of the whole icon.
  const line = svg('<path d="M4 12h16" />');
  const wave = hop(
    [
      { frames: [{}, { scale: [1.5, 1] }, {}] },
      { parts: ["e0"], frames: [{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }] },
    ],
    { extras: ['<circle cx="12" cy="4" r="2" />'] }
  );
  expect(strokeFindings(moving(wave, line))).toEqual([]);
});

test("A11: a small solid dot has no line to thicken, and stretches up to 5/3", () => {
  const squash = (scale: [number, number], drawing: string, parts = [0]) =>
    strokeFindings(moving(hop([{ parts, frames: [{}, { scale }, {}] }]), svg(drawing)));
  const dot = '<circle cx="12" cy="12" r="1" fill="currentColor" />';
  // 1.24 over 0.76, as the pilot of `ellipsis`: 1.63.
  expect(squash([1.24, 0.76], dot)).toEqual([]);
  expect(squash([1.25, 0.75], dot)).toEqual([]);
  expect(squash([1.7, 1], dot)).toEqual([
    {
      rule: "A11",
      message: "track 0 stretches a dot 1.70 times one way more than the other; at most 1.67",
    },
  ]);
  expect(squash([1, 0.5], dot)[0]?.message).toContain("2.00 times one way");
  // A dot written as a stroke, which only runs across: along itself it is a dash too.
  const mark = '<path d="M12 17h.01" />';
  expect(squash([1.24, 0.76], mark)).toEqual([]);
  expect(squash([2, 1], mark)[0]?.message).toContain("2.00 times one way");
  // A hollow circle, a bigger one and a short line are lines.
  expect(squash([1.24, 0.76], '<circle cx="12" cy="12" r="1" />')).toHaveLength(1);
  expect(
    squash([1.24, 0.76], '<circle cx="12" cy="12" r="1.5" fill="currentColor" />')
  ).toHaveLength(1);
  expect(squash([2, 1], '<path d="M12 17h2" />')).toEqual([]);
  // In one track, each part has its own limit.
  const both = `${dot}<circle cx="12" cy="12" r="6" />`;
  expect(squash([1.24, 0.76], both, [0, 1]).map(({ message }) => message)).toEqual([
    expect.stringMatching(/^track 0 stretches its lines 1\.63 /),
  ]);
  expect(squash([2, 1], both, [0, 1])).toHaveLength(2);
});

test("A12: every style moves, whatever the file says", async () => {
  const filled = svg('<path d="M2 2h20v20H2z" />', "filled");
  const file = hop([{ parts: [0], frames: [{}, { y: -2 }, {}] }]);
  const styles = styleMotion(moving(file), { filled });
  const still = { rule: "A12", message: expect.stringMatching(/^filled stays still: /) };
  expect(styles.still).toEqual(["filled"]);
  expect(styleFindings(styles, ["regular", "filled"])).toEqual([still]);
  // A style the icon does not have does not count.
  expect(styleFindings(styles, ["regular"])).toEqual([]);
  const said = { ...file, variants: { filled: "static" as const } };
  expect(styleFindings(styleMotion(moving(said), { filled }), ["filled"])).toEqual([still]);
  // A movement of its own moves it, and follows the same rules on its drawing.
  const own = (y: number) => ({
    ...file,
    variants: { filled: { tracks: [{ frames: [{}, { y }, {}] }] } },
  });
  const quality = async (y: number) =>
    (
      await qualityFindings({ choreography: own(y), drawings: { regular: dots, filled } }, [
        "regular",
        "filled",
      ])
    ).findings;
  expect(await quality(-2)).toEqual([]);
  expect(await quality(-0.5)).toEqual([
    { rule: "A9", message: expect.stringMatching(/^in filled, track 0 barely moves/) },
  ]);
});

test("qualityFindings runs every rule and gives the shape of the movement", async () => {
  const { findings, shape } = await qualityFindings(
    {
      choreography: hop([{ frames: [{}, { scale: 1.2 }, {}] }]),
      drawings: { regular: dots },
    },
    ["regular"]
  );
  expect(rules(findings)).toEqual(["A10"]);
  expect(shape).toEqual(expect.any(String));
});
