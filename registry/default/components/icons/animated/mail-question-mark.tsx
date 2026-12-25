"use client";
// Generated from icons/motion/mail-question-mark.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MailQuestionMark as MailQuestionMarkStatic } from "@/registry/default/components/icons/mail-question-mark";

export const MailQuestionMark = /* @__PURE__ */ createAnimatedIcon(MailQuestionMarkStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [20, 18],
      run: [
        [0],
        [0.12, 0, 0, -16],
        [0.28, 0, 0, 14],
        [0.44, 0, 0, -9],
        [0.6, 0, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.16, 1.2],
        [0.32, -1],
        [0.48, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 7],
      run: [
        [0],
        [0.1],
        [0.3, 0, 0, 0, 1, 0.8],
        [0.56, 0, 0, 0, 1, 0.8],
        [0.74, 0, 0, 0, 1, 1.08],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { MailQuestionMark as MailQuestionMarkIcon };
