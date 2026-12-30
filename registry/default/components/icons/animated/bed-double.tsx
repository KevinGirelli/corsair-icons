"use client";
// Generated from icons/motion/bed-double.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BedDouble as BedDoubleStatic } from "@/registry/default/components/icons/bed-double";

export const BedDouble = /* @__PURE__ */ createAnimatedIcon(BedDoubleStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 7],
      run: [
        [0],
        [0.11, 1.2],
        [0.23, -1.4],
        [0.36, 2.4],
        [0.48, 2.2],
        [0.63, -0.8],
        [0.81, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 20],
      run: [
        [0],
        [0.11, 0, 0, 1],
        [0.23, 0, 0, -1.2],
        [0.36, 0, 0, 1.8],
        [0.48, 0, 0, 1.5],
        [0.63, 0, 1, 0, 1.02, 0.95],
        [0.81, 0, -0.3, 0, 1, 1.01],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [3],
      origin: [12, 18],
      run: [
        [0],
        [0.49],
        [0.65, 0, 1],
        [0.82, 0, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { BedDouble as BedDoubleIcon };
