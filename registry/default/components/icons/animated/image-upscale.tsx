"use client";
// Generated from icons/motion/image-upscale.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ImageUpscale as ImageUpscaleStatic } from "@/registry/default/components/icons/image-upscale";

export const ImageUpscale = /* @__PURE__ */ createAnimatedIcon(ImageUpscaleStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 3],
      run: [
        [0],
        [0.16, -0.8, 0.8],
        [0.36, 1.5, -1.5],
        [0.56, 1.3, -1.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [5, 7],
      origin: [3, 21],
      run: [
        [0],
        [0.16, 0, 0, 0, 0.92],
        [0.4, 0, 0, 0, 1.12],
        [0.58, 0, 0, 0, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [4],
      origin: "center",
      run: [
        [0],
        [0.192, 0, 0, 0, 1, 1, 0.2],
        [0.4, 0, 0, 0, 1, 1, 0.2],
        [0.576],
        [0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [6],
      origin: "center",
      run: [
        [0],
        [0.06],
        [0.252, 0, 0, 0, 1, 1, 0.2],
        [0.46, 0, 0, 0, 1, 1, 0.2],
        [0.636],
        [0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: "center",
      run: [
        [0],
        [0.12],
        [0.312, 0, 0, 0, 1, 1, 0.2],
        [0.52, 0, 0, 0, 1, 1, 0.2],
        [0.696],
        [0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: "center",
      run: [
        [0],
        [0.18],
        [0.372, 0, 0, 0, 1, 1, 0.2],
        [0.58, 0, 0, 0, 1, 1, 0.2],
        [0.756],
        [0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { ImageUpscale as ImageUpscaleIcon };
