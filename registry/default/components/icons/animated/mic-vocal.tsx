"use client";
// Generated from icons/motion/mic-vocal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MicVocal as MicVocalStatic } from "@/registry/default/components/icons/mic-vocal";

export const MicVocal = /* @__PURE__ */ createAnimatedIcon(MicVocalStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: [5.5, 17.5],
      run: [
        [0],
        [0.18, 0, 0, -9],
        [0.42, 0, 0, 8],
        [0.62, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [5.5, 17.5],
      run: [
        [0],
        [0.1],
        [0.28, 0, 0, 8],
        [0.52, 0, 0, -8],
        [0.72, 0, 0, 3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { MicVocal as MicVocalIcon };
