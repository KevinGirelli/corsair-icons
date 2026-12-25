"use client";
// Generated from icons/motion/arrow-up-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowUpDown as ArrowUpDownStatic } from "@/registry/default/components/icons/arrow-up-down";

export const ArrowUpDown = /* @__PURE__ */ createAnimatedIcon(ArrowUpDownStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [17, 4],
      run: [
        [0],
        [0.16, 0, -0.6, 0, 1, 0.812],
        [0.34, 0, 1.4, 0, 1, 1.15],
        [0.5, 0, -1, 0, 1, 0.85],
        [0.64, 0, 0.6, 0, 1, 1.063],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.36],
    },
    {
      parts: [0],
      origin: [17, 20],
      run: [
        [0],
        [0.16, 0, -3.6, 0, 1.1, 1],
        [0.34, 0, 3.8, 0, 0.82, 1],
        [0.5, 0, -3.4, 0, 1.1, 1],
        [0.64, 0, 1.6, 0, 0.94, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.36],
    },
    {
      parts: [3],
      origin: [7, 20],
      run: [
        [0],
        [0.24],
        [0.36, 0, 0.6, 0, 1, 0.825],
        [0.54, 0, -3.4, 0, 1, 1.038],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [2],
      origin: [7, 4],
      run: [
        [0],
        [0.24],
        [0.36, 0, 3.4, 0, 1.12, 1],
        [0.54, 0, -4, 0, 0.82, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
  ],
});
export { ArrowUpDown as ArrowUpDownIcon };
