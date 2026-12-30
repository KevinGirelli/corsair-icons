"use client";
// Generated from icons/motion/badge-turkish-lira.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BadgeTurkishLira as BadgeTurkishLiraStatic } from "@/registry/default/components/icons/badge-turkish-lira";

export const BadgeTurkishLira = /* @__PURE__ */ createAnimatedIcon(BadgeTurkishLiraStatic, {
  duration: 775,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2325,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, 5],
        [0.24, 0, 0, -2, 0.93],
        [0.36, 0, 0, -6],
        [0.48, 0, 0, 3, 0.93],
        [0.64, 0, 0, 7, 0.9],
        [0.82, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, -5],
        [0.24, 0, 0, 3],
        [0.36, 0, 0, 8],
        [0.48, 0, 0, -3],
        [0.64, 0, 0, -12],
        [0.82, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.12, 1.1, 0.4],
        [0.24, -0.2, 1.1],
        [0.36, -1.1, -0.2],
        [0.48, 0.3, -1.1],
        [0.64, 1.2, 0.3],
        [0.82, -0.4, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { BadgeTurkishLira as BadgeTurkishLiraIcon };
