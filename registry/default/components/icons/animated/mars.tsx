"use client";
// Generated from icons/motion/mars.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Mars as MarsStatic } from "@/registry/default/components/icons/mars";

export const Mars = /* @__PURE__ */ createAnimatedIcon(MarsStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [10, 14],
      run: [
        [0],
        [0.12, 0, 0, 6],
        [0.22, 0, 0, 1],
        [0.33, 0, 0, 7],
        [0.42, 0, 0, 1],
        [0.56, 0.8, 0.8, 10],
        [0.72, -1, 0.6, -10],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.42],
        [0.56, 0.8, 0.8],
        [0.72, -1, 0.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.5],
    },
  ],
});
export { Mars as MarsIcon };
