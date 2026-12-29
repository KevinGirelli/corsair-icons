"use client";
// Generated from icons/motion/shirt.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Shirt as ShirtStatic } from "@/registry/default/components/icons/shirt";

export const Shirt = /* @__PURE__ */ createAnimatedIcon(ShirtStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, 8],
        [0.25, 0, 0, -8],
        [0.4, 0, 0, 0, 0.94, 1.07],
        [0.54, 0, 0, 0, 1.07, 0.94],
        [0.7, 0, 0, 0, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { Shirt as ShirtIcon };
