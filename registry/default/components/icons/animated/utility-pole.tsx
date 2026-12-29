"use client";
// Generated from icons/motion/utility-pole.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UtilityPole as UtilityPoleStatic } from "@/registry/default/components/icons/utility-pole";

export const UtilityPole = /* @__PURE__ */ createAnimatedIcon(UtilityPoleStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3, 4, 5, 6],
      origin: [12, 6],
      run: [
        [0],
        [0.11, 0, 0, -4],
        [0.22, 0, 0, -2.5],
        [0.34, 0, 0, 3],
        [0.45, 0, 0.4, 1.5],
        [0.56, 0, 1, 6],
        [0.73, 0, -0.8, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.12, 0, 0, -0.8],
        [0.35, 0, 0, 0.8],
        [0.56, 0, 0, 1.5, 1, 0.97],
        [0.72, 0, -1.1],
        [0.87],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.45],
        [0.57, 0, 0, 0, 1, 0.92],
        [0.73, 0, 0, 0, 1, 1.01],
        [0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { UtilityPole as UtilityPoleIcon };
