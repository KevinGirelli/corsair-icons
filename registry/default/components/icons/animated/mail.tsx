"use client";
// Generated from icons/motion/mail.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Mail as MailStatic } from "@/registry/default/components/icons/mail";

export const Mail = /* @__PURE__ */ createAnimatedIcon(MailStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [2, 7],
      run: [
        [0],
        [0.34, 0, 0, -66],
        [0.52, 0, 0, -62],
        [0.7, 0, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [3],
      origin: [22, 7],
      run: [
        [0],
        [0.34, 0, 0, 66],
        [0.52, 0, 0, 62],
        [0.7, 0, 0, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [1],
      origin: [12, 20],
      run: [
        [0],
        [0.3, 0, 0, 0, 0.97, 1.04],
        [0.56],
        [0.74, 0, 0, 0, 1.04, 0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
    },
  ],
  still: ["filled"],
  tone: [1],
  add: [
    [
      "path",
      { d: "M2 7l9 5.727a2 2 0 0 0 1.0045 .2705", opacity: "0" },
    ],
    [
      "path",
      { d: "M22 7l-8.991 5.727a2 2 0 0 1-1.0045 .2705", opacity: "0" },
    ],
  ],
});
export { Mail as MailIcon };
