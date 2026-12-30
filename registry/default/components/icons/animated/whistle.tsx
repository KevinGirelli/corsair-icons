"use client";
// Generated from icons/motion/whistle.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Whistle as WhistleStatic } from "@/registry/default/components/icons/whistle";

export const Whistle = /* @__PURE__ */ createAnimatedIcon(WhistleStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      origin: [20, 8],
      run: [
        [0],
        [0.09, 0, 0, -2.5, 1.01],
        [0.17, 0, 0, 1.5],
        [0.28, 0, 0, -4, 1.02],
        [0.37, 0, 0, 2.5],
        [0.51, 0, 0, 4.5, 0.95],
        [0.65, 0, 0, -7, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [10, 6],
      run: [
        [0],
        [0.09, 0, 0, 0, 1, 1.08],
        [0.17, 0, 0, 0, 1, 0.95],
        [0.28, 0, 0, 0, 1, 1.1],
        [0.37, 0, 0, 0, 1, 0.95],
        [0.51, 0, 0, 0, 1, 0.75],
        [0.65, 0, 0, 0, 1, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Whistle as WhistleIcon };
