"use client";
// Generated from icons/motion/arrow-down-0-1.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowDown01 as ArrowDown01Static } from "@/registry/default/components/icons/arrow-down-0-1";

export const ArrowDown01 = /* @__PURE__ */ createAnimatedIcon(ArrowDown01Static, {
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
        [0.24, 0, -1.8],
        [0.42, 0, 2.6, 0, 1, 0.94],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.36],
    },
    {
      parts: [2],
      origin: [17, 4],
      run: [
        [0],
        [0.08, 0, 0, 12],
        [0.17, 0, 0, -12],
        [0.26, 0, 0, 8],
        [0.42, 0, 2.3],
        [0.56, 0, -1.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
    {
      parts: [3, 4],
      origin: [17, 20],
      run: [
        [0],
        [0.35],
        [0.42, 0, 0, 0, 1, 0.8],
        [0.55, 0, 0, 13],
        [0.68, 0, 0, -10],
        [0.8, 0, 0, 6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
  ],
});
export { ArrowDown01 as ArrowDown01Icon };
