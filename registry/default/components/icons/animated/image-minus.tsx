"use client";
// Generated from icons/motion/image-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ImageMinus as ImageMinusStatic } from "@/registry/default/components/icons/image-minus";

export const ImageMinus = /* @__PURE__ */ createAnimatedIcon(ImageMinusStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.2, 1.7],
        [0.38, -1],
        [0.54, -0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [9, 9],
      run: [
        [0],
        [0.24],
        [0.42, 0, 0, 0, 0.76],
        [0.58, 0, 0, 0, 0.8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3],
      origin: [13, 21],
      run: [
        [0],
        [0.32],
        [0.5, 0, 0, 0, 1, 0.8],
        [0.62, 0, 0, 0, 1, 0.84],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { ImageMinus as ImageMinusIcon };
