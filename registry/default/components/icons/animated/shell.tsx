"use client";
// Generated from icons/motion/shell.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Shell as ShellStatic } from "@/registry/default/components/icons/shell";

export const Shell = /* @__PURE__ */ createAnimatedIcon(ShellStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, -6, 0.98],
        [0.28, 0, 0, 2, 1.01],
        [0.43, 0, 0, -9, 0.96],
        [0.58, 0, 0, 3, 1.02],
        [0.77, 0, 0, 11, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.14, 0, 0, -2],
        [0.28, 0, 0, 1.5],
        [0.43, 0, 0.2, -3],
        [0.58, 0, -0.3, 2.5],
        [0.77, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Shell as ShellIcon };
