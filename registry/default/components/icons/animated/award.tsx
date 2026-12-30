"use client";
// Generated from icons/motion/award.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Award as AwardStatic } from "@/registry/default/components/icons/award";

export const Award = /* @__PURE__ */ createAnimatedIcon(AwardStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12.9],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.98, 1.06],
        [0.28, 0, 0, 0, 1.03, 0.95],
        [0.42, 0, 0, 0, 0.98, 1.08],
        [0.55, 0, 0, 0, 1.03, 0.94],
        [0.73, 0, 0, 0, 1.05, 1.12],
        [0.88, 0, 0, 0, 0.99, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 2],
      run: [
        [0],
        [0.14, 0, 0, 8],
        [0.28, 0, 0, 6],
        [0.42, 0, 0, -8],
        [0.55, 0, 0, -6],
        [0.73, 0, -0.6],
        [0.88, 0, 0, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Award as AwardIcon };
