"use client";
// Generated from icons/motion/globe-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GlobeOff as GlobeOffStatic } from "@/registry/default/components/icons/globe-off";

export const GlobeOff = /* @__PURE__ */ createAnimatedIcon(GlobeOffStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3, 4, 5],
      origin: [12, 12],
      run: [
        [0],
        [0.08, 0, 0, 0, 1, 1, 0.45],
        [0.16],
        [0.25, 0, 0, 0, 1, 1, 0.35],
        [0.38, 0, 0, 0, 1, 1, 0.35],
        [0.52, 0, 0, 5],
        [0.74, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [6],
      origin: [12, 12],
      run: [
        [0],
        [0.08, 0, 0, 0, 1.06],
        [0.16, 0, 0, 0, 0.99],
        [0.25, 0, 0, 0, 1.08],
        [0.38, 0, 0, 0, 1.08],
        [0.54, 0, 0, 0, 0.93],
        [0.76, 0, 0, 0, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { GlobeOff as GlobeOffIcon };
