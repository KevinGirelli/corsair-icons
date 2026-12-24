"use client";
// Generated from icons/motion/chevrons-up-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChevronsUpDown as ChevronsUpDownStatic } from "@/registry/default/components/icons/chevrons-up-down";

export const ChevronsUpDown = /* @__PURE__ */ createAnimatedIcon(ChevronsUpDownStatic, {
  duration: 500,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1500,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: "center",
      run: [
        [0],
        [0.2208, 0, 1.3, 0, 1.08, 0.88],
        [0.46, 0, -2.1, 0, 0.93, 1.12],
        [0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0],
      origin: "center",
      run: [
        [0],
        [0.08],
        [0.3008, 0, -1.3, 0, 1.08, 0.88],
        [0.54, 0, 2.1, 0, 0.93, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { ChevronsUpDown as ChevronsUpDownIcon };
