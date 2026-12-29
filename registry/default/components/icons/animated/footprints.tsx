"use client";
// Generated from icons/motion/footprints.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Footprints as FootprintsStatic } from "@/registry/default/components/icons/footprints";

export const Footprints = /* @__PURE__ */ createAnimatedIcon(FootprintsStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 3],
      origin: [6, 18],
      run: [
        [0],
        [0.12, 0, -1.6, -5],
        [0.24, 0, 0.4],
        [0.38, 0, -1.9, -6],
        [0.48, 0, 0.4],
        [0.58, 0, -1.9],
        [0.7, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1, 2],
      origin: [18, 22],
      run: [
        [0],
        [0.12, 0, 0.4],
        [0.26, 0, -1.6, 5],
        [0.36, 0, 0.4],
        [0.49, 0, -1.9, 6],
        [0.6, 0, 0.4],
        [0.72, 0, -1.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Footprints as FootprintsIcon };
