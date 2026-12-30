"use client";
// Generated from icons/motion/creative-commons.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CreativeCommons as CreativeCommonsStatic } from "@/registry/default/components/icons/creative-commons";

export const CreativeCommons = /* @__PURE__ */ createAnimatedIcon(CreativeCommonsStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [6.5, 12],
      run: [
        [0],
        [0.13, 0, 0, -10, 0.8],
        [0.27, 0, 0, 0, 1.05],
        [0.41, 0, 0, -14, 0.75],
        [0.55, 0, 0, 0, 1.05],
        [0.73, 0, -0.8],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [2],
      origin: [17, 12],
      run: [
        [0],
        [0.13],
        [0.27, 0, 0, 10, 0.8],
        [0.41, 0, 0, 0, 1.05],
        [0.55, 0, 0, 14, 0.75],
        [0.73, 0, -0.8],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.13, 0, 0, -3],
        [0.27, 0, 0, 3],
        [0.41, 0, 0, -4],
        [0.55, 0, 0, 4],
        [0.73, 0, -1, 0, 1, 1.02],
        [0.89, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { CreativeCommons as CreativeCommonsIcon };
