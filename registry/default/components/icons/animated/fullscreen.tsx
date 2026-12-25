"use client";
// Generated from icons/motion/fullscreen.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Fullscreen as FullscreenStatic } from "@/registry/default/components/icons/fullscreen";

export const Fullscreen = /* @__PURE__ */ createAnimatedIcon(FullscreenStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [12, 12],
      run: [
        [0],
        [0.2, 0, 0, 0, 0.85],
        [0.44, 0, 0, 0, 1.22],
        [0.6, 0, 0, 0, 1.22],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.2, 0.6, 0.6],
        [0.32, 0.6, 0.6],
        [0.46, -1.8, -1.8],
        [0.64, -1.6, -1.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.2, -0.6, 0.6],
        [0.32, -0.6, 0.6],
        [0.46, 1.8, -1.8],
        [0.64, 1.6, -1.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.2, -0.6, -0.6],
        [0.32, -0.6, -0.6],
        [0.46, 1.8, 1.8],
        [0.64, 1.6, 1.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.2, 0.6, -0.6],
        [0.32, 0.6, -0.6],
        [0.46, -1.8, 1.8],
        [0.64, -1.6, 1.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { Fullscreen as FullscreenIcon };
