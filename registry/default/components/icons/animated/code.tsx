"use client";
// Generated from icons/motion/code.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Code as CodeStatic } from "@/registry/default/components/icons/code";

export const Code = /* @__PURE__ */ createAnimatedIcon(CodeStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [16, 12],
      run: [
        [0],
        [0.13, 1.5, 0, 7],
        [0.26, -1.5, 0, -7],
        [0.38, 1, 0, 5],
        [0.5, -1.1, 0, 0, 0.95, 1.06],
        [0.65, 1.9, 0, 0, 1.06, 0.92],
        [0.8, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1],
      origin: [8, 12],
      run: [
        [0],
        [0.13, 1.5, 0, 7],
        [0.26, -1.5, 0, -7],
        [0.38, 1, 0, 5],
        [0.5, 1.1, 0, 0, 0.95, 1.06],
        [0.65, -1.9, 0, 0, 1.06, 0.92],
        [0.8, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { Code as CodeIcon };
