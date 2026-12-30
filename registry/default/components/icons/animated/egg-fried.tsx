"use client";
// Generated from icons/motion/egg-fried.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { EggFried as EggFriedStatic } from "@/registry/default/components/icons/egg-fried";

export const EggFried = /* @__PURE__ */ createAnimatedIcon(EggFriedStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [11.5, 12.5],
      run: [
        [0],
        [0.1, -0.6],
        [0.2, 0.5],
        [0.31, -0.9, 0, 0, 1.04, 0.95],
        [0.42, 0.8, 0, 0, 0.95, 1.04],
        [0.55, 0, 0.4, 0, 1.04, 0.92],
        [0.72, 0, -0.7, 0, 0.94, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 13],
      run: [
        [0],
        [0.1, 0.6, 0, -1.5],
        [0.2, -0.4, 0, 1],
        [0.31, 0.9, 0, -3],
        [0.42, -0.7, 0, 2.5],
        [0.55, 0, 0, 0, 1.03, 0.96],
        [0.72, 0, -1, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { EggFried as EggFriedIcon };
