"use client";
// Generated from icons/motion/sheet.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Sheet as SheetStatic } from "@/registry/default/components/icons/sheet";

export const Sheet = /* @__PURE__ */ createAnimatedIcon(SheetStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.2, 0, -3.4, 0, 1, 1, 0],
        [0.22, 0, 3.4, 0, 1, 1, 0],
        [0.44, 0, -0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [3],
      run: [
        [0, 6],
        [0.5, 6],
        [0.76, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [4],
      run: [
        [0, -6],
        [0.5, -6],
        [0.62, -9.4, 0, 0, 1, 1, 0],
        [0.64, 3.4, 0, 0, 1, 1, 0],
        [0.8, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { Sheet as SheetIcon };
