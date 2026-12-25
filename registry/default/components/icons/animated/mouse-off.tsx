"use client";
// Generated from icons/motion/mouse-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MouseOff as MouseOffStatic } from "@/registry/default/components/icons/mouse-off";

export const MouseOff = /* @__PURE__ */ createAnimatedIcon(MouseOffStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3],
      run: [
        [0],
        [0.12, -1.4, -1.4],
        [0.46, -1.4, -1.4],
        [0.54, 1.2, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.5],
        [0.6, 0.9, 0.9],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [0],
      origin: [12, 6],
      run: [
        [0],
        [0.16],
        [0.22, 0, 1],
        [0.29],
        [0.36, 0, 1],
        [0.48],
        [0.62, 1.4, -1.8],
        [1],
      ],
      easing: ["linear", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [2],
      origin: [16, 8],
      run: [
        [0],
        [0.48],
        [0.62, 1.2, -1.6, 6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { MouseOff as MouseOffIcon };
