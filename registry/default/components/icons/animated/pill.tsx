"use client";
// Generated from icons/motion/pill.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Pill as PillStatic } from "@/registry/default/components/icons/pill";

export const Pill = /* @__PURE__ */ createAnimatedIcon(PillStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 12],
      run: [
        [0],
        [0.11, 0, 0, 12],
        [0.21, 0, 0, -4],
        [0.33, 0, 0, 16],
        [0.45, 0, 0, -7],
        [0.6, 0, 0, 20, 0.95],
        [0.78, 0, 0, -12, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.11, 0, -0.7],
        [0.21, 0, 0.4],
        [0.33, 0, -1],
        [0.45, 0, 0.5],
        [0.6, 0, -1.4],
        [0.78, -0.5, 0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Pill as PillIcon };
