"use client";
// Generated from icons/motion/share.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Share as ShareStatic } from "@/registry/default/components/icons/share";

export const Share = /* @__PURE__ */ createAnimatedIcon(ShareStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 21],
      run: [
        [0],
        [0.12, 0, 1.4],
        [0.34, 0, -2.8, 0, 1, 1, 0],
        [0.38, 0, 7, 0, 0.7, 0.7, 0],
        [0.62, 0, -1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.5, 0, 0.8, 0.5)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 22],
      run: [
        [0],
        [0.34],
        [0.472, 0, 0.9, 0, 1.05, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Share as ShareIcon };
