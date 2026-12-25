"use client";
// Generated from icons/motion/mailbox.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Mailbox as MailboxStatic } from "@/registry/default/components/icons/mailbox";

export const Mailbox = /* @__PURE__ */ createAnimatedIcon(MailboxStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [3],
      run: [
        [0],
        [0.14, 0, -2],
        [0.3, 0, 1.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [1],
      origin: [15, 9],
      run: [
        [0],
        [0.26],
        [0.42, 0, 0, -22],
        [0.54, 0, 0, -6],
        [0.68, 0, 0, -22],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { Mailbox as MailboxIcon };
