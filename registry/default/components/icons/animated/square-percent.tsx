"use client";
// Generated from icons/motion/square-percent.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquarePercent as SquarePercentStatic } from "@/registry/default/components/icons/square-percent";

export const SquarePercent = /* @__PURE__ */ createAnimatedIcon(SquarePercentStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.93],
        [0.23, 0, 0, 0, 1.01],
        [0.35, 0, 0, 0, 0.91],
        [0.46, 0, 0, 0, 1.02],
        [0.63, 0, 0, 0, 0.89],
        [0.8, 0, 0, 0, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1, 2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.86],
        [0.23, 0, 0, 0, 1.04],
        [0.35, 0, 0, 0, 0.82],
        [0.46, 0, 0, 0, 1.06],
        [0.63, 0, 0, -7, 0.78],
        [0.8, 0, 0, 3, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0.5],
        [0.23, 0, -0.2],
        [0.35, 0, 0.6],
        [0.46, 0, -0.3],
        [0.63, 0, 0.9],
        [0.8, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { SquarePercent as SquarePercentIcon };
