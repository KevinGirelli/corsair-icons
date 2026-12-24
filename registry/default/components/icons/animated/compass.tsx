"use client";
// Generated from icons/motion/compass.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Compass as CompassStatic } from "@/registry/default/components/icons/compass";

export const Compass = /* @__PURE__ */ createAnimatedIcon(CompassStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.17, 0, 0, -56],
        [0.37, 0, 0, 40],
        [0.55, 0, 0, -24],
        [0.71, 0, 0, 12],
        [0.86, 0, 0, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Compass as CompassIcon };
