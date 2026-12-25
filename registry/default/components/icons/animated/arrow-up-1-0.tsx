"use client";
// Generated from icons/motion/arrow-up-1-0.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowUp10 as ArrowUp10Static } from "@/registry/default/components/icons/arrow-up-1-0";

export const ArrowUp10 = /* @__PURE__ */ createAnimatedIcon(ArrowUp10Static, {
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
        [0.26, 0, 1.8, 0, 1, 0.94],
        [0.44, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [4],
      origin: [17, 20],
      run: [
        [0],
        [0.26, 0, 1, 0, 1.1],
        [0.4, 0, 0, 0, 0.76],
        [0.6, 0, 0, 0, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.36],
    },
    {
      parts: [2, 3],
      origin: [17, 10],
      run: [
        [0],
        [0.26, 0, -0.2, -7],
        [0.42, 0, -1.6, 20],
        [0.53, 0, -1.4, -15],
        [0.64, 0, -0.8, 11],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "", 0.36],
    },
  ],
});
export { ArrowUp10 as ArrowUp10Icon };
