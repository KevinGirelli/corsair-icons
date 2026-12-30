"use client";
// Generated from icons/motion/radius.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Radius as RadiusStatic } from "@/registry/default/components/icons/radius";

export const Radius = /* @__PURE__ */ createAnimatedIcon(RadiusStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.16, 0, 0, -22],
        [0.32, 0, 0, 14],
        [0.48, 0, 0, -40],
        [0.62, 0, 0, -34],
        [0.8, 0, 0, 12],
        [0.92, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [3],
      origin: [12, 12],
      run: [
        [0],
        [0.16, 0, 0, 0, 0.88],
        [0.32, 0, 0, 0, 1.03],
        [0.48, 0, 0, 0, 0.86],
        [0.62, 0, 0, 0, 0.95],
        [0.8, 0, 0, 0, 1.04],
        [0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.48, 0, 0, -2],
        [0.62, 0, -1.1],
        [0.8, 0, 0, 0, 1.04, 0.93],
        [0.92, 0, 0, 0, 0.99, 1.01],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
  ],
});
export { Radius as RadiusIcon };
