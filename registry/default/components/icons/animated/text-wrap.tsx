"use client";
// Generated from icons/motion/text-wrap.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TextWrap as TextWrapStatic } from "@/registry/default/components/icons/text-wrap";

export const TextWrap = /* @__PURE__ */ createAnimatedIcon(TextWrapStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [3],
      run: [
        [0],
        [0.2, 1.7],
        [0.32, 1.4],
        [0.5, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [0, 1],
      run: [
        [0],
        [0.24, 1.8],
        [0.34, 1.8],
        [0.5, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      origin: [9, 19],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.2, 1, 0],
        [0.42, 0, 0, 0, 0.2, 1, 0],
        [0.44, 0, 0, 0, 0.2, 1],
        [0.62, 0, 0, 0, 1.05, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "steps(1, end)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { TextWrap as TextWrapIcon };
