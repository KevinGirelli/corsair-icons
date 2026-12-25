"use client";
// Generated from icons/motion/file-play.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FilePlay as FilePlayStatic } from "@/registry/default/components/icons/file-play";

export const FilePlay = /* @__PURE__ */ createAnimatedIcon(FilePlayStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 14],
      run: [
        [0, 0, 0, -120],
        [0.14, -0.6, 0.7, -130, 0.84],
        [0.3, -0.4, 0.9, -60, 0.78],
        [0.46, 0.5, 0, 8],
        [0.64, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "", 0.5],
    },
    {
      parts: [0, 1],
      run: [
        [0],
        [0.3],
        [0.5, 1.3],
        [0.68, -0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { FilePlay as FilePlayIcon };
