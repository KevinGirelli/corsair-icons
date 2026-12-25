"use client";
// Generated from icons/motion/arrow-down-z-a.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowDownZA as ArrowDownZAStatic } from "@/registry/default/components/icons/arrow-down-z-a";

export const ArrowDownZA = /* @__PURE__ */ createAnimatedIcon(ArrowDownZAStatic, {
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
        [0.18, 0, -1.8],
        [0.42, 0, 2.6, 0, 1, 0.94],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.36],
    },
    {
      parts: [2],
      origin: [17.5, 7],
      run: [
        [0],
        [0.1, 1.2, -2, 9],
        [0.2, -1, -1, -9],
        [0.3, 2.2, 0.2, 9],
        [0.4, -0.2, 1.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
    {
      parts: [3, 4],
      origin: [17.5, 20],
      run: [
        [0],
        [0.33],
        [0.41, 1.4, 0, 0, 1.12, 0.9],
        [0.49, -0.3, 0, 0, 1.12, 0.9],
        [0.57, 1.4, 0, 0, 1.12, 0.9],
        [0.65, -0.3, 0, 0, 1.12, 0.9],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
  ],
});
export { ArrowDownZA as ArrowDownZAIcon };
