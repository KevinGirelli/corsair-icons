"use client";
// Generated from icons/motion/gallery-vertical-end.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GalleryVerticalEnd as GalleryVerticalEndStatic } from "@/registry/default/components/icons/gallery-vertical-end";

export const GalleryVerticalEnd = /* @__PURE__ */ createAnimatedIcon(GalleryVerticalEndStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.24, 0, 3, 0, 1, 1, 0],
        [0.3, 0, -1.8, 0, 1, 1, 0],
        [0.52, 0, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.55, 0, 0.9, 0.5)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.12],
        [0.36, 0, 1.3, 0, 1, 1, 0],
        [0.42, 0, -1.3, 0, 1, 1, 0],
        [0.64, 0, 0.5],
        [1],
      ],
      easing: ["", "cubic-bezier(0.55, 0, 0.9, 0.5)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.24],
        [0.48, 0, 1.3, 0, 1, 1, 0],
        [0.54, 0, -1.3, 0, 1, 1, 0],
        [0.76, 0, 0.5],
        [1],
      ],
      easing: ["", "cubic-bezier(0.55, 0, 0.9, 0.5)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
  tone: [2],
});
export { GalleryVerticalEnd as GalleryVerticalEndIcon };
