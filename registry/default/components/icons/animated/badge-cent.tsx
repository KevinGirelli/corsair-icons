"use client";
// Generated from icons/motion/badge-cent.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BadgeCent as BadgeCentStatic } from "@/registry/default/components/icons/badge-cent";

export const BadgeCent = /* @__PURE__ */ createAnimatedIcon(BadgeCentStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, -14],
        [0.25, 0, 0, 6],
        [0.38, 0, 0, -16],
        [0.5, 0, 0, 8],
        [0.68, 0, 0, -17.5, 0.95],
        [0.84, 0, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.38],
        [0.5, 0, 0, 0, 0.95],
        [0.68, 0, 0, 0, 0.82],
        [0.84, 0, 0, 0, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.38, 0, 0.3],
        [0.5, 0, 0.2],
        [0.68, 0, -1.3, 4],
        [0.84, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { BadgeCent as BadgeCentIcon };
