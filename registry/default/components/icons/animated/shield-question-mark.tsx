"use client";
// Generated from icons/motion/shield-question-mark.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ShieldQuestionMark as ShieldQuestionMarkStatic } from "@/registry/default/components/icons/shield-question-mark";

export const ShieldQuestionMark = /* @__PURE__ */ createAnimatedIcon(ShieldQuestionMarkStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      origin: [12, 22],
      run: [
        [0],
        [0.13, 1, 0, 8],
        [0.42, 1, 0, 8],
        [0.56, 0, -1.8],
        [0.66, 0, -1.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.7],
    },
    {
      parts: [1],
      origin: [12, 13],
      run: [
        [0],
        [0.13],
        [0.24, 0, 0, 0, 0.96, 1.12],
        [0.42, 0, 0, 0, 0.96, 1.12],
        [0.56, 0, 0, -12],
        [0.66, 0, 0, -12],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.7],
    },
  ],
});
export { ShieldQuestionMark as ShieldQuestionMarkIcon };
