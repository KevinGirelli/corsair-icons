"use client";
// Generated from icons/motion/axis-3d.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Axis3d as Axis3dStatic } from "@/registry/default/components/icons/axis-3d";

export const Axis3d = /* @__PURE__ */ createAnimatedIcon(Axis3dStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [14.25, 9.75],
      run: [
        [0],
        [0.14, 0.8, -0.8],
        [0.28],
        [0.42, 1.2, -1.2],
        [0.56, -0.2, 0.2],
        [0.74, 1.4, -1.4],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [3],
      origin: [9.75, 14.25],
      run: [
        [0],
        [0.14, 0.5, -0.5],
        [0.28],
        [0.42, 0.8, -0.8],
        [0.56, -0.2, 0.2],
        [0.74, 0.95, -0.95],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [4, 20],
      run: [
        [0],
        [0.14, 0, 0, -3],
        [0.28, 0, 0, 3],
        [0.42, 0, 0, -4],
        [0.56, 0, 0, 4],
        [0.74, 0, 0, -6],
        [0.89, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Axis3d as Axis3dIcon };
