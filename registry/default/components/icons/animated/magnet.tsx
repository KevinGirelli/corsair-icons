"use client";
// Generated from icons/motion/magnet.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Magnet as MagnetStatic } from "@/registry/default/components/icons/magnet";

export const Magnet = /* @__PURE__ */ createAnimatedIcon(MagnetStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, -5],
        [0.27, 0, 0, 3],
        [0.42, 0, 0, -8],
        [0.56, 0, 0, 5],
        [0.73, 0, 0, 14],
        [0.88, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.13, -0.9, 0.9],
        [0.27],
        [0.42, -1.2, 1.2],
        [0.56, 0.2, -0.2],
        [0.73, 0, 1.6],
        [0.88, 0, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Magnet as MagnetIcon };
