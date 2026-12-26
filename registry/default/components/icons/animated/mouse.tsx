"use client";
// Generated from icons/motion/mouse.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Mouse as MouseStatic } from "@/registry/default/components/icons/mouse";

export const Mouse = /* @__PURE__ */ createAnimatedIcon(MouseStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 8],
      run: [
        [0],
        [0.07, 0, -0.9],
        [0.14, 0, 1],
        [0.21, 0, -0.9],
        [0.28, 0, 1],
        [0.35, 0, -0.9],
        [0.46],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 20],
      run: [
        [0],
        [0.32],
        [0.44, 0, 1],
        [0.52, 0, -1, -6],
        [0.6, 0, -1.8, 6],
        [0.68, 0, -2, -6],
        [0.78, 0, -1.4, 3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Mouse as MouseIcon };
