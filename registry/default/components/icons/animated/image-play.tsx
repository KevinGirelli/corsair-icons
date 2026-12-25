"use client";
// Generated from icons/motion/image-play.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ImagePlay as ImagePlayStatic } from "@/registry/default/components/icons/image-play";

export const ImagePlay = /* @__PURE__ */ createAnimatedIcon(ImagePlayStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.16, -0.9],
        [0.34, 1.8],
        [0.5, 1.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.22],
        [0.36, 1.8, -1.1],
        [0.52, 3],
        [0.66, 1.4, -1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.22],
        [0.44, -1],
        [0.6, -0.8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { ImagePlay as ImagePlayIcon };
