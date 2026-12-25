"use client";
// Generated from icons/motion/sticker.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Sticker as StickerStatic } from "@/registry/default/components/icons/sticker";

export const Sticker = /* @__PURE__ */ createAnimatedIcon(StickerStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [12, 16],
      run: [
        [0],
        [0.24, 0, 0, 0, 1.25],
        [0.46, 0, 0, 0, 1.2],
        [0.62, 0, 0, 0, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2, 3],
      run: [
        [0],
        [0.1],
        [0.24, 0, -1.2],
        [0.36],
        [0.48, 0, -0.9],
        [0.6, 0, 0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [1],
      origin: [18, 6],
      run: [
        [0],
        [0.16],
        [0.34, 0, 0, 0, 0.55],
        [0.5, 0, 0, 0, 0.6],
        [0.68, 0, 0, 0, 0.94],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { Sticker as StickerIcon };
