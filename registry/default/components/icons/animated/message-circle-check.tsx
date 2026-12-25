"use client";
// Generated from icons/motion/message-circle-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessageCircleCheck as MessageCircleCheckStatic } from "@/registry/default/components/icons/message-circle-check";

export const MessageCircleCheck = /* @__PURE__ */ createAnimatedIcon(MessageCircleCheckStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [8, 12],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.08, 0, 0, 0, 0.15, 0.15, 0],
        [0.1, 0, 0, 0, 0.2],
        [0.16],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [2],
      origin: [10.5, 14.5],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.16, 0, 0, 0, 0.15, 0.15, 0],
        [0.18, 0, 0, 0, 0.2],
        [0.32, 0, 0, 0, 1.1],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [2, 22],
      run: [
        [0],
        [0.26],
        [0.38, 0, 0, 7],
        [0.52, 0, 0, -1.5],
        [0.64, 0, 0, 5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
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
      { d: "M16 9 10.5 14.5", opacity: "0" },
    ],
    [
      "path",
      { d: "M10.5 14.5 8 12", opacity: "0" },
    ],
  ],
});
export { MessageCircleCheck as MessageCircleCheckIcon };
