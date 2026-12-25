"use client";
// Generated from icons/motion/mail-warning.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MailWarning as MailWarningStatic } from "@/registry/default/components/icons/mail-warning";

export const MailWarning = /* @__PURE__ */ createAnimatedIcon(MailWarningStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [20, 20],
      run: [
        [0],
        [0.1, 0, 0, -18],
        [0.24, 0, 0, 16],
        [0.4, 0, 0, -11],
        [0.56, 0, 0, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.14, 1.3],
        [0.28, -0.7],
        [0.44, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0, 1],
      origin: [12, 20],
      run: [
        [0],
        [0.12, -1.1, 0, -2],
        [0.26, 0.6, 0, 2],
        [0.42, -0.6, 0, -1],
        [0.58, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { MailWarning as MailWarningIcon };
