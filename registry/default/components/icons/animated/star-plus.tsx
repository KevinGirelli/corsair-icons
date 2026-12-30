"use client";
// Generated from icons/motion/star-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { StarPlus as StarPlusStatic } from "@/registry/default/components/icons/star-plus";

export const StarPlus = /* @__PURE__ */ createAnimatedIcon(StarPlusStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [18, 18],
      run: [
        [0],
        [0.15, 0, 0, 0, 1.13],
        [0.3, 0, 0, 0, 0.85],
        [0.46, 0, 0, 0, 1.15],
        [0.61, 0, 0, 0, 0.85],
        [0.78, 0, 0, 6, 1.1],
        [0.9, 0, 0, 0, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [0],
      origin: [18, 18],
      run: [
        [0],
        [0.15, 0, 0, 2, 1.02],
        [0.3, 0, 0, -2, 0.98],
        [0.46, 0, 0, 4, 1.02],
        [0.61, 0, 0, -6.3, 0.98],
        [0.78, 0, 0, 2, 1.03],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { StarPlus as StarPlusIcon };
