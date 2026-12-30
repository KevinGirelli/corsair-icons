"use client";
// Generated from icons/motion/broom.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Broom as BroomStatic } from "@/registry/default/components/icons/broom";

export const Broom = /* @__PURE__ */ createAnimatedIcon(BroomStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      origin: [22, 2],
      run: [
        [0],
        [0.12, 0, 0, 5],
        [0.23, 0, 0, -4],
        [0.35, 0, 0, 5],
        [0.49, 0, 0, 6],
        [0.63, 0, 0, -7],
        [0.82, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1, 2, 3],
      origin: [13.5, 10.5],
      run: [
        [0],
        [0.12, 0, 0, -8],
        [0.23, 0, 0, 9],
        [0.35, 0, 0, -8],
        [0.49, 0, 0, -13],
        [0.64, 0, 0, 15],
        [0.82, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Broom as BroomIcon };
