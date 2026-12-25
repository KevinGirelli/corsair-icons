"use client";
// Generated from icons/motion/bell-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BellPlus as BellPlusStatic } from "@/registry/default/components/icons/bell-plus";

export const BellPlus = /* @__PURE__ */ createAnimatedIcon(BellPlusStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [15, 8],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.08, 0, 0, 0, 0.15, 0.15, 0],
        [0.1, 0, 0, 0, 0.2],
        [0.2],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [2],
      origin: [18, 5],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.44, 0, 0, 0, 0.15, 0.15, 0],
        [0.46, 0, 0, 0, 0.2],
        [0.56],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [3],
      origin: [12, 2],
      run: [
        [0],
        [0.1],
        [0.24, 0, 0, 10],
        [0.4, 0, 0, -5],
        [0.5],
        [0.62, 0, 0, 10],
        [0.78, 0, 0, -5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 3],
      run: [
        [0],
        [0.14],
        [0.3, 0, 0, 13],
        [0.46, 0, 0, -7],
        [0.56],
        [0.68, 0, 0, 13],
        [0.84, 0, 0, -6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { BellPlus as BellPlusIcon };
