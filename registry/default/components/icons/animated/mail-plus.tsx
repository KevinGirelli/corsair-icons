"use client";
// Generated from icons/motion/mail-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MailPlus as MailPlusStatic } from "@/registry/default/components/icons/mail-plus";

export const MailPlus = /* @__PURE__ */ createAnimatedIcon(MailPlusStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [19, 19],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.08, 0, 0, 0, 0.15, 0.15, 0],
        [0.1, 0, 0, 0, 0.2],
        [0.2],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [2],
      origin: [19, 19],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.4, 0, 0, 0, 0.15, 0.15, 0],
        [0.42, 0, 0, 0, 0.2],
        [0.52],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [0, 1],
      run: [
        [0],
        [0.1],
        [0.24, -1.2, -0.4],
        [0.4],
        [0.56, -0.6, -1.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { MailPlus as MailPlusIcon };
