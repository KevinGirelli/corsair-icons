"use client";
// Generated from icons/motion/circle.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Circle as CircleStatic } from "@/registry/default/components/icons/circle";

export const Circle = /* @__PURE__ */ createAnimatedIcon(CircleStatic, {
  duration: 300,
  easing: "ease-out",
  cycle: 900,
  tracks: [
    {
      run: [
        [0],
        [0.35, 0, 0, 0, 0.85],
        [0.7, 0, 0, 0, 1.05],
        [1],
      ],
    },
  ],
});
export { Circle as CircleIcon };
