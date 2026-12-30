"use client";
// Generated from icons/motion/crosshair.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Crosshair as CrosshairStatic } from "@/registry/default/components/icons/crosshair";

export const Crosshair = /* @__PURE__ */ createAnimatedIcon(CrosshairStatic, {
  duration: 675,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2025,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.12, -1, -0.5],
        [0.24, -0.7, 0.4],
        [0.37, 1, 0.6],
        [0.49, 0, 0, 0, 0.94],
        [0.64, 0, 0, 3, 1.04],
        [0.82, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [22, 12],
      run: [
        [0],
        [0.24],
        [0.37, 0, 0, 0, 1.12, 1],
        [0.49, 0, 0, 0, 0.72, 1],
        [0.64, 0, 0, 0, 1.12, 1],
        [0.82],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [2, 12],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.12, 1],
        [0.24],
        [0.49, 0, 0, 0, 0.72, 1],
        [0.64, 0, 0, 0, 1.12, 1],
        [0.82],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3],
      origin: [12, 2],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1.12],
        [0.24],
        [0.49, 0, 0, 0, 1, 0.72],
        [0.64, 0, 0, 0, 1, 1.12],
        [0.82],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [4],
      origin: [12, 22],
      run: [
        [0],
        [0.24, 0, 0, 0, 1, 1.12],
        [0.37],
        [0.49, 0, 0, 0, 1, 0.72],
        [0.64, 0, 0, 0, 1, 1.12],
        [0.82],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Crosshair as CrosshairIcon };
