"use client";
// Generated from icons/motion/circle-parking.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleParking as CircleParkingStatic } from "@/registry/default/components/icons/circle-parking";

export const CircleParking = /* @__PURE__ */ createAnimatedIcon(CircleParkingStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [11, 12],
      run: [
        [0],
        [0.09, 0, 0.4],
        [0.18, 0, -0.2],
        [0.28, 0, 0.6],
        [0.37, 0, 0.3],
        [0.47, 0, 0.7],
        [0.63, 0, -0.4, -7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.1, 0, 0.7],
        [0.19, 0, 0.4],
        [0.29, 0, 1.2],
        [0.38, 0, 1],
        [0.48, 0, 1.7],
        [0.66, 0, -0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { CircleParking as CircleParkingIcon };
