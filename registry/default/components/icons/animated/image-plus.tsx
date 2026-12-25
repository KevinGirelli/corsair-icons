"use client";
// Generated from icons/motion/image-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ImagePlus as ImagePlusStatic } from "@/registry/default/components/icons/image-plus";

export const ImagePlus = /* @__PURE__ */ createAnimatedIcon(ImagePlusStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [19, 5],
      run: [
        [0, 0, 0, -90],
        [0.12, 0, 0, -100],
        [0.4, 0, 0, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [13, 21],
      run: [
        [0],
        [0.1, 0, 0, 0, 1, 0.8],
        [0.3, 0, 0, 0, 1, 0.8],
        [0.5, 0, 0, 0, 1, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [4],
      origin: [9, 9],
      run: [
        [0],
        [0.06, 0, 0, 0, 1, 1, 0],
        [0.42, 0, 1.6, 0, 0.75, 0.75, 0],
        [0.58, 0, -0.5, 0, 1.12],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { ImagePlus as ImagePlusIcon };
