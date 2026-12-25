"use client";
// Generated from icons/motion/bell-electric.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BellElectric as BellElectricStatic } from "@/registry/default/components/icons/bell-electric";

export const BellElectric = /* @__PURE__ */ createAnimatedIcon(BellElectricStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 3],
      origin: [14, 19],
      run: [
        [0],
        [0.12, 0, 0, 8],
        [0.22, 0, 0, -17],
        [0.36, 0, 0, 5],
        [0.46, 0, 0, -17],
        [0.66, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [4, 2],
      run: [
        [0],
        [0.21],
        [0.29, -1, -0.7],
        [0.38, 0.2, 0.1],
        [0.45],
        [0.54, -1, -0.7],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [9, 9],
      run: [
        [0],
        [0.08, 0, 0, 0, 1, 1, 0],
        [0.21, 0, 0, 0, 0.86, 0.86, 0],
        [0.32, 0, 0, 0, 1.06],
        [0.45, 0, 0, 0, 0.96, 0.96, 0],
        [0.58, 0, 0, 0, 1.06],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { BellElectric as BellElectricIcon };
