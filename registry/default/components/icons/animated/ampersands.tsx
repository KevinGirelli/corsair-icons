"use client";
// Generated from icons/motion/ampersands.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Ampersands as AmpersandsStatic } from "@/registry/default/components/icons/ampersands";

export const Ampersands = /* @__PURE__ */ createAnimatedIcon(AmpersandsStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [6, 12],
      run: [
        [0],
        [0.2, 0, -2, -7],
        [0.48, 0, 2, 6],
        [0.74, 0, -1.1, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
    {
      parts: [1],
      origin: [18, 12],
      run: [
        [0],
        [0.2, 0, 2, 6],
        [0.48, 0, -2, -7],
        [0.74, 0, 1.1, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
  ],
});
export { Ampersands as AmpersandsIcon };
