"use client";
// Generated from icons/motion/route-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { RouteOff as RouteOffStatic } from "@/registry/default/components/icons/route-off";

export const RouteOff = /* @__PURE__ */ createAnimatedIcon(RouteOffStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.1, 1.2],
        [0.21, -0.4],
        [0.33, 1, -1, -2],
        [0.46, -0.4, 0.3],
        [0.58, 0, 1.3, 2],
        [0.76, 0, -0.8, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [6],
      origin: [15, 5],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.93],
        [0.34, 0, 0, -8, 1.1],
        [0.46, 0, 0, 0, 0.95],
        [0.63, 0, 0, 8, 0.92],
        [0.82, 0, 0, 0, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
    {
      parts: [0],
      origin: [9, 19],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.08],
        [0.24, 0, 0, 0, 0.94],
        [0.44, 0, 0, 0, 0.95],
        [0.57, 0, 0, 8, 1.1],
        [0.78, 0, 0, 0, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
  ],
});
export { RouteOff as RouteOffIcon };
