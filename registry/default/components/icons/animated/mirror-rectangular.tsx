"use client";
// Generated from icons/motion/mirror-rectangular.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MirrorRectangular as MirrorRectangularStatic } from "@/registry/default/components/icons/mirror-rectangular";

export const MirrorRectangular = /* @__PURE__ */ createAnimatedIcon(MirrorRectangularStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 11],
      run: [
        [0],
        [0.12, 0.6],
        [0.24, -0.6],
        [0.37, 0, 0, 0, 0.92, 1],
        [0.5, 0, 0, 0, 0.88, 1],
        [0.63, 0, 0, 7],
        [0.82, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.12, 0, 0, -2],
        [0.24, 0, 0, 2],
        [0.37, 0, 0, 0, 0.98, 1.01],
        [0.5, 0, 0, 0, 0.96, 1.02],
        [0.62, 0, -1, -2, 1.03, 0.98],
        [0.8, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MirrorRectangular as MirrorRectangularIcon };
