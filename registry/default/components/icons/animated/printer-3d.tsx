"use client";
// Generated from icons/motion/printer-3d.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Printer3d as Printer3dStatic } from "@/registry/default/components/icons/printer-3d";

export const Printer3d = /* @__PURE__ */ createAnimatedIcon(Printer3dStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [6, 1, 5],
      run: [
        [0],
        [0.12, 0, 1],
        [0.24, 0, -0.9],
        [0.36, 0, 1],
        [0.48, 0, -0.9],
        [0.6, 0, 0.6],
        [0.74, 0, -0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.12, 0, 1.6],
        [0.24, 0, -0.9],
        [0.36, 0, 1.4],
        [0.48, 0, -0.9],
        [0.6, 0, 0.8],
        [0.74, 0, -0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [11.5, 20],
      run: [
        [0],
        [0.1, 0, 0, 0, 1, 0.8],
        [0.3, 0, 0, 0, 1, 0.88],
        [0.4, 0, 0, 0, 1, 0.88],
        [0.5],
        [0.62],
        [0.74, 0, 0, 0, 1, 1.14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Printer3d as Printer3dIcon };
