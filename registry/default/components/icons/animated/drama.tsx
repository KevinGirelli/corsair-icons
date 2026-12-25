"use client";
// Generated from icons/motion/drama.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Drama as DramaStatic } from "@/registry/default/components/icons/drama";

export const Drama = /* @__PURE__ */ createAnimatedIcon(DramaStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [4, 1, 2, 5],
      origin: [15, 19],
      run: [
        [0],
        [0.2, 0, -1, 6],
        [0.3, 0, -0.9, 5],
        [0.52, 0, 0.5, -7],
        [0.68, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [6, 0, 3, 7],
      origin: [15, 19],
      run: [
        [0],
        [0.2, 0, 0.8, -7],
        [0.3, 0, 0.7, -6],
        [0.52, 0, 0.5, -7],
        [0.68, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Drama as DramaIcon };
