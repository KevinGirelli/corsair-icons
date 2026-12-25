"use client";
// Generated from icons/motion/vibrate.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Vibrate as VibrateStatic } from "@/registry/default/components/icons/vibrate";

export const Vibrate = /* @__PURE__ */ createAnimatedIcon(VibrateStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 19],
      run: [
        [0],
        [0.08, 0, 1.4],
        [0.16, 0, -1],
        [0.26, 0, 1.4],
        [0.34, 0, -1],
        [0.44, 0, 1.4],
        [0.54, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0, 1],
      run: [
        [0],
        [0.1, 0, -1],
        [0.18, 0, 1],
        [0.28, 0, -1],
        [0.36, 0, 1],
        [0.46, 0, -1],
        [0.56, 0, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 19],
      run: [
        [0],
        [0.2, 0.6],
        [0.38, 1, 0, 3],
        [0.58, 1.4, 0, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", 0.5],
    },
  ],
});
export { Vibrate as VibrateIcon };
