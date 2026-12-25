"use client";
// Generated from icons/motion/pin-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PinOff as PinOffStatic } from "@/registry/default/components/icons/pin-off";

export const PinOff = /* @__PURE__ */ createAnimatedIcon(PinOffStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      origin: [12, 22],
      run: [
        [0],
        [0.12, 0, 0, -6],
        [0.25, 0, 0, 6],
        [0.38, 0, 0, -7],
        [0.5, 0, 0, 7],
        [0.58, 0, 0.5],
        [0.7, 0, -1.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.25, 0.5, 0.5],
        [0.38, 0.1, 0.1],
        [0.5, 0.5, 0.5],
        [0.62, -1.1, -1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { PinOff as PinOffIcon };
