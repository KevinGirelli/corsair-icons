"use client";
// Generated from icons/motion/mop.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Mop as MopStatic } from "@/registry/default/components/icons/mop";

export const Mop = /* @__PURE__ */ createAnimatedIcon(MopStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      origin: [22, 2],
      run: [
        [0],
        [0.11, 0, 0, 4],
        [0.22, 0, 0, -3],
        [0.34, 0, 0, 5],
        [0.45, 0, 0, -3.5],
        [0.54, 0, 0, -2],
        [0.69, 0, 0, 6.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [9, 14.7],
      run: [
        [0],
        [0.11, 0, 0, -2, 0.97],
        [0.22, 0, 0, 3, 1.02],
        [0.34, 0, 0, -3, 0.95],
        [0.45, 0, 0, 2, 1.03],
        [0.54, 0, 0, 0, 0.92],
        [0.69, 0, 0, -2, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Mop as MopIcon };
