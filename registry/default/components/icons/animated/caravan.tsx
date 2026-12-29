"use client";
// Generated from icons/motion/caravan.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Caravan as CaravanStatic } from "@/registry/default/components/icons/caravan";

export const Caravan = /* @__PURE__ */ createAnimatedIcon(CaravanStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [8, 19],
      run: [
        [0],
        [0.09, 0, -0.8, -1],
        [0.18, 0, 0.4, 1],
        [0.28, 0, -1, -2],
        [0.4, 0, 0.6, 1.5],
        [0.56, 0, -1.8, -4],
        [0.73, 0, 0.5, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [3],
      origin: [8, 21],
      run: [
        [0],
        [0.18, 0, 0, 0, 1.03, 0.92],
        [0.28, 0, 0, 0, 0.98, 1.03],
        [0.4, 0, 0, 0, 1.03, 0.9],
        [0.58, 0, -0.6, 0, 0.97, 1.04],
        [0.73, 0, 0, 0, 1.03, 0.94],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.2, 0.4],
        [0.42, 0.6],
        [0.6, 1.5],
        [0.8, -0.5, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { Caravan as CaravanIcon };
