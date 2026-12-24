"use client";
// Generated from icons/motion/rotate-3d.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Rotate3d as Rotate3dStatic } from "@/registry/default/components/icons/rotate-3d";

export const Rotate3d = /* @__PURE__ */ createAnimatedIcon(Rotate3dStatic, {
  duration: 720,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2160,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.18, 0, 0, 8],
        [0.4, 0, 0, -18],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [0, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.18, 0, 0, 0, 1, 1.12],
        [0.42, 0, 0, 0, 1.04, 0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.18, 0, 0, 0, 0.86, 1],
        [0.42, 0, 0, 0, 1.24, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Rotate3d as Rotate3dIcon };
