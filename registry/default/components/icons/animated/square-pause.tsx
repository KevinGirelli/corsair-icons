"use client";
// Generated from icons/motion/square-pause.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquarePause as SquarePauseStatic } from "@/registry/default/components/icons/square-pause";

export const SquarePause = /* @__PURE__ */ createAnimatedIcon(SquarePauseStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.16, 0, 2.4],
        [0.32, 0, -0.5],
        [0.44],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.3],
        [0.46, 0, 2.4],
        [0.62, 0, -0.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.18, 0, 0, -6.5],
        [0.32, 0, 0, -1],
        [0.48, 0, 0, 6.5],
        [0.66, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { SquarePause as SquarePauseIcon };
