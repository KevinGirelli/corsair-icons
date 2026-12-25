"use client";
// Generated from icons/motion/picture-in-picture-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PictureInPicture2 as PictureInPicture2Static } from "@/registry/default/components/icons/picture-in-picture-2";

export const PictureInPicture2 = /* @__PURE__ */ createAnimatedIcon(PictureInPicture2Static, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [17, 16.5],
      run: [
        [0],
        [0.1, -0.6, -0.7, 0, 0.8],
        [0.3, -4.4, -5, 0, 0.75],
        [0.46, -4.4, -5, 0, 0.75],
        [0.6, -0.6, -0.7, 0, 0.8],
        [0.68, 0.8, 0.8, 0, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "linear", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.64],
        [0.73, 0.9, 0.9],
        [0.86, -0.3, -0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { PictureInPicture2 as PictureInPicture2Icon };
