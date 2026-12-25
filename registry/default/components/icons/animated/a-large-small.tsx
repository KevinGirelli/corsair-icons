"use client";
// Generated from icons/motion/a-large-small.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ALargeSmall as ALargeSmallStatic } from "@/registry/default/components/icons/a-large-small";

export const ALargeSmall = /* @__PURE__ */ createAnimatedIcon(ALargeSmallStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [18.5, 16],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.92],
        [0.32, 0.3, 0, 0, 1.18],
        [0.42, 0.3, 0, 4, 1.16],
        [0.52, 0.3, 0, -4, 1.18],
        [0.6, 0.3, 0, 0, 1.16],
        [0.78, 0, 0, 0, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2, 3],
      origin: [6.5, 16],
      run: [
        [0],
        [0.2],
        [0.34, -0.6, 0, 0, 1, 0.79],
        [0.62, -0.6, 0, 0, 1, 0.79],
        [0.8, 0, 0, 0, 1, 1.03],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { ALargeSmall as ALargeSmallIcon };
