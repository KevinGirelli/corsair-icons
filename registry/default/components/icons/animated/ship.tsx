"use client";
// Generated from icons/motion/ship.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Ship as ShipStatic } from "@/registry/default/components/icons/ship";

export const Ship = /* @__PURE__ */ createAnimatedIcon(ShipStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3],
      origin: [12, 20],
      run: [
        [0],
        [0.2, 0, -1, -6],
        [0.44, 0, 0.7, 5.5],
        [0.66, 0, -0.5, -3.5],
        [0.85, 0, 0.2, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0],
      origin: [12, 20],
      run: [
        [0],
        [0.25, 0, -1, -8],
        [0.49, 0, 0.7, 7.5],
        [0.71, 0, -0.5, -5],
        [0.89, 0, 0.2, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [4],
      run: [
        [0],
        [0.2, 1.7],
        [0.44, -1.7],
        [0.66, 1.1],
        [0.85, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Ship as ShipIcon };
