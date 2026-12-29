"use client";
// Generated from icons/motion/earth.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Earth as EarthStatic } from "@/registry/default/components/icons/earth";

export const Earth = /* @__PURE__ */ createAnimatedIcon(EarthStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.09, 0, 0, -3, 1.02],
        [0.18, 0, 0, 3],
        [0.27, 0, 0, -4, 1.03],
        [0.36, 0, 0, 2],
        [0.47, 0, 0, 0, 0.94],
        [0.62, 0, 0, 8, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [19.5, 2],
      run: [
        [0],
        [0.09, 0, 0, 0, 0.96],
        [0.2],
        [0.47, 0, 0, 0, 0.92],
        [0.63, 0, 0, 0, 1.01],
        [0.82],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [20.5, 20.5],
      run: [
        [0],
        [0.18, 0, 0, 0, 0.95],
        [0.3],
        [0.48, 0, 0, 0, 0.92],
        [0.65, 0, 0, 0, 1.02],
        [0.83],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [3, 21],
      run: [
        [0],
        [0.27, 0, 0, 0, 0.95],
        [0.37],
        [0.48, 0, 0, 0, 0.9],
        [0.67, 0, 0, 0, 1.02],
        [0.85],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Earth as EarthIcon };
