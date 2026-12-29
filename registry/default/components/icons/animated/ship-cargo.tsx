"use client";
// Generated from icons/motion/ship-cargo.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ShipCargo as ShipCargoStatic } from "@/registry/default/components/icons/ship-cargo";

export const ShipCargo = /* @__PURE__ */ createAnimatedIcon(ShipCargoStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [12, 20],
      run: [
        [0],
        [0.13, 0, -0.3, -4],
        [0.27, 0, 0, 4],
        [0.43, 0, -0.5, -6.5],
        [0.59, 0, 0, 5],
        [0.77, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
    {
      parts: [0, 1, 2, 3],
      origin: [12, 19],
      run: [
        [0],
        [0.16, -0.7, 0, -2],
        [0.3, 0.8, 0, 2],
        [0.46, -1.1, 0, -3],
        [0.62, 0.9, 0, 2],
        [0.79, -0.3, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
    {
      parts: [4],
      origin: [12, 20],
      run: [
        [0],
        [0.13, 0.7],
        [0.28, -0.7],
        [0.44, 1],
        [0.61, -0.8],
        [0.8, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
  ],
});
export { ShipCargo as ShipCargoIcon };
