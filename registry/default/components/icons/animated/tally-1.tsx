"use client";
// Generated from icons/motion/tally-1.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Tally1 as Tally1Static } from "@/registry/default/components/icons/tally-1";

export const Tally1 = /* @__PURE__ */ createAnimatedIcon(Tally1Static, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [4, 20],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 0.75],
        [0.3, 0, 0, 0, 1, 1.06],
        [0.46, 0, 0, 5, 1, 0.8],
        [0.61, 0, 0, -3, 1, 1.04],
        [0.78, 0, 0, 14],
        [0.91, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Tally1 as Tally1Icon };
