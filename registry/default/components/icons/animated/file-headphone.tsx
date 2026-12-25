"use client";
// Generated from icons/motion/file-headphone.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileHeadphone as FileHeadphoneStatic } from "@/registry/default/components/icons/file-headphone";

export const FileHeadphone = /* @__PURE__ */ createAnimatedIcon(FileHeadphoneStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [8, 22],
      run: [
        [0],
        [0.24, 0, -1.2, 0, 1.1, 0.96],
        [0.34, 0, -1.2, 0, 1.1, 0.96],
        [0.48, 0, 0.6, 0, 0.92, 1.03],
        [0.66, 0, -0.2, 0, 1.03, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0, 1],
      origin: [20, 22],
      run: [
        [0],
        [0.22, 0.4, -1.1],
        [0.34, 0.4, -1.1],
        [0.52, 0, 0, 0, 0.91, 1.03],
        [0.7, 0, 0, 0, 1.02, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { FileHeadphone as FileHeadphoneIcon };
