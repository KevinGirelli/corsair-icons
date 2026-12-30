"use client";
// Generated from icons/motion/lamp.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Lamp as LampStatic } from "@/registry/default/components/icons/lamp";

export const Lamp = /* @__PURE__ */ createAnimatedIcon(LampStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.1, 0, 0, 7],
        [0.2, 0, 0, -9],
        [0.31, 0, 0, 8],
        [0.42, 0, 0, -2],
        [0.51, 0, 0, 3],
        [0.67, 0, -0.9, -14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.11, 0, 0, -1],
        [0.21, 0, 0, 1.5],
        [0.32, 0, 0, -1.5],
        [0.5],
        [0.67, 0, -1, 3],
        [0.85, 0, 0, -0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Lamp as LampIcon };
