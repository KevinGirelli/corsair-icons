"use client";
// Generated from icons/motion/move-3d.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Move3d as Move3dStatic } from "@/registry/default/components/icons/move-3d";

export const Move3d = /* @__PURE__ */ createAnimatedIcon(Move3dStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      run: [
        [0],
        [0.06],
        [0.26, 2.3],
        [0.32, 2.3],
        [0.5, 2.3, -2.3],
        [0.58, 2.3, -2.3],
        [0.78, -0.4, 0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.2, 2.9],
        [0.32, 2.3],
        [0.5, 2.3, -2.3],
        [0.58, 2.3, -2.3],
        [0.78, -0.4, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.06],
        [0.26, 2.3],
        [0.46, 2.3, -2.9],
        [0.58, 2.3, -2.3],
        [0.78, -0.4, 0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { Move3d as Move3dIcon };
