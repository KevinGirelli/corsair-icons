"use client";
// Generated from icons/motion/screen-share-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ScreenShareOff as ScreenShareOffStatic } from "@/registry/default/components/icons/screen-share-off";

export const ScreenShareOff = /* @__PURE__ */ createAnimatedIcon(ScreenShareOffStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [17, 8],
      run: [
        [0],
        [0.14, 0, 0, 12],
        [0.24, 0, 0, -7],
        [0.42, 0, 0, 14],
        [0.54, 0, 0, -8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [4],
      origin: [22, 8],
      run: [
        [0],
        [0.14, 0, 0, -12],
        [0.24, 0, 0, 7],
        [0.42, 0, 0, -14],
        [0.54, 0, 0, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0, 1, 2],
      origin: [16, 21],
      run: [
        [0],
        [0.52],
        [0.66, 0, 0, -6.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { ScreenShareOff as ScreenShareOffIcon };
