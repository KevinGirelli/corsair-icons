"use client";
// Generated from icons/motion/shield-half.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ShieldHalf as ShieldHalfStatic } from "@/registry/default/components/icons/shield-half";

export const ShieldHalf = /* @__PURE__ */ createAnimatedIcon(ShieldHalfStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.84, 1],
        [0.24, 0, 0, 0, 0.84, 1],
        [0.38, 0, 0, 0, 0.84, 1],
        [0.48, 0, 0, 0, 0.84, 1],
        [0.6, 0, 0, 0, 1.07],
        [0.7, 0, 0, 0, 1.07],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.12, -1.8, 0, 0, 1, 0.87],
        [0.24, -1.8, 0, 0, 1, 0.87],
        [0.38, 1.8, 0, 0, 1, 0.87],
        [0.48, 1.8, 0, 0, 1, 0.87],
        [0.6, 0, 0, 0, 1.07],
        [0.7, 0, 0, 0, 1.07],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
  ],
});
export { ShieldHalf as ShieldHalfIcon };
