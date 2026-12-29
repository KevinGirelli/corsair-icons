"use client";
// Generated from icons/motion/database-zap.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { DatabaseZap as DatabaseZapStatic } from "@/registry/default/components/icons/database-zap";

export const DatabaseZap = /* @__PURE__ */ createAnimatedIcon(DatabaseZapStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 4],
      origin: [12, 22],
      run: [
        [0],
        [0.13, 0, -0.8, -2],
        [0.24],
        [0.36, 0, -1.2, 3],
        [0.47],
        [0.6, 0, -0.6, -4],
        [0.72, 0, -0.3, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0],
      origin: [12, 5],
      run: [
        [0],
        [0.13, -0.593, -0.79, -2],
        [0.24],
        [0.36, 0.89, -1.177, 3],
        [0.47],
        [0.6, -1.186, -0.559, -1],
        [0.72, 1.186, -0.259, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [3],
      origin: [20, 17],
      run: [
        [0],
        [0.1, -0.3, 0, 0, 1.06],
        [0.2, 1, 0, 0, 1, 1, 0.35],
        [0.33, -0.3, 0, 0, 1.08],
        [0.43, 1, 0, 0, 1, 1, 0.35],
        [0.56, -0.3, 0, 0, 1.1],
        [0.7, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
  ],
});
export { DatabaseZap as DatabaseZapIcon };
