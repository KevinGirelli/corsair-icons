"use client";
// Generated from icons/motion/touchpad-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TouchpadOff as TouchpadOffStatic } from "@/registry/default/components/icons/touchpad-off";

export const TouchpadOff = /* @__PURE__ */ createAnimatedIcon(TouchpadOffStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.13, 0, 1.8],
        [0.54, 0, 1.8],
        [0.66, 0, -1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 20],
      run: [
        [0],
        [0.13, 0, 0, 0, 1, 0.7],
        [0.54, 0, 0, 0, 1, 0.7],
        [0.66, 0, 0, 0, 1, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.18],
        [0.28, 0, 0, -6],
        [0.38, 0, 0, 6],
        [0.48, 0, 0, -6],
        [0.56, 0, 0.8],
        [0.68, 0, -1.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { TouchpadOff as TouchpadOffIcon };
