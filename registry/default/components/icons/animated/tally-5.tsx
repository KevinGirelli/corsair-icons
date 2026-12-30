"use client";
// Generated from icons/motion/tally-5.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Tally5 as Tally5Static } from "@/registry/default/components/icons/tally-5";

export const Tally5 = /* @__PURE__ */ createAnimatedIcon(Tally5Static, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3],
      origin: [11.5, 20],
      run: [
        [0],
        [0.13, 0, 0, 0, 1, 1.04],
        [0.26, 0, 0, 0, 1, 0.94],
        [0.4, 0, 0, 0, 1, 1.05],
        [0.54, 0, 0, 0, 1, 0.92],
        [0.72, 0, 0, 0, 1, 1.03],
        [0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [4],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, -6],
        [0.26, 0, 0, 3],
        [0.4, 0, 0, -9],
        [0.54, 0, 0, 5, 0.85],
        [0.72, 0, 0, -4, 1.14],
        [0.88, 0, 0, 1, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 20],
      run: [
        [0],
        [0.4, 0, 0, 1],
        [0.54, 0, 0, 3],
        [0.72, 0, 0, -6],
        [0.88, 0, 0, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
  ],
});
export { Tally5 as Tally5Icon };
