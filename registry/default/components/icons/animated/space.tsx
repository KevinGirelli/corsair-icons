"use client";
// Generated from icons/motion/space.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Space as SpaceStatic } from "@/registry/default/components/icons/space";

export const Space = /* @__PURE__ */ createAnimatedIcon(SpaceStatic, {
  duration: 550,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1650,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 19],
      run: [
        [0],
        [0.2, 0, 2.6, 0, 0.94, 0.9],
        [0.36, 0, 2.6, 0, 0.94, 0.9],
        [0.56, 0, -1.8, 0, 1.05, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Space as SpaceIcon };
