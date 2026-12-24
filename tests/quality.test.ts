// @vitest-environment node
import { expect, test } from "vitest";

import {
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
import { svg } from "./icon-files.ts";

/** Two dots 4 apart, part 0 and part 1, and a line across the bottom, part 2. */
const dots = svg(
  '<circle cx="9" cy="12" r="1" /><circle cx="15" cy="12" r="1" /><path d="M4 20h16" />'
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

test("A8: parts apart at rest keep room between them, unless the track says touch", () => {
  // Each dot moves 2.5 toward the other: their lines meet in the middle.
  const meet = hop([
    { parts: [0], frames: [{}, { x: 2.5 }, {}] },
    { parts: [1], frames: [{}, { x: -2.5 }, {}] },
  ]);
  expect(collisionFindings(moving(meet))).toEqual([
    { rule: "A8", message: expect.stringMatching(/^parts 0 and 1 come within 0.5 of each other/) },
  ]);
  const touching = hop([
    { parts: [0], touch: true, frames: [{}, { x: 2.5 }, {}] },
    { parts: [1], frames: [{}, { x: -2.5 }, {}] },
  ]);
  expect(collisionFindings(moving(touching))).toEqual([]);
  // The limit is a real distance: 2 between the lines of the two dots.
  const close = (x: number) =>
    collisionFindings(moving(hop([{ parts: [0], frames: [{}, { x }, {}] }])));
  expect(close(1.5)).toEqual([]);
  expect(rules(close(1.62))).toEqual(["A8"]);
  // One unit each still leaves room.
  const near = hop([
    { parts: [0], frames: [{}, { x: 0.5 }, {}] },
    { parts: [1], frames: [{}, { x: -0.5 }, {}] },
  ]);
  expect(collisionFindings(moving(near))).toEqual([]);
});

test("A8: parts that touch at rest, or that move together, are left alone", () => {
  const joined = svg('<path d="M4 12h8" /><path d="M12 12h8" />');
  expect(
    collisionFindings(moving(hop([{ parts: [0], frames: [{}, { y: -2 }, {}] }]), joined))
  ).toEqual([]);
  // What does not show touches nothing: an extra before it appears, or a part that faded.
  const passing = (opacity: number) =>
    moving(
      hop([{ parts: ["x0"], frames: [{ y: 4, opacity: 0 }, { y: 1, opacity }, { opacity: 0 }] }], {
        extras: ['<path d="M4 15h2" />'],
      })
    );
  expect(collisionFindings(passing(0.1))).toEqual([]);
  expect(rules(collisionFindings(passing(1)))).toEqual(["A8"]);
  const faded = (opacity: number) =>
    moving(hop([{ parts: [0], frames: [{}, { x: 3, opacity }, { opacity: 0, offset: 0.9 }, {}] }]));
  expect(rules(collisionFindings(faded(1)))).toEqual(["A8"]);
  // The whole icon moves as one.
  expect(collisionFindings(moving(hop([{ frames: [{}, { scale: 1.2 }, {}] }])))).toEqual([]);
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
      { parts: ["x0"], frames: [{ opacity: 0 }, { opacity: 0.5 }, { opacity: 0 }] },
    ],
    { extras: ['<path d="M12 4v2" />'] }
  );
  expect(perceptibleFindings(moving(least))).toEqual([]);
  // Just under them, and the message says how much it fades.
  const faint = hop(
    [
      { parts: [1], frames: [{}, { opacity: 0.6 }, {}] },
      { parts: ["x0"], frames: [{ opacity: 0 }, { opacity: 0.3 }, { opacity: 0 }] },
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
  const pieces = hop([{ parts: [0, 1, "2:0", "2:1"], frames: grow }], {
    split: [{ part: 2, at: [0.5] }],
  });
  expect(rules(genericFindings(moving(pieces)))).toEqual(["A10"]);
  // Some of the parts, one after the other, or with an extra: the movement says something.
  expect(genericFindings(moving(hop([{ parts: [0, 1], frames: grow }])))).toEqual([]);
  expect(
    genericFindings(moving(hop([{ parts: [0, 1, 2], at: [0, 0.6], stagger: 0.2, frames: grow }])))
  ).toEqual([]);
  const spark = hop(
    [{ frames: grow }, { parts: ["x0"], frames: [{ opacity: 0 }, {}, { opacity: 0 }] }],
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
  // A dot turns every way: a squash makes its line uneven.
  expect(
    strokeFindings(moving(hop([{ parts: [0], frames: [{}, { scale: [1, 0.5] }, {}] }])))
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
    [{ parts: ["x0"], frames: [{ opacity: 0, scale: [1, 0.3] }, { opacity: 1 }, { opacity: 0 }] }],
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

test("A12: in the second format, a style that stays still says so", () => {
  const filled = svg('<path d="M2 2h20v20H2z" />', "filled");
  const file = hop([{ parts: [0], frames: [{}, { y: -2 }, {}] }]);
  const played = moving(file);
  const styles = styleMotion(played, { filled });
  expect(styles.still).toEqual(["filled"]);
  expect(styleFindings(file, styles, ["regular", "filled"])).toEqual([
    { rule: "A12", message: expect.stringMatching(/^filled stays still: .*"filled": "static"/) },
  ]);
  // A style the icon does not have does not count.
  expect(styleFindings(file, styles, ["regular"])).toEqual([]);
  const said = { ...file, variants: { filled: "static" as const } };
  expect(styleFindings(said, styleMotion(moving(said), { filled }), ["filled"])).toEqual([]);
  // The first format keeps its silent fallback.
  const { version, intent, ...first } = file;
  expect([version, intent]).toEqual([2, "the dots hop"]);
  expect(styleFindings({ ...first, easing: "ease-out" }, styles, ["filled"])).toEqual([]);
});

test("qualityFindings runs every rule and gives the shape of the movement", () => {
  const { findings, shape } = qualityFindings(
    {
      choreography: hop([{ frames: [{}, { scale: 1.2 }, {}] }]),
      drawings: { regular: dots },
    },
    ["regular"]
  );
  expect(rules(findings)).toEqual(["A10"]);
  expect(shape).toEqual(expect.any(String));
});
