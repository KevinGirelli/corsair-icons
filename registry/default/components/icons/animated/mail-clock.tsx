"use client";
// Generated from icons/motion/mail-clock.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MailClock as MailClockStatic } from "@/registry/default/components/icons/mail-clock";

export const MailClock = /* @__PURE__ */ createAnimatedIcon(MailClockStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [5],
      origin: [16, 16.2],
      run: [
        [0, 0, 0, -360],
        [0.14, 0, 0, -385],
        [0.62, 0, 0, 14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [6],
      origin: [16, 16.2],
      run: [
        [0],
        [0.16, 0, 0, -26],
        [0.64, 0, 0, 12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [4],
      origin: [16, 16],
      run: [
        [0],
        [0.54],
        [0.64, 0, 0, 0, 1.08],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2, 3, 1],
      run: [
        [0],
        [0.56],
        [0.68, -1.2, -0.8],
        [0.84, 0.3, 0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
    },
  ],
  add: [
    [
      "path",
      { d: "M16 14v2.2", opacity: "0" },
    ],
    [
      "path",
      { d: "M16 16.2l1.6 1", opacity: "0" },
    ],
  ],
});
export { MailClock as MailClockIcon };
