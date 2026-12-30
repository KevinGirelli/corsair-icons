"use client";
// Generated from icons/motion/cross.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Cross as CrossStatic } from "@/registry/default/components/icons/cross";

export const Cross = /* @__PURE__ */ createAnimatedIcon(CrossStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.1, 0, 0, 0, 1.08],
        [0.2, 0, 0, 0, 0.9],
        [0.32, 0, 0, 0, 1.1],
        [0.43, 0, 0, 0, 0.88],
        [0.57, 0, 0, -5, 1.12],
        [0.72, 0, 0, 4, 0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.2, -0.4],
        [0.43, 0.5],
        [0.57, 0, -1],
        [0.72, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Cross as CrossIcon };
