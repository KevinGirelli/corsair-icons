"use client";
// Generated from icons/motion/circle-parking-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleParkingOff as CircleParkingOffStatic } from "@/registry/default/components/icons/circle-parking-off";

export const CircleParkingOff = /* @__PURE__ */ createAnimatedIcon(CircleParkingOffStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.12, -0.4, 0, -5],
        [0.25, 0.4, 0, 5],
        [0.38, 0, 0, -1],
        [0.54, 0, -1.4, -7],
        [0.66, 0, -0.9, -4],
        [0.82, 0, 0.3, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
    {
      parts: [0, 1, 5],
      origin: [11, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.95],
        [0.27, 0, 0, 0, 1.02],
        [0.4],
        [0.55, 0, 0, 0, 0.92],
        [0.71, 0, 0, 0, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [3],
      origin: [12, 12],
      run: [
        [0],
        [0.4],
        [0.53, 0, 0, 0, 1.08],
        [0.68, 0, 0, 0, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { CircleParkingOff as CircleParkingOffIcon };
