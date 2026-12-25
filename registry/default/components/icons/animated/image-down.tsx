"use client";
// Generated from icons/motion/image-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ImageDown as ImageDownStatic } from "@/registry/default/components/icons/image-down";

export const ImageDown = /* @__PURE__ */ createAnimatedIcon(ImageDownStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      run: [
        [0],
        [0.16, 0, -1.2],
        [0.36, 0, 1.8],
        [0.54, 0, 1.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.22, 0, -0.6],
        [0.44, 0, 2.1],
        [0.6, 0, 1.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { ImageDown as ImageDownIcon };
