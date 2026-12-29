"use client";
// Generated from icons/motion/globe-code.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GlobeCode as GlobeCodeStatic } from "@/registry/default/components/icons/globe-code";

export const GlobeCode = /* @__PURE__ */ createAnimatedIcon(GlobeCodeStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, 9],
        [0.25, 0, 0, 3],
        [0.38, 0, 0, 10],
        [0.51, 0, 0, 5],
        [0.66, 0, 0, -6],
        [0.81, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0],
      origin: [15.5, 7.5],
      run: [
        [0],
        [0.13, 1.1],
        [0.25, -0.4],
        [0.38, 1.2],
        [0.51, 0, 0.5],
        [0.66, -1, 0.3],
        [0.81, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [2],
      origin: [19.5, 7.5],
      run: [
        [0],
        [0.13, 1.1],
        [0.25, -0.4],
        [0.38, 1.2],
        [0.51, 0, 0.5],
        [0.66, 1.5, -0.95],
        [0.81, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { GlobeCode as GlobeCodeIcon };
