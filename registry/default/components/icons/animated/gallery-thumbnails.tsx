"use client";
// Generated from icons/motion/gallery-thumbnails.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GalleryThumbnails as GalleryThumbnailsStatic } from "@/registry/default/components/icons/gallery-thumbnails";

export const GalleryThumbnails = /* @__PURE__ */ createAnimatedIcon(GalleryThumbnailsStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: "center",
      run: [
        [0],
        [0.144, 0, 1, 0, 1.15],
        [0.192, 0, 1, 0, 1.15],
        [0.48],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [2],
      origin: "center",
      run: [
        [0],
        [0.17],
        [0.314, 0, 1, 0, 1.15],
        [0.362, 0, 1, 0, 1.15],
        [0.65],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [3],
      origin: "center",
      run: [
        [0],
        [0.34],
        [0.484, 0, 1, 0, 1.15],
        [0.532, 0, 1, 0, 1.15],
        [0.82],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [4],
      origin: "center",
      run: [
        [0],
        [0.51],
        [0.654, 0, 1, 0, 1.15],
        [0.702, 0, 1, 0, 1.15],
        [0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.14, -1.8],
        [0.22, -1.8],
        [0.62, 1.8],
        [0.7, 1.8],
        [0.86, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { GalleryThumbnails as GalleryThumbnailsIcon };
