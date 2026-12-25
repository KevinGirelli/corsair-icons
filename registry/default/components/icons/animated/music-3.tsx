"use client";
// Generated from icons/motion/music-3.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Music3 as Music3Static } from "@/registry/default/components/icons/music-3";

export const Music3 = /* @__PURE__ */ createAnimatedIcon(Music3Static, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.18, -2.2],
        [0.42, 1.8],
        [0.64, -0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [16, 18],
      run: [
        [0],
        [0.18, -2.2, 0, 7],
        [0.42, 1.8, 0, -12],
        [0.64, -0.8, 0, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { Music3 as Music3Icon };
