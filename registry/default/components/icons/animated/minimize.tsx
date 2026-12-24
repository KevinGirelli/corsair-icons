"use client";
// Generated from icons/motion/minimize.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Minimize as MinimizeStatic } from "@/registry/default/components/icons/minimize";

export const Minimize = /* @__PURE__ */ createAnimatedIcon(MinimizeStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.24, -1.8, -1.8],
        [0.44, 2.2, 2.2],
        [0.58, -0.4, -0.4],
        [0.7, 1.1, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.24, 1.8, -1.8],
        [0.44, -2.2, 2.2],
        [0.58, 0.4, -0.4],
        [0.7, -1.1, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.24, -1.8, 1.8],
        [0.44, 2.2, -2.2],
        [0.58, -0.4, 0.4],
        [0.7, 1.1, -1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.24, 1.8, 1.8],
        [0.44, -2.2, -2.2],
        [0.58, 0.4, 0.4],
        [0.7, -1.1, -1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
  ],
});
export { Minimize as MinimizeIcon };
