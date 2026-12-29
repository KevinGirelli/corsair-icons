"use client";
// Generated from icons/motion/plane.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Plane as PlaneStatic } from "@/registry/default/components/icons/plane";

export const Plane = /* @__PURE__ */ createAnimatedIcon(PlaneStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.09, 0, 0.9, 3],
        [0.19, 0, -0.4, -1],
        [0.32, 0, 1.5, 7],
        [0.45, -0.4, -0.7, -6],
        [0.63, 0.9, -1, 2],
        [0.82, -0.3, 0.3, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
  ],
});
export { Plane as PlaneIcon };
