"use client";
// Generated from icons/motion/disc-3.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Disc3 as Disc3Static } from "@/registry/default/components/icons/disc-3";

export const Disc3 = /* @__PURE__ */ createAnimatedIcon(Disc3Static, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1, 3],
      origin: [12, 12],
      run: [
        [0, 0, 0, -180],
        [0.16, 0, 0, -200],
        [0.52, 0, 0, 14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.16, 0, 0, 0, 0.8],
        [0.4, 0, 0, 0, 1.18],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Disc3 as Disc3Icon };
