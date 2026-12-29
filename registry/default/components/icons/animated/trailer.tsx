"use client";
// Generated from icons/motion/trailer.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Trailer as TrailerStatic } from "@/registry/default/components/icons/trailer";

export const Trailer = /* @__PURE__ */ createAnimatedIcon(TrailerStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [8, 19],
      run: [
        [0],
        [0.12, 0, 0, 4],
        [0.22, 0, 0, -1],
        [0.35, 0, 0, -5],
        [0.46, 0, 0, 1],
        [0.64, 2.3, 0, -2],
        [0.82, -0.6, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0, 1, 4],
      origin: [10, 11],
      run: [
        [0],
        [0.12, 0.3, 0, 6],
        [0.23, 0, 0, -5],
        [0.35, -0.3, 0, -8],
        [0.47, 0, 0, 4],
        [0.58, -0.3, 0, -7],
        [0.76, 0.3, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { Trailer as TrailerIcon };
