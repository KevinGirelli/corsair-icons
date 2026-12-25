"use client";
// Generated from icons/motion/arrow-up-a-z.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowUpAZ as ArrowUpAZStatic } from "@/registry/default/components/icons/arrow-up-a-z";

export const ArrowUpAZ = /* @__PURE__ */ createAnimatedIcon(ArrowUpAZStatic, {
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
        [0.2, 0, 1.8],
        [0.4, 0, -2.4],
        [0.58, 0, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.36],
    },
    {
      parts: [4],
      origin: [17.5, 20],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 0.84],
        [0.28, 0, 0, 11, 1, 0.98],
        [0.44, 0, 0, -11, 1, 1.08],
        [0.6, 0, 0, 10, 1, 1.16],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
    {
      parts: [2, 3],
      origin: [17.5, 4],
      run: [
        [0],
        [0.3],
        [0.42, 0, -1.6, 0, 1, 0.88],
        [0.5, 0.8, -1.6, 0, 1, 0.88],
        [0.58, -0.8, -1.6, 0, 1, 0.88],
        [0.66, 0.6, -1.6, 0, 1, 0.88],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
  ],
});
export { ArrowUpAZ as ArrowUpAZIcon };
