"use client";
// Generated from icons/motion/globe-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GlobeX as GlobeXStatic } from "@/registry/default/components/icons/globe-x";

export const GlobeX = /* @__PURE__ */ createAnimatedIcon(GlobeXStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [10, 22],
      run: [
        [0],
        [0.11, 0, 0, 0, 1.02, 1],
        [0.22, 0, 0, 0, 0.96, 0.93],
        [0.34, 0, 0, 0, 1.02, 1],
        [0.47, 0, 0, 0, 0.94, 0.88],
        [0.63, 0, 0, 0, 1.01, 1],
        [0.81, 0, 0, 0, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0, 2],
      origin: [18.5, 5.5],
      run: [
        [0],
        [0.22, 0, 0, 6],
        [0.34, 0, 0, -3],
        [0.47, 0.6, -0.8, 7],
        [0.62, 0.2, -0.2, -10, 1.04],
        [0.8, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { GlobeX as GlobeXIcon };
