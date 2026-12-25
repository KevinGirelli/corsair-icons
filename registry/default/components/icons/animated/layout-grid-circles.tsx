"use client";
// Generated from icons/motion/layout-grid-circles.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LayoutGridCircles as LayoutGridCirclesStatic } from "@/registry/default/components/icons/layout-grid-circles";

export const LayoutGridCircles = /* @__PURE__ */ createAnimatedIcon(LayoutGridCirclesStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 3],
      origin: [12, 12],
      run: [
        [0, 0, 0, -90],
        [0.3, 0, 0, -52, 0.86],
        [0.56, 0, 0, -8, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "linear", 0.7],
    },
    {
      parts: [1, 2],
      origin: [12, 12],
      run: [
        [0, 0, 0, -90],
        [0.3, 0, 0, -52, 1.05],
        [0.56, 0, 0, -8, 0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "linear", 0.7],
    },
  ],
});
export { LayoutGridCircles as LayoutGridCirclesIcon };
