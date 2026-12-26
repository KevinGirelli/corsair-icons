"use client";
// Generated from icons/motion/mouse-right.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MouseRight as MouseRightStatic } from "@/registry/default/components/icons/mouse-right";

export const MouseRight = /* @__PURE__ */ createAnimatedIcon(MouseRightStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [17, 4],
      run: [
        [0],
        [0.1, 0, 0, 0, 0.8],
        [0.2, 0, 0, 0, 1.12],
        [0.32, 0, 0, 0, 0.8],
        [0.44, 0, 0, 0, 1.15],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.1, 0, 0, -3],
        [0.22, 0, 0, 4],
        [0.32, 0, 0, -3],
        [0.5, 0, 0, 8],
        [0.6, 0, 0, 5],
        [0.7, 0, 0, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { MouseRight as MouseRightIcon };
