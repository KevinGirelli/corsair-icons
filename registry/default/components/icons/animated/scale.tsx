"use client";
// Generated from icons/motion/scale.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Scale as ScaleStatic } from "@/registry/default/components/icons/scale";

export const Scale = /* @__PURE__ */ createAnimatedIcon(ScaleStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 5],
      run: [
        [0],
        [0.2, 0, 0, 8],
        [0.46, 0, 0, -6],
        [0.7, 0, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [19, 7],
      run: [
        [0],
        [0.2, -0.346, 0.955, -6.4],
        [0.46, 0.171, -0.743, 4.8],
        [0.7, -0.157, 0.483, -3.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [5, 7],
      run: [
        [0],
        [0.2, -0.21, -0.994, -6.4],
        [0.46, 0.247, 0.721, 4.8],
        [0.7, -0.122, -0.493, -3.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { Scale as ScaleIcon };
