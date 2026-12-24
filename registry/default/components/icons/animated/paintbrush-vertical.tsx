"use client";
// Generated from icons/motion/paintbrush-vertical.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PaintbrushVertical as PaintbrushVerticalStatic } from "@/registry/default/components/icons/paintbrush-vertical";

export const PaintbrushVertical = /* @__PURE__ */ createAnimatedIcon(PaintbrushVerticalStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [3],
      run: [
        [0],
        [0.18, 0, 1.4],
        [0.34, 0, -1.2],
        [0.5, 0, 1.1],
        [0.64, 0, -0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0, 1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.18, 0, 1.4, 0, 0.98, 1.05],
        [0.34, 0, -1.2, 0, 1.05, 0.85],
        [0.5, 0, 1.1, 0, 0.98, 1.04],
        [0.64, 0, -0.9, 0, 1.05, 0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { PaintbrushVertical as PaintbrushVerticalIcon };
