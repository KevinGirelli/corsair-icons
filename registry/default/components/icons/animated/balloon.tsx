"use client";
// Generated from icons/motion/balloon.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Balloon as BalloonStatic } from "@/registry/default/components/icons/balloon";

export const Balloon = /* @__PURE__ */ createAnimatedIcon(BalloonStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.91, 1.08],
        [0.26, 0, 0, 0, 1.13, 0.98],
        [0.41, 0, 0, 0, 0.93, 1.11],
        [0.55, 0, 0, 0, 1.13, 0.98],
        [0.75, 0, 0, 0, 0.93, 1.11],
        [0.89, 0, 0, 0, 1.05, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "linear", "linear", "linear", "linear", "linear", 0.5],
    },
    {
      parts: [1, 2],
      origin: [12, 16],
      run: [
        [0],
        [0.13, 0, -0.48, 5],
        [0.26, 0, 0.12, -6],
        [0.41, 0, -0.66, 4],
        [0.55, 0, 0.12, -7],
        [0.75, 0, -0.66, 7],
        [0.89, 0, 0.06, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "linear", "linear", "linear", "linear", "linear", 0.5],
    },
  ],
});
export { Balloon as BalloonIcon };
