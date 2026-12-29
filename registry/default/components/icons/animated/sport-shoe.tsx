"use client";
// Generated from icons/motion/sport-shoe.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SportShoe as SportShoeStatic } from "@/registry/default/components/icons/sport-shoe";

export const SportShoe = /* @__PURE__ */ createAnimatedIcon(SportShoeStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: [4, 22],
      run: [
        [0],
        [0.11, 0, 0, -7],
        [0.2, 0, 0, 1],
        [0.33, 0, 0, -7],
        [0.42, 0, 0, 1],
        [0.57, 0, 0, -9],
        [0.67, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [1],
      origin: [20.5, 18],
      run: [
        [0],
        [0.11, 0.3, -0.8],
        [0.2, 1.6, -1.6],
        [0.33, 0.3, -0.8],
        [0.42, 1.6, -1.7],
        [0.57, 0.8, -1.2],
        [0.68, 2, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { SportShoe as SportShoeIcon };
