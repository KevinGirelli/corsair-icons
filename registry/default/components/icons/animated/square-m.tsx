"use client";
// Generated from icons/motion/square-m.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareM as SquareMStatic } from "@/registry/default/components/icons/square-m";

export const SquareM = /* @__PURE__ */ createAnimatedIcon(SquareMStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 16],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.92, 1.03],
        [0.26, 0, 0, 0, 1.03, 0.87],
        [0.39, 0, 0, 0, 0.92, 1.03],
        [0.52, 0, 0, 0, 1.02, 0.85],
        [0.7, 0, 0, -4, 0.92, 0.95],
        [0.87, 0, 0, 0, 1.02, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.98],
        [0.52, 0, 0, 0, 1.02],
        [0.7, 0, 0, 5, 0.92],
        [0.87, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.26, 0, 0.3],
        [0.39, 0, -0.6],
        [0.52, 0, 0.4],
        [0.7, 0, -1.4],
        [0.87],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
  ],
});
export { SquareM as SquareMIcon };
