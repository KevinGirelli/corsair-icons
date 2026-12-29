"use client";
// Generated from icons/motion/church.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Church as ChurchStatic } from "@/registry/default/components/icons/church";

export const Church = /* @__PURE__ */ createAnimatedIcon(ChurchStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 7],
      run: [
        [0],
        [0.11, 0, 0, 14],
        [0.22, 0, 0, -12],
        [0.32, 0, 0, 4],
        [0.45, 0, 0, 20],
        [0.58, 0, 0, -18],
        [0.76, 0, 0, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 21],
      run: [
        [0],
        [0.24, 0, 0, 0, 1, 1.04],
        [0.34],
        [0.5, 0, 0, 0, 1, 0.92],
        [0.64, 0, 0, 0, 1, 1.09],
        [0.82, 0, 0, 0, 1, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.12, 0, 0, -1],
        [0.23, 0, 0, 1],
        [0.46, 0, 0, -2.2],
        [0.6, 0, -1, 2.2],
        [0.78, 0, 0, -0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { Church as ChurchIcon };
