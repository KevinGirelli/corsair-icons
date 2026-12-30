"use client";
// Generated from icons/motion/grape.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Grape as GrapeStatic } from "@/registry/default/components/icons/grape";

export const Grape = /* @__PURE__ */ createAnimatedIcon(GrapeStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [8],
      origin: [5, 19],
      run: [
        [0],
        [0.11, -0.3, 0.3],
        [0.22],
        [0.34, -0.5, 0.55],
        [0.45],
        [0.58, 0.1, -0.1],
        [0.74, -0.72, 0.72],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [16.2, 7.8],
      run: [
        [0],
        [0.11, 0, 0, 5],
        [0.22, 0, 0, -3],
        [0.34, 0, 0, 8],
        [0.45, 0, 0, -4],
        [0.58, 0, 0, -6],
        [0.74, 0, 0, 7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.11, 0, 0, 2],
        [0.22, 0, 0, -1.5],
        [0.34, 0, 0, 3.5],
        [0.45, 0, 0, -2],
        [0.58, 0, 0, -3, 0.95],
        [0.74, 0, 0, 6.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Grape as GrapeIcon };
