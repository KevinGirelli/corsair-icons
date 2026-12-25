"use client";
// Generated from icons/motion/disc-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Disc2 as Disc2Static } from "@/registry/default/components/icons/disc-2";

export const Disc2 = /* @__PURE__ */ createAnimatedIcon(Disc2Static, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      run: [
        [0],
        [0.14, 1.9],
        [0.26, 0, 1.8],
        [0.38, -1.6],
        [0.5, 0, -1.4],
        [0.62, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.2, -1.1],
        [0.32, 0, -1],
        [0.44, 0.8],
        [0.56, 0, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Disc2 as Disc2Icon };
