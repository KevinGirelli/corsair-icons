"use client";
// Generated from icons/motion/brush.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Brush as BrushStatic } from "@/registry/default/components/icons/brush";

export const Brush = /* @__PURE__ */ createAnimatedIcon(BrushStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      origin: [20, 4],
      run: [
        [0],
        [0.16, 0, 0, 5],
        [0.42, 0, 0, -8],
        [0.68, 0, 0, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [8.468, 15.531],
      run: [
        [0],
        [0.12, 0, 0, -8],
        [0.3, 0, 0, 16],
        [0.56, 0, 0, -16],
        [0.78, 0, 0, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Brush as BrushIcon };
