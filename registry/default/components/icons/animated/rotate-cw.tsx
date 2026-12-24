"use client";
// Generated from icons/motion/rotate-cw.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { RotateCw as RotateCwStatic } from "@/registry/default/components/icons/rotate-cw";

export const RotateCw = /* @__PURE__ */ createAnimatedIcon(RotateCwStatic, {
  duration: 850,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0, 0, 0, -360],
        [0.16, 0, 0, -378],
        [0.62, 0, 0, 16],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [21, 8],
      run: [
        [0],
        [0.2, 0, 0, 10],
        [0.42, 0, 0, -22],
        [0.62, 0, 0, 20],
        [1],
      ],
      easing: ["", "", "cubic-bezier(0.45, 0, 0.55, 1)", 0.36],
    },
  ],
});
export { RotateCw as RotateCwIcon };
