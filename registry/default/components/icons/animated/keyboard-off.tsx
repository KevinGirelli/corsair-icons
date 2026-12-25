"use client";
// Generated from icons/motion/keyboard-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { KeyboardOff as KeyboardOffStatic } from "@/registry/default/components/icons/keyboard-off";

export const KeyboardOff = /* @__PURE__ */ createAnimatedIcon(KeyboardOffStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, -1.8, -8],
        [0.23, 0, 1, -6],
        [0.35, 0, -1.8, -8],
        [0.46, 0, 1, -6],
        [0.58, 0, -1.8, -8],
        [0.69, 0, 1, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [4, 5],
      run: [
        [0],
        [0.12, 0, 1],
        [0.24, 0, -0.9],
        [0.35, 0, 1],
        [0.47, 0, -0.9],
        [0.58, 0, 1],
        [0.7, 0, -0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [9],
      run: [
        [0],
        [0.12, -0.5, 0.9],
        [0.24],
        [0.35, -0.5, 0.9],
        [0.47],
        [0.58, -0.5, 0.9],
        [0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
  ],
});
export { KeyboardOff as KeyboardOffIcon };
