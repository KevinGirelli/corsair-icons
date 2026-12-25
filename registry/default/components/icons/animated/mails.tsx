"use client";
// Generated from icons/motion/mails.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Mails as MailsStatic } from "@/registry/default/components/icons/mails";

export const Mails = /* @__PURE__ */ createAnimatedIcon(MailsStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2, 1],
      run: [
        [0],
        [0.2, 1.2, -1.2],
        [0.38, 1.2, -1.2],
        [0.52, -0.5, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.24, -1.2, 1.2],
        [0.42, -1.2, 1.2],
        [0.56, 0.4, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { Mails as MailsIcon };
