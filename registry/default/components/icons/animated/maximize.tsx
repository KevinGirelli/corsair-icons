"use client";
// Generated from icons/motion/maximize.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Maximize as MaximizeStatic } from "@/registry/default/components/icons/maximize";

export const Maximize = /* @__PURE__ */ createAnimatedIcon(MaximizeStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.24, 1.8, 1.8],
        [0.5, -2.4, -2.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.24, -1.8, -1.8],
        [0.5, 2.4, 2.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.24, -1.8, 1.8],
        [0.5, 2.4, -2.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.24, 1.8, -1.8],
        [0.5, -2.4, 2.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Maximize as MaximizeIcon };
