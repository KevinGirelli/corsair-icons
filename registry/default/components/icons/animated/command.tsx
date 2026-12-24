"use client";
// Generated from icons/motion/command.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Command as CommandStatic } from "@/registry/default/components/icons/command";

export const Command = /* @__PURE__ */ createAnimatedIcon(CommandStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [9, 9],
      run: [
        [0],
        [0.18, 0, 0, 0, 0.88],
        [0.24, 0, 0, 0, 0.88],
        [0.46, 0, 0, 0, 1.18],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [4],
      origin: [15, 9],
      run: [
        [0],
        [0.18, 0, 0, 0, 0.88],
        [0.33, 0, 0, 0, 0.88],
        [0.55, 0, 0, 0, 1.18],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [1],
      origin: [15, 15],
      run: [
        [0],
        [0.18, 0, 0, 0, 0.88],
        [0.42, 0, 0, 0, 0.88],
        [0.64, 0, 0, 0, 1.18],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      origin: [9, 15],
      run: [
        [0],
        [0.18, 0, 0, 0, 0.88],
        [0.51, 0, 0, 0, 0.88],
        [0.73, 0, 0, 0, 1.18],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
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
      { d: "M15 12v6a3 3 0 1 0 3-3h-6", opacity: "0" },
    ],
    [
      "path",
      { d: "M12 15H6a3 3 0 1 0 3 3v-6", opacity: "0" },
    ],
    [
      "path",
      { d: "M9 12V6a3 3 0 1 0-3 3h6", opacity: "0" },
    ],
    [
      "path",
      { d: "M12 9h6a3 3 0 1 0-3-3v6", opacity: "0" },
    ],
  ],
});
export { Command as CommandIcon };
