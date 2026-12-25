"use client";
// Generated from icons/motion/arrow-up-0-1.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowUp01 as ArrowUp01Static } from "@/registry/default/components/icons/arrow-up-0-1";

export const ArrowUp01 = /* @__PURE__ */ createAnimatedIcon(ArrowUp01Static, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [7, 4],
      run: [
        [0],
        [0.22, 0, 1.6, 0, 1, 0.94],
        [0.44, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [3, 4],
      origin: [17, 20],
      run: [
        [0],
        [0.22, 0, 0, 0, 1, 0.8],
        [0.36, 0, -1.3],
        [0.5, 0, 0, 0, 1, 0.84],
        [0.68, 0, 0, 0, 1, 0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "", 0.36],
    },
    {
      parts: [2],
      origin: [17, 7],
      run: [
        [0, 0, 0, -180],
        [0.29, 0, 0, -180],
        [0.38, 1.2, -1.4, -165],
        [0.54, 1.4, -3, -80],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.36],
    },
  ],
});
export { ArrowUp01 as ArrowUp01Icon };
