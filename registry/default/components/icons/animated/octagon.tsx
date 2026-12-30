"use client";
// Generated from icons/motion/octagon.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Octagon as OctagonStatic } from "@/registry/default/components/icons/octagon";

export const Octagon = /* @__PURE__ */ createAnimatedIcon(OctagonStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.9],
        [0.26, 0, 0, -7],
        [0.39, 0, 0, 7],
        [0.52, 0, 0, -9, 0.96],
        [0.7, 0, 0, 12, 1.08],
        [0.87, 0, 0, -3, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Octagon as OctagonIcon };
