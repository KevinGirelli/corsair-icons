"use client";
// Generated from icons/motion/text-cursor.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TextCursor as TextCursorStatic } from "@/registry/default/components/icons/text-cursor";

export const TextCursor = /* @__PURE__ */ createAnimatedIcon(TextCursorStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      run: [
        [0],
        [0.08, 0, 0, 0, 1, 1, 0],
        [0.15, -2.6, 0, 0, 1, 1, 0],
        [0.22, -2.6],
        [0.42, -2.6, 0, 0, 1, 1, 0],
        [0.49, 2.6, 0, 0, 1, 1, 0],
        [0.56, 2.6],
        [1],
      ],
      easing: ["steps(1, end)", "steps(1, end)", "steps(1, end)", "steps(1, end)", "steps(1, end)", "steps(1, end)", 0.7],
    },
  ],
});
export { TextCursor as TextCursorIcon };
