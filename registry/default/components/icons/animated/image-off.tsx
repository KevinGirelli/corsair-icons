"use client";
// Generated from icons/motion/image-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ImageOff as ImageOffStatic } from "@/registry/default/components/icons/image-off";

export const ImageOff = /* @__PURE__ */ createAnimatedIcon(ImageOffStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [2, 2],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.08, 0, 0, 0, 0.15, 0.15, 0],
        [0.1, 0, 0, 0, 0.2],
        [0.28],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.18],
        [0.4, 1.1, 1.1, 0, 1, 1, 0.25],
        [0.62, 1.1, 1.1, 0, 1, 1, 0.25],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2, 3],
      origin: [13.5, 21],
      run: [
        [0],
        [0.26],
        [0.46, 0, 0, 0, 1, 0.82],
        [0.62, 0, 0, 0, 1, 0.82],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { ImageOff as ImageOffIcon };
