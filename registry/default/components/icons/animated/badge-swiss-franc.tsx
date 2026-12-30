"use client";
// Generated from icons/motion/badge-swiss-franc.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BadgeSwissFranc as BadgeSwissFrancStatic } from "@/registry/default/components/icons/badge-swiss-franc";

export const BadgeSwissFranc = /* @__PURE__ */ createAnimatedIcon(BadgeSwissFrancStatic, {
  duration: 775,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2325,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3],
      origin: [13, 12],
      run: [
        [0],
        [0.14, 0, 0.3, 0, 0.85],
        [0.28, 0, 0, 4],
        [0.42, 0, 0.3, -4, 0.8],
        [0.56, 0, 0, 5],
        [0.73, 0, 0, -10, 0.76],
        [0.89, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.03, 0.97],
        [0.28, 0, 0, 4],
        [0.42, 0, 0, 0, 1.03, 0.96],
        [0.56, 0, 0, -4],
        [0.73, 0, 0, 6, 0.96, 1.04],
        [0.89, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 1],
        [0.28, 0, -0.6],
        [0.42, 0, 1.1],
        [0.56, 0, -0.8],
        [0.73, 0, 1.2],
        [0.89, 0, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { BadgeSwissFranc as BadgeSwissFrancIcon };
