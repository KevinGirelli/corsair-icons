"use client";
// Generated from icons/motion/park.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Park as ParkStatic } from "@/registry/default/components/icons/park";

export const Park = /* @__PURE__ */ createAnimatedIcon(ParkStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [7],
      origin: [19, 6],
      run: [
        [0],
        [0.14, 0.2, -0.8],
        [0.27, 0, 0.4],
        [0.41, -0.3, -1.2],
        [0.54, 0, 0.6],
        [0.74, 0.4, -2],
        [0.88, 0, -0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1],
      origin: [8, 17],
      run: [
        [0],
        [0.14, 0, 0, 2],
        [0.27, 0, 0, -2],
        [0.41, 0, 0, 4],
        [0.54, 0, 0, -3],
        [0.74, 0, 0, 6],
        [0.88, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Park as ParkIcon };
