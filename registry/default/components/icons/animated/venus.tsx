"use client";
// Generated from icons/motion/venus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Venus as VenusStatic } from "@/registry/default/components/icons/venus";

export const Venus = /* @__PURE__ */ createAnimatedIcon(VenusStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 22],
      run: [
        [0],
        [0.13],
        [0.27, 0.5, 0, 6],
        [0.42, -0.7, 0, -6],
        [0.57, 0.7, 0, 6],
        [0.71, -0.3, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 15],
      run: [
        [0],
        [0.13, 0, 0, 6],
        [0.27, 1.232, 0.038, -6],
        [0.42, -1.432, 0.038, 6],
        [0.57, 1.432, 0.038, -6],
        [0.71, -0.666, 0.01, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { Venus as VenusIcon };
