"use client";
// Generated from icons/motion/umbrella-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UmbrellaOff as UmbrellaOffStatic } from "@/registry/default/components/icons/umbrella-off";

export const UmbrellaOff = /* @__PURE__ */ createAnimatedIcon(UmbrellaOffStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [12, 12],
      run: [
        [0],
        [0.1, 0, 0, -2],
        [0.2, 0, 0, 3],
        [0.3, 0, 0, -3],
        [0.41, 0, 0, 4, 0.98],
        [0.62, 0, 0, -6, 0.92],
        [0.82, 0, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0],
      origin: [12, 13],
      run: [
        [0],
        [0.1, 0, 0, 5],
        [0.2, 0, 0, -4],
        [0.3, 0, 0, 7],
        [0.41, 0, 0, -4],
        [0.62, 0, 0, 12],
        [0.82, 0, 0, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [2, 1],
      origin: [12, 13],
      run: [
        [0],
        [0.2, 0.2, -0.4],
        [0.41, 0.3, -0.6],
        [0.62, 0.7, -1.1],
        [0.82, 0, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { UmbrellaOff as UmbrellaOffIcon };
