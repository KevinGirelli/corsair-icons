"use client";
// Generated from icons/motion/image.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Image as ImageStatic } from "@/registry/default/components/icons/image";

export const Image = /* @__PURE__ */ createAnimatedIcon(ImageStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.2, 1.2, 2.2],
        [0.42, -1.2, -1.2],
        [0.58, 0.5, -0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [13, 21],
      run: [
        [0],
        [0.2, 0, 0, 0, 1, 0.84],
        [0.42, 0, 0, 0, 1, 1.14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Image as ImageIcon };
