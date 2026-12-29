"use client";
// Generated from icons/motion/mars-stroke.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MarsStroke as MarsStrokeStatic } from "@/registry/default/components/icons/mars-stroke";

export const MarsStroke = /* @__PURE__ */ createAnimatedIcon(MarsStrokeStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.1, 0.71, -0.71],
        [0.22, -0.3, 0.3],
        [0.33, 0.71, -0.71],
        [0.46, -0.3, 0.3],
        [0.6, 0.6, -0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [13.25, 10.75],
      run: [
        [0],
        [0.22, 0, 0, 0, 1.06],
        [0.33, 0, 0, 0, 1.05],
        [0.46, 0, 0, 0, 1.12],
        [0.57, 0, 0, -10, 1.04],
        [0.66, 0, 0, 9, 0.96],
        [0.76, 0, 0, -6, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { MarsStroke as MarsStrokeIcon };
