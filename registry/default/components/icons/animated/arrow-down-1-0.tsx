"use client";
// Generated from icons/motion/arrow-down-1-0.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowDown10 as ArrowDown10Static } from "@/registry/default/components/icons/arrow-down-1-0";

export const ArrowDown10 = /* @__PURE__ */ createAnimatedIcon(ArrowDown10Static, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [7, 20],
      run: [
        [0],
        [0.1, 0, -1],
        [0.24, 0, 1.4],
        [0.38, 0, -1.8],
        [0.52, 0, 2.6, 0, 1, 0.94],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.36],
    },
    {
      parts: [2, 3],
      origin: [17, 10],
      run: [
        [0],
        [0.1, 0, -1.6],
        [0.24, 0, 1.7],
        [0.38, 0, -2.8],
        [0.52, 0, 2.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.36],
    },
    {
      parts: [4],
      origin: [17, 20],
      run: [
        [0],
        [0.2],
        [0.27, 0, 0, 0, 1, 0.88],
        [0.36],
        [0.48],
        [0.55, 0, 0, 0, 1, 0.82],
        [0.68, 0, 0, 14],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.36],
    },
  ],
});
export { ArrowDown10 as ArrowDown10Icon };
