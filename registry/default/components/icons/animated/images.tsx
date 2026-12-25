"use client";
// Generated from icons/motion/images.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Images as ImagesStatic } from "@/registry/default/components/icons/images";

export const Images = /* @__PURE__ */ createAnimatedIcon(ImagesStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.18, -1, 1],
        [0.34, 0.6, -0.6],
        [0.54, -0.4, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 3],
      run: [
        [0],
        [0.18, 1, -1],
        [0.34, -0.6, 0.6],
        [0.54, 0.4, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.18, 1, -1],
        [0.34, -0.6, 0.6],
        [0.5, 0.2, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Images as ImagesIcon };
