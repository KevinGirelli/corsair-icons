"use client";
// Generated from icons/motion/columns-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Columns2 as Columns2Static } from "@/registry/default/components/icons/columns-2";

export const Columns2 = /* @__PURE__ */ createAnimatedIcon(Columns2Static, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.08],
        [0.38, 0, 10],
        [0.44, 0, 10, 0, 1, 1, 0],
        [0.46, 9, 0, 0, 1, 1, 0],
        [0.54, 9],
        [0.9, 9, 10],
        [1, 9, 10, 0, 1, 1, 0],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "linear", "steps(1, end)", "linear", "cubic-bezier(0.45, 0, 0.55, 1)", "linear"],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.43],
        [0.54, -1.4],
        [0.72, 0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
  add: [
    [
      "path",
      { d: "M6.5 7h2", opacity: "0" },
    ],
  ],
});
export { Columns2 as Columns2Icon };
