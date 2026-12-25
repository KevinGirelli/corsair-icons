"use client";
// Generated from icons/motion/phone-missed.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PhoneMissed as PhoneMissedStatic } from "@/registry/default/components/icons/phone-missed";

export const PhoneMissed = /* @__PURE__ */ createAnimatedIcon(PhoneMissedStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [10, 14],
      run: [
        [0],
        [0.08, 0, 0, -8],
        [0.18, 0, 0, 8],
        [0.28, 0, 0, -5],
        [0.38],
        [0.62],
        [0.76, 0, 1.2, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [16, 2],
      run: [
        [0],
        [0.04, 0, 0, 0, 1, 1, 0],
        [0.4, 0, 0, 0, 0.15, 0.15, 0],
        [0.42, 0, 0, 0, 0.2],
        [0.5],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [1],
      origin: [22, 2],
      run: [
        [0],
        [0.04, 0, 0, 0, 1, 1, 0],
        [0.54, 0, 0, 0, 0.15, 0.15, 0],
        [0.56, 0, 0, 0, 0.2],
        [0.64],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
  ],
});
export { PhoneMissed as PhoneMissedIcon };
