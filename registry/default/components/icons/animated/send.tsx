"use client";
// Generated from icons/motion/send.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Send as SendStatic } from "@/registry/default/components/icons/send";

export const Send = /* @__PURE__ */ createAnimatedIcon(SendStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.17, -1.7, 1.7, -5, 0.94],
        [0.4, 6.6, -6.6, 4, 0.3, 0.3, 0],
        [0.46, -6.5, 6.5, -6, 0.3, 0.3, 0],
        [0.66, 1.1, -1.1, 1, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.5, 0, 0.8, 0.5)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: "center",
      run: [
        [0, 5, -5, 0, 0.4, 0.4, 0],
        [0.28, 5, -5, 0, 0.4, 0.4, 0],
        [0.357, 2, -2],
        [0.5, -1, 1, 0, 0.7, 0.7, 0],
        [1, -1, 1, 0, 0.7, 0.7, 0],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)"],
    },
    {
      parts: [3, 4],
      origin: "center",
      run: [
        [0, 4, -4, 0, 0.4, 0.4, 0],
        [0.3, 4, -4, 0, 0.4, 0.4, 0],
        [0.3665, 2, -2, 0, 1, 1, 0.8],
        [0.49, -0.6, 0.6, 0, 0.6, 0.6, 0],
        [1, -0.6, 0.6, 0, 0.6, 0.6, 0],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)"],
    },
  ],
  add: [
    [
      "path",
      { d: "M7.6 16.4 4 20", opacity: "0" },
    ],
    [
      "path",
      { d: "M4.6 13.6 2.6 15.6", opacity: "0" },
    ],
    [
      "path",
      { d: "m10.4 19.4-2 2", opacity: "0" },
    ],
  ],
  apart: 3,
});
export { Send as SendIcon };
