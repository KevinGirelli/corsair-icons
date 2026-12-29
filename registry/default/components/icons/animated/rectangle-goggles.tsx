"use client";
// Generated from icons/motion/rectangle-goggles.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { RectangleGoggles as RectangleGogglesStatic } from "@/registry/default/components/icons/rectangle-goggles";

export const RectangleGoggles = /* @__PURE__ */ createAnimatedIcon(RectangleGogglesStatic, {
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
        [0.14, 0, 0, 0, 1.05, 0.86],
        [0.28, 0, 0, 0, 0.94, 1.08],
        [0.42, 0, 0, 0, 1.05, 0.84],
        [0.56, 0, 0, 0, 0.9, 1.1],
        [0.75, 0, 0, -9, 1.06, 0.9],
        [0.9, 0, 0, 3, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 1],
        [0.28, 0, -1.2],
        [0.42, 0, 1.1],
        [0.56, 0, -1.8],
        [0.75],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { RectangleGoggles as RectangleGogglesIcon };
