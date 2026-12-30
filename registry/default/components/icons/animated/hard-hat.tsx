"use client";
// Generated from icons/motion/hard-hat.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { HardHat as HardHatStatic } from "@/registry/default/components/icons/hard-hat";

export const HardHat = /* @__PURE__ */ createAnimatedIcon(HardHatStatic, {
  duration: 675,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2025,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [12, 15],
      run: [
        [0],
        [0.09, 0, 0, 0, 1, 0.94],
        [0.18, 0, 0, 0, 1, 1.02],
        [0.29, 0, 0, 0, 1, 0.92],
        [0.38, 0, 0, 0, 1, 1.02],
        [0.52, 0, 0, 0, 1.02, 0.87],
        [0.66, 0, 0, 0, 0.98, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 19],
      run: [
        [0],
        [0.09, 0, 0, 1.5],
        [0.18],
        [0.29, 0, 0, -2],
        [0.38, 0, 0, -4],
        [0.52, 0, 0.8, -1],
        [0.66, 0, -1.2, 3.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { HardHat as HardHatIcon };
