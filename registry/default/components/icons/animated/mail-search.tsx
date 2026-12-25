"use client";
// Generated from icons/motion/mail-search.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MailSearch as MailSearchStatic } from "@/registry/default/components/icons/mail-search";

export const MailSearch = /* @__PURE__ */ createAnimatedIcon(MailSearchStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [2, 3, 4],
      origin: [18, 18],
      run: [
        [0],
        [0.18, -5, 0.4],
        [0.36, -5.6, -3.6],
        [0.54, -1.4, -4.4],
        [0.72],
        [0.84, 0, 0, 0, 1.14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 7],
      run: [
        [0],
        [0.24],
        [0.42, 0, 0, 0, 1, 0.82],
        [0.62, 0, 0, 0, 1, 1.1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MailSearch as MailSearchIcon };
