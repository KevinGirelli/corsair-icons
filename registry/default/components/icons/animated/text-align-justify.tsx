"use client";
// Generated from icons/motion/text-align-justify.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TextAlignJustify as TextAlignJustifyStatic } from "@/registry/default/components/icons/text-align-justify";

export const TextAlignJustify = /* @__PURE__ */ createAnimatedIcon(TextAlignJustifyStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.16, 1.9],
        [0.3, 1.9],
        [0.44, 0, -1.7],
        [0.56, 0, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.16, -1.9],
        [0.3, -1.9],
        [0.44, 0, -1.7],
        [0.57, 0, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.16, 0.9],
        [0.3, 0.9],
        [0.44, 0, -1.7],
        [0.58, 0, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
  ],
});
export { TextAlignJustify as TextAlignJustifyIcon };
