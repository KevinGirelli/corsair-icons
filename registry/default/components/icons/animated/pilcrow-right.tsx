"use client";
// Generated from icons/motion/pilcrow-right.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PilcrowRight as PilcrowRightStatic } from "@/registry/default/components/icons/pilcrow-right";

export const PilcrowRight = /* @__PURE__ */ createAnimatedIcon(PilcrowRightStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [3, 4],
      run: [
        [0],
        [0.14, 1.9],
        [0.26, 1.3],
        [0.46, -1.6],
        [0.62, 2],
        [0.78, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
    {
      parts: [0, 1, 2],
      origin: [12, 14],
      run: [
        [0],
        [0.1],
        [0.26, 1, 0, 11],
        [0.46, -1, 0, -9],
        [0.64, 1.6, 0, 9],
        [0.76, 1, -1.2, 2],
        [1],
      ],
      easing: ["linear", "", "", "", "", 0.7],
    },
  ],
});
export { PilcrowRight as PilcrowRightIcon };
