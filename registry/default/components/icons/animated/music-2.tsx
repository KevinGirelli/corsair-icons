"use client";
// Generated from icons/motion/music-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Music2 as Music2Static } from "@/registry/default/components/icons/music-2";

export const Music2 = /* @__PURE__ */ createAnimatedIcon(Music2Static, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [8, 22],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.06, 0.92],
        [0.28, 0, -1.8],
        [0.44, 0, 0, 0, 1.1, 0.88],
        [0.62, 0, 0, 0, 0.97, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 18],
      run: [
        [0],
        [0.12, 0, 0.3, 4],
        [0.28, 0, -1.8, -9],
        [0.44, 0, 0.4, 8],
        [0.62, 0, 0, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
  ],
});
export { Music2 as Music2Icon };
