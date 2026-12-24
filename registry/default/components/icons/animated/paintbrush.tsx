"use client";
// Generated from icons/motion/paintbrush.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Paintbrush as PaintbrushStatic } from "@/registry/default/components/icons/paintbrush";

export const Paintbrush = /* @__PURE__ */ createAnimatedIcon(PaintbrushStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.18, -1.3, -1.6],
        [0.44, 1.4, 1.7],
        [0.68, -0.9, -1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0, 2],
      origin: [12.5, 11.5],
      run: [
        [0],
        [0.12, 0, 0, -5],
        [0.32, 0, 0, 8],
        [0.56, 0, 0, -5],
        [0.78, 0, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Paintbrush as PaintbrushIcon };
