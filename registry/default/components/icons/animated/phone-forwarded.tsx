"use client";
// Generated from icons/motion/phone-forwarded.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PhoneForwarded as PhoneForwardedStatic } from "@/registry/default/components/icons/phone-forwarded";

export const PhoneForwarded = /* @__PURE__ */ createAnimatedIcon(PhoneForwardedStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [4, 22],
      run: [
        [0],
        [0.16, 0, 0, -5],
        [0.36, 0, 0, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [14, 6],
      run: [
        [0],
        [0.2, 0, 0, 0, 0.6, 1],
        [0.46, 2, 0, 0, 0.975, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [22, 6],
      run: [
        [0],
        [0.2, -3.2, 0, 0, 1, 0.86],
        [0.46, 1.8, 0, 0, 1, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { PhoneForwarded as PhoneForwardedIcon };
