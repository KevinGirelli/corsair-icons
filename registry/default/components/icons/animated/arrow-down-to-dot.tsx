"use client";
// Generated from icons/motion/arrow-down-to-dot.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowDownToDot as ArrowDownToDotStatic } from "@/registry/default/components/icons/arrow-down-to-dot";

export const ArrowDownToDot = /* @__PURE__ */ createAnimatedIcon(ArrowDownToDotStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 2],
      run: [
        [0],
        [0.1, 0, -1],
        [0.24, 0, 3, 2],
        [0.4, 0, -1],
        [0.56, 0, 3, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.08],
        [0.19, -4.8],
        [0.36, -4.8],
        [0.49, 4.8],
        [0.62, 4.8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
  ],
});
export { ArrowDownToDot as ArrowDownToDotIcon };
