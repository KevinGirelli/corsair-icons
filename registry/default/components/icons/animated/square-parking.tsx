"use client";
// Generated from icons/motion/square-parking.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareParking as SquareParkingStatic } from "@/registry/default/components/icons/square-parking";

export const SquareParking = /* @__PURE__ */ createAnimatedIcon(SquareParkingStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [11.5, 12],
      run: [
        [0],
        [0.11, -1, 0, -6],
        [0.23, 1, 0, 6],
        [0.36, 0, 0, 0, 1.05],
        [0.46, 0, 0, 0, 0.95],
        [0.6, 0, 0, -4, 1.05],
        [0.78, 0, 0, 2, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.12, -0.8, 0, -2],
        [0.24, 0.8, 0, 2],
        [0.47],
        [0.62, 0, -1.2, -3],
        [0.8, 0, 0.3, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { SquareParking as SquareParkingIcon };
