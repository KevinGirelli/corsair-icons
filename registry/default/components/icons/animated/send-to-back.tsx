"use client";
// Generated from icons/motion/send-to-back.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SendToBack as SendToBackStatic } from "@/registry/default/components/icons/send-to-back";

export const SendToBack = /* @__PURE__ */ createAnimatedIcon(SendToBackStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [6, 6],
      run: [
        [0],
        [0.2392, 0, 0, 0, 0.7],
        [0.4232, 0, 0, 0, 0.7],
        [0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [18, 18],
      run: [
        [0],
        [0.08],
        [0.3192, 0, 0, 0, 0.7],
        [0.5032, 0, 0, 0, 0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.2, 0, 0, 0, 0.9],
        [0.44, 0, 0, 0, 1.12],
        [0.54, 0, 0, 0, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { SendToBack as SendToBackIcon };
