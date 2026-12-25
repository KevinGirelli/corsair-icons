"use client";
// Generated from icons/motion/phone.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Phone as PhoneStatic } from "@/registry/default/components/icons/phone";

export const Phone = /* @__PURE__ */ createAnimatedIcon(PhoneStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.2, 1, -1.2, -16],
        [0.46, 1, -1.2, -12],
        [0.6, -0.3, 0.6, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { Phone as PhoneIcon };
