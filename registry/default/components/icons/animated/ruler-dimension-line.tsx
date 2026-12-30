"use client";
// Generated from icons/motion/ruler-dimension-line.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { RulerDimensionLine as RulerDimensionLineStatic } from "@/registry/default/components/icons/ruler-dimension-line";

export const RulerDimensionLine = /* @__PURE__ */ createAnimatedIcon(RulerDimensionLineStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [3, 4, 5],
      origin: [12, 6],
      run: [
        [0],
        [0.1, 0, 0, 0, 0.95, 1],
        [0.2, 0, 0, 0, 1.02, 1],
        [0.31, 0, 0, 0, 0.92, 1],
        [0.42, 0, 0, 0, 1.03, 1],
        [0.54, 0, 0, 0, 0.84, 1],
        [0.69, 0, 0, 0, 1.05, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [6, 1],
      origin: [12, 12],
      run: [
        [0],
        [0.1, 0, 0, 0, 1, 1.1],
        [0.2],
        [0.31, 0, 0, 0, 1, 0.88],
        [0.42],
        [0.54, 0, 0, 0, 1, 0.75],
        [0.67, 0, 0, 0, 1, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.2, 0, 0, 0, 1, 1.1],
        [0.31],
        [0.42, 0, 0, 0, 1, 0.88],
        [0.54, 0, 0, 0, 1, 0.75],
        [0.72, 0, 0, 0, 1, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.1, 0, 0, -0.8],
        [0.31, 0, 0, 1.2],
        [0.54, 0, 0.4],
        [0.69, 0, -1.1, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { RulerDimensionLine as RulerDimensionLineIcon };
