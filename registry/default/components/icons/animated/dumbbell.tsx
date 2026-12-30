"use client";
// Generated from icons/motion/dumbbell.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Dumbbell as DumbbellStatic } from "@/registry/default/components/icons/dumbbell";

export const Dumbbell = /* @__PURE__ */ createAnimatedIcon(DumbbellStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3, 4],
      origin: [12, 12],
      run: [
        [0],
        [0.09, 0, 0, -9],
        [0.18, 0, 0, 3],
        [0.28, 0, 0, -10],
        [0.38, 0, 0, 2],
        [0.54, 0, 0, -5],
        [0.8, 0, 0, 7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.09, 0, -1.4],
        [0.18, 0, 0.4],
        [0.28, 0, -1.4],
        [0.38, 0, 0.3],
        [0.54, 0, -0.7],
        [0.8, 0, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Dumbbell as DumbbellIcon };
