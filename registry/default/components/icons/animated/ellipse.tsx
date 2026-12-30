"use client";
// Generated from icons/motion/ellipse.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Ellipse as EllipseStatic } from "@/registry/default/components/icons/ellipse";

export const Ellipse = /* @__PURE__ */ createAnimatedIcon(EllipseStatic, {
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
        [0.13, 0, 0.8, -14],
        [0.26, 0, -1.6, 10],
        [0.39, 0, 1, -22],
        [0.52, 0, -1.9, 18],
        [0.7, 0, 0, -34, 0.94],
        [0.87, 0, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Ellipse as EllipseIcon };
