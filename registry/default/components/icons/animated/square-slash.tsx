"use client";
// Generated from icons/motion/square-slash.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareSlash as SquareSlashStatic } from "@/registry/default/components/icons/square-slash";

export const SquareSlash = /* @__PURE__ */ createAnimatedIcon(SquareSlashStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, -14],
        [0.28, 0, 0, 12],
        [0.42, 0, 0, -24, 1.1],
        [0.56, 0, 0, 18],
        [0.74, 0, 0, 42, 1.15],
        [0.9, 0, 0, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.02, 0.98],
        [0.28, 0, 0, 0, 0.98, 1.02],
        [0.42, 0, 0, 0, 1.03, 0.97],
        [0.56, 0, 0, 0, 0.97, 1.03],
        [0.74, 0, 0, 0, 1.04, 0.92],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.28],
        [0.42, 0, 0, 3],
        [0.56, 0, 0, -3],
        [0.74, 0, 0, -6],
        [0.9, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
  ],
});
export { SquareSlash as SquareSlashIcon };
