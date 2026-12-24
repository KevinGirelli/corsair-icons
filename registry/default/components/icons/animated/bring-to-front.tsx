"use client";
// Generated from icons/motion/bring-to-front.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BringToFront as BringToFrontStatic } from "@/registry/default/components/icons/bring-to-front";

export const BringToFront = /* @__PURE__ */ createAnimatedIcon(BringToFrontStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.26, 0, 0, 0, 0.76],
        [0.5, 0, 0, 0, 1.16],
        [0.6, 0, 0, 0, 1.16],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.26, 0.8, 0.8],
        [0.52, -1.2, -1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.26, -0.8, -0.8],
        [0.52, 1.2, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { BringToFront as BringToFrontIcon };
