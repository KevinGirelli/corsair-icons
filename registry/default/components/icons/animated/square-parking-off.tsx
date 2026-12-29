"use client";
// Generated from icons/motion/square-parking-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareParkingOff as SquareParkingOffStatic } from "@/registry/default/components/icons/square-parking-off";

export const SquareParkingOff = /* @__PURE__ */ createAnimatedIcon(SquareParkingOffStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.08, 0, 0, 0, 1.05],
        [0.17, 0, 0, 0, 0.99],
        [0.28, 0, 0, 0, 1.07],
        [0.41],
        [0.61, 1.7, 0, -3],
        [0.8, -0.3, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.7],
    },
    {
      parts: [3, 4],
      origin: [12, 12],
      run: [
        [0],
        [0.09, 0, 0, 0, 0.95],
        [0.18, 0, 0, 0, 1.04],
        [0.3, 0, 0, 0, 0.92],
        [0.44],
        [0.61, -0.3, 0, 0, 0.96],
        [0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.7],
    },
  ],
});
export { SquareParkingOff as SquareParkingOffIcon };
