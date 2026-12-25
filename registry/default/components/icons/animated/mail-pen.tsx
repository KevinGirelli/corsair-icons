"use client";
// Generated from icons/motion/mail-pen.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MailPen as MailPenStatic } from "@/registry/default/components/icons/mail-pen";

export const MailPen = /* @__PURE__ */ createAnimatedIcon(MailPenStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [14, 22],
      run: [
        [0],
        [0.12, 0.6, 0, 9],
        [0.26, 1, 0.4, -4],
        [0.4, 1.6, -0.3, 9],
        [0.54, 1.8, 0.5, -3],
        [0.72, 0.6, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [1, 2],
      origin: [2, 4],
      run: [
        [0],
        [0.14],
        [0.26, -1.2, 0.3],
        [0.4],
        [0.44],
        [0.56, -1.2, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { MailPen as MailPenIcon };
