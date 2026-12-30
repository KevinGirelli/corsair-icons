"use client";
// Generated from icons/motion/infinity.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Infinity as InfinityStatic } from "@/registry/default/components/icons/infinity";

export const Infinity = /* @__PURE__ */ createAnimatedIcon(InfinityStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, -10],
        [0.24, 0, 0, 9, 0.95, 1.05],
        [0.36, 0, 0, -14],
        [0.48, 0, 0, 12, 0.94, 1.06],
        [0.65, 0, 0, -18, 1.05, 0.94],
        [0.84, 0, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.12, -1],
        [0.24, 1],
        [0.36, -1.2],
        [0.48, 1.2],
        [0.65, 0, -1],
        [0.84, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Infinity as InfinityIcon };
