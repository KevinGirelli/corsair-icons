"use client";
// Generated from icons/motion/medal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Medal as MedalStatic } from "@/registry/default/components/icons/medal";

export const Medal = /* @__PURE__ */ createAnimatedIcon(MedalStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [5],
      origin: [12, 17],
      run: [
        [0],
        [0.14, 0, 0, -10],
        [0.28, 0, 0, 10],
        [0.47, 0, 0, 0, 0.85],
        [0.6, 0, 0, 0, 1.12],
        [0.76, 0, 0, -8, 1.15],
        [0.9, 0, 0, 0, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 2],
      run: [
        [0],
        [0.13, 0, 0, 7],
        [0.28, 0, 0, -7],
        [0.41, 0, 0, 5],
        [0.6, 0, 0, -5],
        [0.76, 0, 0.8],
        [0.9, 0, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Medal as MedalIcon };
