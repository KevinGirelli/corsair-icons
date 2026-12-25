"use client";
// Generated from icons/motion/repeat-1.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Repeat1 as Repeat1Static } from "@/registry/default/components/icons/repeat-1";

export const Repeat1 = /* @__PURE__ */ createAnimatedIcon(Repeat1Static, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [12, 12],
      run: [
        [0],
        [0.12, -1.1, 0, -14],
        [0.28, 0.8, 0, 14],
        [0.44, -1.1, 0, -16],
        [0.6, 0.8, 0, 12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
    {
      parts: [0, 1, 2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.18, 1.2, 0, -5],
        [0.34, -1, 0, 5],
        [0.5, 1.2, 0, -6],
        [0.66, -0.8, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
  ],
});
export { Repeat1 as Repeat1Icon };
