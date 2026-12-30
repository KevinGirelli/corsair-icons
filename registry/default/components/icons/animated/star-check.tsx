"use client";
// Generated from icons/motion/star-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { StarCheck as StarCheckStatic } from "@/registry/default/components/icons/star-check";

export const StarCheck = /* @__PURE__ */ createAnimatedIcon(StarCheckStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [17, 20],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.82],
        [0.3],
        [0.46, 0, 0, 0, 0.75],
        [0.68, 0, 0, 0, 1.15],
        [0.86, 0, 0, 0, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
    {
      parts: [0],
      origin: [10, 12],
      run: [
        [0],
        [0.14, 0, 0, -5],
        [0.3, 0, 0, 3],
        [0.46, 0, 0, -7, 0.97],
        [0.68, 0, 0, 0, 1.03],
        [0.86, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
  ],
});
export { StarCheck as StarCheckIcon };
