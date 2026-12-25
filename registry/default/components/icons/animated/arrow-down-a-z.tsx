"use client";
// Generated from icons/motion/arrow-down-a-z.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowDownAZ as ArrowDownAZStatic } from "@/registry/default/components/icons/arrow-down-a-z";

export const ArrowDownAZ = /* @__PURE__ */ createAnimatedIcon(ArrowDownAZStatic, {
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
        [0.2, 0, -1.8],
        [0.4, 0, 2.6, 0, 1, 0.94],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.36],
    },
    {
      parts: [2, 3],
      origin: [17.5, 4],
      run: [
        [0],
        [0.22, 0, 0, 20],
        [0.4, 0, 0, -22],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [4],
      origin: [17.5, 17],
      run: [
        [0, 0, 0, -180],
        [0.34, 0, 0, -180],
        [0.41, 2.1, 0.5, -160],
        [0.51, 2.1, 1.4, -90],
        [0.62, 1.4, 1, -20],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.36],
    },
  ],
});
export { ArrowDownAZ as ArrowDownAZIcon };
