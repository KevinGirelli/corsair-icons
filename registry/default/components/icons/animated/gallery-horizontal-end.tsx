"use client";
// Generated from icons/motion/gallery-horizontal-end.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GalleryHorizontalEnd as GalleryHorizontalEndStatic } from "@/registry/default/components/icons/gallery-horizontal-end";

export const GalleryHorizontalEnd = /* @__PURE__ */ createAnimatedIcon(GalleryHorizontalEndStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [6, 19],
      run: [
        [0],
        [0.18, 0, 0, 0, 1, 1.24],
        [0.5, 0, 0, 0, 1, 1.24],
        [0.68, 0, 0, 0, 1, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [0],
      origin: [2, 17],
      run: [
        [0],
        [0.12],
        [0.32, 0, 0, 0, 1, 1.5],
        [0.52, 0, 0, 0, 1, 1.5],
        [0.72, 0, 0, 0, 1, 0.85],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      origin: [16, 21],
      run: [
        [0],
        [0.32],
        [0.48, 0, 0, 6.5],
        [0.62, 0, 0, 6.5],
        [0.8, 0, 0, -1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { GalleryHorizontalEnd as GalleryHorizontalEndIcon };
