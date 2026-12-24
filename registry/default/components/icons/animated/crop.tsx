"use client";
// Generated from icons/motion/crop.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Crop as CropStatic } from "@/registry/default/components/icons/crop";

export const Crop = /* @__PURE__ */ createAnimatedIcon(CropStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.2, -1.3, 1.3],
        [0.46, 1.7, -1.7],
        [0.58, 1.7, -1.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.2, 1.3, -1.3],
        [0.46, -1.7, 1.7],
        [0.58, -1.7, 1.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { Crop as CropIcon };
