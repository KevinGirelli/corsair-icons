"use client";
// Generated from icons/motion/non-binary.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { NonBinary as NonBinaryStatic } from "@/registry/default/components/icons/non-binary";

export const NonBinary = /* @__PURE__ */ createAnimatedIcon(NonBinaryStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 17],
      run: [
        [0],
        [0.13, 0, 0, 9],
        [0.26, 0, 0, -9],
        [0.39, 0, 0, 9],
        [0.52, 0, 1.3, 0, 1.06, 0.92],
        [0.67, 0, -1.5, 0, 0.97, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [1, 2],
      origin: [12, 6],
      run: [
        [0],
        [0.13, 1.721, 0.135, 17],
        [0.26, -1.721, 0.135, -17],
        [0.39, 1.721, 0.135, 17],
        [0.52, 0, 2.18, 0, 1.06, 0.92],
        [0.67, 0, -2.05, 0, 0.97, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [12, 17],
      run: [
        [0],
        [0.13],
        [0.26],
        [0.39],
        [0.52, 0, 1.3, 0, 1.06, 0.92],
        [0.67, 0, -1.5, 0, 0.97, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { NonBinary as NonBinaryIcon };
