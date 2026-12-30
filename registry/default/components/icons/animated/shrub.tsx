"use client";
// Generated from icons/motion/shrub.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Shrub as ShrubStatic } from "@/registry/default/components/icons/shrub";

export const Shrub = /* @__PURE__ */ createAnimatedIcon(ShrubStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 20],
      run: [
        [0],
        [0.09, 0, 0, -5],
        [0.21],
        [0.37, 0, 0, 6],
        [0.52],
        [0.64, 0, 0, -6, 1.02],
        [0.79, 0, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.09, 0, -0.3],
        [0.21],
        [0.37, 0, -0.5],
        [0.52],
        [0.64, 0, -1.1],
        [0.79, 0, 0.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Shrub as ShrubIcon };
