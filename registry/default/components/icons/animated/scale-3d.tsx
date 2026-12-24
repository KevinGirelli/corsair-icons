"use client";
// Generated from icons/motion/scale-3d.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Scale3d as Scale3dStatic } from "@/registry/default/components/icons/scale-3d";

export const Scale3d = /* @__PURE__ */ createAnimatedIcon(Scale3dStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [5, 19],
      run: [
        [0],
        [0.2, 0, 0, 0, 1, 0.81],
        [0.4, 0, 0, 0, 0.81, 1],
        [0.62, 0, 0, 0, 1.08, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.2, 0, 2.28],
        [0.4],
        [0.62],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.2],
        [0.4, -2.28],
        [0.62, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [5.293, 18.707],
      run: [
        [0],
        [0.14],
        [0.2696, 0, 0, 0, 0.68],
        [0.4424, 0, 0, 0, 1.25],
        [0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Scale3d as Scale3dIcon };
