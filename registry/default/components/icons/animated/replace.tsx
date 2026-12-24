"use client";
// Generated from icons/motion/replace.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Replace as ReplaceStatic } from "@/registry/default/components/icons/replace";

export const Replace = /* @__PURE__ */ createAnimatedIcon(ReplaceStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3],
      origin: [17.5, 6.5],
      run: [
        [0],
        [0.168, 0, 0, 0, 0.74],
        [0.378, 0, 0, 0, 1.14],
        [0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [4, 5],
      run: [
        [0],
        [0.08],
        [0.2828, 0, -1.4],
        [0.4856, 0, 1.3],
        [0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [6],
      origin: [6.5, 17.5],
      run: [
        [0],
        [0.2],
        [0.4, 0, 0, 0, 0.5, 0.5, 0],
        [0.46, 0, 0, 0, 0.5, 0.5, 0],
        [0.68, 0, 0, 0, 1.12],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.55, 0, 0.9, 0.5)", "steps(1, end)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Replace as ReplaceIcon };
