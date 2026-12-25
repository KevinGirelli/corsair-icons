"use client";
// Generated from icons/motion/heading-3.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Heading3 as Heading3Static } from "@/registry/default/components/icons/heading-3";

export const Heading3 = /* @__PURE__ */ createAnimatedIcon(Heading3Static, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [3, 4],
      origin: [19, 18],
      run: [
        [0],
        [0.11, 0, -1.4],
        [0.21, 0, 0, 0, 1, 0.85],
        [0.32, 0, -1.4],
        [0.42, 0, 0, 0, 1, 0.8],
        [0.58, 0, -2.8],
        [0.72, 0, 0, 0, 1, 0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [0, 1, 2],
      origin: [8, 18],
      run: [
        [0],
        [0.36],
        [0.46, 0, 0, 0, 1, 0.9],
        [0.62, 0, -2],
        [0.75, 0, 0, 0, 1, 0.94],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
  ],
});
export { Heading3 as Heading3Icon };
