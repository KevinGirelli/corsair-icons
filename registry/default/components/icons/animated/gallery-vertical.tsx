"use client";
// Generated from icons/motion/gallery-vertical.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GalleryVertical as GalleryVerticalStatic } from "@/registry/default/components/icons/gallery-vertical";

export const GalleryVertical = /* @__PURE__ */ createAnimatedIcon(GalleryVerticalStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.14, 0, -1.7, 0, 1, 1, 0],
        [0.16, 0, 1.7, 0, 1, 1, 0],
        [0.26],
        [0.36, 0, -1.7, 0, 1, 1, 0],
        [0.38, 0, 1.7, 0, 1, 1, 0],
        [0.6, 0, -0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "steps(1, end)", "linear", "linear", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.12, 0, -1.1],
        [0.44, 0, -1.1],
        [0.6, 0, 0.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.12, 0, 1.1],
        [0.44, 0, 1.1],
        [0.6, 0, -0.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { GalleryVertical as GalleryVerticalIcon };
