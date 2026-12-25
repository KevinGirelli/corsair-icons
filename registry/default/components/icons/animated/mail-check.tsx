"use client";
// Generated from icons/motion/mail-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MailCheck as MailCheckStatic } from "@/registry/default/components/icons/mail-check";

export const MailCheck = /* @__PURE__ */ createAnimatedIcon(MailCheckStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [16, 19],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.16, 0, 0, 0, 0.15, 0.15, 0],
        [0.18, 0, 0, 0, 0.2],
        [0.26],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [4],
      origin: [18, 21],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.26, 0, 0, 0, 0.15, 0.15, 0],
        [0.28, 0, 0, 0, 0.2],
        [0.42, 0, 0, 0, 1.12],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 7],
      run: [
        [0],
        [0.18, 0, 0, 0, 1, 0.82],
        [0.38, 0, 0, 0, 1, 0.82],
        [0.5, 0, 0, 0, 1, 1.14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 20],
      run: [
        [0],
        [0.46],
        [0.58, 0, 0, 0, 1.02, 0.92],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
    },
  ],
  add: [
    [
      "path",
      { d: "M16 19 18 21", opacity: "0" },
    ],
    [
      "path",
      { d: "M18 21 22 17", opacity: "0" },
    ],
  ],
});
export { MailCheck as MailCheckIcon };
