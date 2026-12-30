"use client";
// Generated from icons/motion/tally-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Tally2 as Tally2Static } from "@/registry/default/components/icons/tally-2";

export const Tally2 = /* @__PURE__ */ createAnimatedIcon(Tally2Static, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [4, 20],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 1.1],
        [0.28, 0, 0, 0, 1, 0.85],
        [0.42, 0, 0, 0, 1, 1.12],
        [0.56, 0, 0, 0, 1, 0.8],
        [0.75, 0, 0, -5],
        [0.9, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [1],
      origin: [9, 20],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 0.88],
        [0.28, 0, 0, 0, 1, 1.1],
        [0.42, 0, 0, 0, 1, 0.82],
        [0.56, 0, 0, 0, 1, 1.12],
        [0.75, 0, 0, 11],
        [0.9, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Tally2 as Tally2Icon };
