"use client";
// Generated from icons/motion/text-cursor-input.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TextCursorInput as TextCursorInputStatic } from "@/registry/default/components/icons/text-cursor-input";

export const TextCursorInput = /* @__PURE__ */ createAnimatedIcon(TextCursorInputStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.16, 0.6],
        [0.26, 0.3],
        [0.4, 0.9],
        [0.56, -1.5],
        [0.74, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.16, -0.6],
        [0.26, -0.3],
        [0.4, -0.9],
        [0.56, 1.5],
        [0.74, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0, 3, 4],
      origin: [9, 12],
      run: [
        [0],
        [0.16, 0, 0, 0, 0.95, 1.05],
        [0.26, 0, 0, 0, 0.97, 1.03],
        [0.4, 0, 0, 0, 0.88, 1.1],
        [0.56, 0, 0, 0, 1.1, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { TextCursorInput as TextCursorInputIcon };
