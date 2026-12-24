"use client";
// Generated from icons/motion/at-sign.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AtSign as AtSignStatic } from "@/registry/default/components/icons/at-sign";

export const AtSign = /* @__PURE__ */ createAnimatedIcon(AtSignStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0, 0, 0, -360],
        [0.2, 0, 0, -392],
        [0.7, 0, 0, 14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.5, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.2, 0, 0, 0, 1.1],
        [0.68, 0, 0, 0, 0.84],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
  ],
});
export { AtSign as AtSignIcon };
