"use client";
// Generated from icons/motion/route.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Route as RouteStatic } from "@/registry/default/components/icons/route";

export const Route = /* @__PURE__ */ createAnimatedIcon(RouteStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.11, 0, 0, 3],
        [0.22, 0, 0, -2],
        [0.34, 0, 0, -4],
        [0.48, 0, 0.4, -3],
        [0.64, 0, -0.4, 6],
        [0.82, 0, 0, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [2],
      origin: [15, 5],
      run: [
        [0],
        [0.11, 0, 0, 8, 1.1],
        [0.22, 0, 0, 0, 0.92],
        [0.34, 0, 0, -8, 1.1],
        [0.5, 0, 0, 0, 0.9],
        [0.66, 0, 0, 8, 1.1],
        [0.83, 0, 0, 0, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0],
      origin: [9, 19],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.93],
        [0.25, 0, 0, -8, 1.1],
        [0.37, 0, 0, 0, 0.93],
        [0.52, 0, 0, 0, 0.9],
        [0.69, 0, 0, 8, 1.1],
        [0.85, 0, 0, 0, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { Route as RouteIcon };
