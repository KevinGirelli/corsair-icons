"use client";
// Generated from icons/motion/mail-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MailMinus as MailMinusStatic } from "@/registry/default/components/icons/mail-minus";

export const MailMinus = /* @__PURE__ */ createAnimatedIcon(MailMinusStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [16, 19],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.15, 1],
        [0.34, 0, 0, 0, 0.3, 1],
        [0.56, 0, 0, 0, 0.3, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 7],
      run: [
        [0],
        [0.16],
        [0.38, 0, 0, 0, 1, 0.82],
        [0.56, 0, 0, 0, 1, 0.82],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 20],
      run: [
        [0],
        [0.14],
        [0.36, 0, 0, 0, 1.03, 0.9],
        [0.56, 0, 0, 0, 1.03, 0.9],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { MailMinus as MailMinusIcon };
