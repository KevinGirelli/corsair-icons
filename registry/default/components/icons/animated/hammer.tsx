"use client";
// Generated from icons/motion/hammer.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Hammer as HammerStatic } from "@/registry/default/components/icons/hammer";

export const Hammer = /* @__PURE__ */ createAnimatedIcon(HammerStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [4.5, 19.5],
      run: [
        [0],
        [0.11, 0, 0, -7],
        [0.21, 0, 0, 4],
        [0.32, 0, 0, -9],
        [0.42, 0, 0, 5],
        [0.57, 0, 0, -20],
        [0.69, 0, 0, 9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [4, 21],
      run: [
        [0],
        [0.21, 0, 0.4],
        [0.32],
        [0.42, 0, 0.6],
        [0.57, -0.4, -0.6],
        [0.7, 0, 1, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Hammer as HammerIcon };
