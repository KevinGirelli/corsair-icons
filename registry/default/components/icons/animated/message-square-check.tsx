"use client";
// Generated from icons/motion/message-square-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessageSquareCheck as MessageSquareCheckStatic } from "@/registry/default/components/icons/message-square-check";

export const MessageSquareCheck = /* @__PURE__ */ createAnimatedIcon(MessageSquareCheckStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 19],
      run: [
        [0],
        [0.13, 0, -2.4],
        [0.26, 0, 0, 0, 1.05, 0.88],
        [0.44, 0, -0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [9, 11],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.24, 0, 0, 0, 0.15, 0.15, 0],
        [0.26, 0, 0, 0, 0.2],
        [0.34],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [3],
      origin: [11, 13],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.34, 0, 0, 0, 0.15, 0.15, 0],
        [0.36, 0, 0, 0, 0.2],
        [0.5, 0, 0, 0, 1.12],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
    },
  ],
  add: [
    [
      "path",
      { d: "M9 11 11 13", opacity: "0" },
    ],
    [
      "path",
      { d: "M11 13 15 9", opacity: "0" },
    ],
  ],
});
export { MessageSquareCheck as MessageSquareCheckIcon };
