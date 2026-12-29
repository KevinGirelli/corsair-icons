"use client";
// Generated from icons/motion/rectangle-vertical.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { RectangleVertical as RectangleVerticalStatic } from "@/registry/default/components/icons/rectangle-vertical";

export const RectangleVertical = /* @__PURE__ */ createAnimatedIcon(RectangleVerticalStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.13, 0, 0, -6],
        [0.26, 0, 0, 2],
        [0.39, 0, 0, 7],
        [0.52, 0, 0, -2],
        [0.7, 0, 0, -3, 0.95, 1.03],
        [0.87, 0, 0, 0, 1.07, 0.93],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.13, -0.8],
        [0.26],
        [0.39, 0.8],
        [0.52, 0, 0.4],
        [0.7, 0, -1.8],
        [0.87, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { RectangleVertical as RectangleVerticalIcon };
