"use client";
// Generated from icons/motion/image-up.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ImageUp as ImageUpStatic } from "@/registry/default/components/icons/image-up";

export const ImageUp = /* @__PURE__ */ createAnimatedIcon(ImageUpStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      run: [
        [0],
        [0.18, 0, 1.4],
        [0.36, 0, -1.7],
        [0.56, 0, -1.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.26],
        [0.44, 0, -1.4],
        [0.62, 0, -1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.28],
        [0.5, 0, -2.3],
        [0.66, 0, -1.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { ImageUp as ImageUpIcon };
