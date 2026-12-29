"use client";
// Generated from icons/motion/crown.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Crown as CrownStatic } from "@/registry/default/components/icons/crown";

export const Crown = /* @__PURE__ */ createAnimatedIcon(CrownStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 17],
      run: [
        [0],
        [0.16, 0, 1.7],
        [0.32, 0, -0.9],
        [0.46, 0.8, 0.2, 9],
        [0.58, 0.6, 0.4, 7],
        [0.71, -0.5, -0.5, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 21],
      run: [
        [0],
        [0.16, 0, 1.4],
        [0.32, 0, -0.4],
        [0.46, 0, 0.4, 5],
        [0.58, 0, 0.7, 4],
        [0.71],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { Crown as CrownIcon };
