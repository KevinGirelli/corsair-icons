"use client";
// Generated from icons/motion/parasol.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Parasol as ParasolStatic } from "@/registry/default/components/icons/parasol";

export const Parasol = /* @__PURE__ */ createAnimatedIcon(ParasolStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [18.2, 21],
      run: [
        [0],
        [0.15, 0, 0, -3],
        [0.33, 0, 0, -3],
        [0.48, 0, 0, -7],
        [0.62, 0, 0, -6],
        [0.79, 0, 0, 3],
        [0.91, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1],
      origin: [12.5, 11.13],
      run: [
        [0],
        [0.15, -0.51, 0.31, -5],
        [0.33, -0.51, 0.31, -2],
        [0.48, -1.16, 0.77, -11],
        [0.62, -1, 0.65, -6],
        [0.79, 0.52, -0.28, 6],
        [0.91, -0.17, 0.1, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Parasol as ParasolIcon };
