"use client";
// Generated from icons/motion/shuffle.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Shuffle as ShuffleStatic } from "@/registry/default/components/icons/shuffle";

export const Shuffle = /* @__PURE__ */ createAnimatedIcon(ShuffleStatic, {
  duration: 720,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2160,
  rests: true,
  tracks: [
    {
      parts: [0, 4],
      run: [
        [0],
        [0.16, -1.4],
        [0.34, 2.6],
        [0.5, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.36],
    },
    {
      parts: [1, 2],
      run: [
        [0],
        [0.24, -1.5],
        [0.44, 2.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.3, -1.2],
        [0.52, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Shuffle as ShuffleIcon };
