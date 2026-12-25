"use client";
// Generated from icons/motion/picture-in-picture.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PictureInPicture as PictureInPictureStatic } from "@/registry/default/components/icons/picture-in-picture";

export const PictureInPicture = /* @__PURE__ */ createAnimatedIcon(PictureInPictureStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      run: [
        [0],
        [0.22, -1.8, -1.8],
        [0.34, -1.8, -1.8],
        [0.46, 0.7, 0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [4],
      origin: [17, 17.5],
      run: [
        [0],
        [0.42],
        [0.56, 1.6, 1.8, 6],
        [0.76, -0.4, -0.4, -1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { PictureInPicture as PictureInPictureIcon };
