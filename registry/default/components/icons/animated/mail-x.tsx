"use client";
// Generated from icons/motion/mail-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MailX as MailXStatic } from "@/registry/default/components/icons/mail-x";

export const MailX = /* @__PURE__ */ createAnimatedIcon(MailXStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [16.5, 16.5],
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
      parts: [3],
      origin: [21.5, 16.5],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.36, 0, 0, 0, 0.15, 0.15, 0],
        [0.38, 0, 0, 0, 0.2],
        [0.48],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [0, 1],
      origin: [12, 12],
      run: [
        [0],
        [0.12],
        [0.24, -1, 0, -5],
        [0.36],
        [0.52, 0.4, 0, 6],
        [0.7, 0, 0, -2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MailX as MailXIcon };
