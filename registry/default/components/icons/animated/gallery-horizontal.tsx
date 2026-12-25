"use client";
// Generated from icons/motion/gallery-horizontal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GalleryHorizontal as GalleryHorizontalStatic } from "@/registry/default/components/icons/gallery-horizontal";

export const GalleryHorizontal = /* @__PURE__ */ createAnimatedIcon(GalleryHorizontalStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.18, -1.4],
        [0.28, -1.2],
        [0.46, -1.8],
        [0.52, -1.8],
        [0.7, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [0],
      origin: [2, 12],
      run: [
        [0],
        [0.18, -0.9, 0, 0, 1, 0.8],
        [0.28, -0.8, 0, 0, 1, 0.84],
        [0.46, -1.2, 0, 0, 1, 0.62],
        [0.52, -1.2, 0, 0, 1, 0.62],
        [0.7, 0.2, 0, 0, 1, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      origin: [22, 12],
      run: [
        [0],
        [0.18, -2],
        [0.28, -1.7],
        [0.46, -2.6],
        [0.52, -2.6],
        [0.72, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { GalleryHorizontal as GalleryHorizontalIcon };
