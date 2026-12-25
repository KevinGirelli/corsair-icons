"use client";
// Generated from icons/motion/keyboard.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Keyboard as KeyboardStatic } from "@/registry/default/components/icons/keyboard";

export const Keyboard = /* @__PURE__ */ createAnimatedIcon(KeyboardStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [5, 2, 1],
      origin: "center",
      run: [
        [0],
        [0.06, 0, 0.8, 0, 0.8],
        [0.13],
        [0.21, 0, 0.8, 0, 0.8],
        [0.28],
        [0.36, 0, 1, 0, 0.8],
        [0.44],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0, 4, 7, 3],
      origin: "center",
      run: [
        [0],
        [0.06],
        [0.13, 0, 0.8, 0, 0.8],
        [0.21],
        [0.28, 0, 0.8, 0, 0.8],
        [0.36],
        [0.44, 0, 1, 0, 0.8],
        [1],
      ],
      easing: ["linear", "", "", "", "", "", 0.5],
    },
    {
      parts: [6],
      origin: [12, 16],
      run: [
        [0],
        [0.44],
        [0.5, 0, -0.2],
        [0.57, 0, 0.9, 0, 0.9, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      origin: [12, 20],
      run: [
        [0],
        [0.5],
        [0.57, 0, 0.8, 0, 1.03, 0.95],
        [0.7, 0, -2, 4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Keyboard as KeyboardIcon };
