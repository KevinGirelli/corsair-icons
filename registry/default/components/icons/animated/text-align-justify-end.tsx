"use client";
// Generated from icons/motion/text-align-justify-end.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TextAlignJustifyEnd as TextAlignJustifyEndStatic } from "@/registry/default/components/icons/text-align-justify-end";

export const TextAlignJustifyEnd = /* @__PURE__ */ createAnimatedIcon(TextAlignJustifyEndStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [21, 19],
      run: [
        [0],
        [0.24, 0, 0, 20],
        [0.42, 0, 0, 20],
        [0.56, 0, 0, -3],
        [0.68, 0, 0, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.7],
    },
    {
      parts: [0, 1],
      run: [
        [0],
        [0.52],
        [0.62, 0, -1.1],
        [0.76, 0, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { TextAlignJustifyEnd as TextAlignJustifyEndIcon };
