"use client";
// Generated from icons/motion/mail-badge.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MailBadge as MailBadgeStatic } from "@/registry/default/components/icons/mail-badge";

export const MailBadge = /* @__PURE__ */ createAnimatedIcon(MailBadgeStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [19, 14],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.14],
        [0.28, 0, 0, 0, 0.84],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [2],
      origin: [19, 14],
      run: [
        [0],
        [0.26],
        [0.42, 0, 0, -14],
        [0.6, 0, 0, 5],
        [0.78, 0, 0, -4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0, 1],
      run: [
        [0],
        [0.26],
        [0.38, -1.2, 0.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { MailBadge as MailBadgeIcon };
