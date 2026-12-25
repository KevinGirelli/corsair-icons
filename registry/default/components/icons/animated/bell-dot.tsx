"use client";
// Generated from icons/motion/bell-dot.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BellDot as BellDotStatic } from "@/registry/default/components/icons/bell-dot";

export const BellDot = /* @__PURE__ */ createAnimatedIcon(BellDotStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [18, 5],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.3],
        [0.28, 0, 0, 0, 1.22],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 2],
      run: [
        [0],
        [0.16],
        [0.32, 0, 0, 12],
        [0.52, 0, 0, -8],
        [0.7, 0, 0, 4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 3],
      run: [
        [0],
        [0.22],
        [0.4, 0, 0, 15],
        [0.6, 0, 0, -10],
        [0.78, 0, 0, 5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { BellDot as BellDotIcon };
