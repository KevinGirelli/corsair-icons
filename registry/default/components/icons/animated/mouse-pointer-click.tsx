"use client";
// Generated from icons/motion/mouse-pointer-click.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MousePointerClick as MousePointerClickStatic } from "@/registry/default/components/icons/mouse-pointer-click";

export const MousePointerClick = /* @__PURE__ */ createAnimatedIcon(MousePointerClickStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [9, 9],
      run: [
        [0],
        [0.12, 0.3, 0.3],
        [0.24, 1.4, 1.4],
        [0.34, 0.6, 0.6],
        [0.44, 1.2, 1.2],
        [0.51, -0.5, -0.5],
        [0.64, 1.8, 1.8, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 1, 2, 3],
      origin: [9, 9],
      run: [
        [0],
        [0.24, 0, 0, 0, 0.92],
        [0.5, 0, 0, 0, 0.92],
        [0.6, 0, 0, 0, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { MousePointerClick as MousePointerClickIcon };
