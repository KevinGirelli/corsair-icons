"use client";
// Generated from icons/motion/info.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Info as InfoStatic } from "@/registry/default/components/icons/info";

export const Info = /* @__PURE__ */ createAnimatedIcon(InfoStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 9],
      run: [
        [0],
        [0.14, 0, 0.7, 0, 1.2, 0.82],
        [0.36, 0, -2.9, 0, 0.94, 1.08],
        [0.56, 0, 1.1, 0, 1.2, 0.82],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 16],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 0.86],
        [0.3, 0, 0, 0, 1, 1.12],
        [0.5, 0, 0, 0, 1, 1.04],
        [0.62, 0, 0, 0, 1, 0.68],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
  still: ["filled"],
});
export { Info as InfoIcon };
