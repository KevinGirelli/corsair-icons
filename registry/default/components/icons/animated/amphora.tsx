"use client";
// Generated from icons/motion/amphora.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Amphora as AmphoraStatic } from "@/registry/default/components/icons/amphora";

export const Amphora = /* @__PURE__ */ createAnimatedIcon(AmphoraStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      origin: [12, 21],
      run: [
        [0],
        [0.1, 0, 0, 4],
        [0.21, 0, 0, -3],
        [0.32, 0, 0, 6.5],
        [0.43, 0, 0, -5.5],
        [0.56, 0, 0, 5],
        [0.73, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [9.4, 7],
      run: [
        [0],
        [0.21, 0, 0, 0, 0.92, 1],
        [0.32, 0, 0, 0, 1.1, 1],
        [0.43, 0, 0, 0, 0.88, 1],
        [0.54],
        [0.67, 0, 0, 0, 1.08, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [14.6, 7],
      run: [
        [0],
        [0.1, 0, 0, 0, 0.92, 1],
        [0.32, 0, 0, 0, 0.88, 1],
        [0.43, 0, 0, 0, 1.1, 1],
        [0.54],
        [0.67, 0, 0, 0, 1.08, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { Amphora as AmphoraIcon };
