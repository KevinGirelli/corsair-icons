"use client";
// Generated from icons/motion/strikethrough.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Strikethrough as StrikethroughStatic } from "@/registry/default/components/icons/strikethrough";

export const Strikethrough = /* @__PURE__ */ createAnimatedIcon(StrikethroughStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.1, -2],
        [0.2, 2],
        [0.3, -2],
        [0.4, 2],
        [0.52, -0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.24],
        [0.44, -1.9, -0.5],
        [0.6, -1.9, -0.5],
        [0.78, 0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.24],
        [0.44, 1.9, 0.5],
        [0.6, 1.9, 0.5],
        [0.78, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { Strikethrough as StrikethroughIcon };
