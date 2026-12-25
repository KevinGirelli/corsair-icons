"use client";
// Generated from icons/motion/screen-share.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ScreenShare as ScreenShareStatic } from "@/registry/default/components/icons/screen-share";

export const ScreenShare = /* @__PURE__ */ createAnimatedIcon(ScreenShareStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3, 4],
      origin: [17, 8],
      run: [
        [0],
        [0.12, 1, -1, -7],
        [0.22, 1, -1, 9],
        [0.32, 1, -1, -7],
        [0.42, 1, -1, 9],
        [0.58, 1.7, -2.4],
        [0.72, 1.5, -2.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0, 1, 2],
      origin: [12, 21],
      run: [
        [0],
        [0.42],
        [0.58, 0, -1.4],
        [0.72, 0, -1.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { ScreenShare as ScreenShareIcon };
