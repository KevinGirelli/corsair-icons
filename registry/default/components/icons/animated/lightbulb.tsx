"use client";
// Generated from icons/motion/lightbulb.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Lightbulb as LightbulbStatic } from "@/registry/default/components/icons/lightbulb";

export const Lightbulb = /* @__PURE__ */ createAnimatedIcon(LightbulbStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 14],
      run: [
        [0],
        [0.1, 0, 0, 0, 1.06],
        [0.2, 0, 0, 0, 0.95],
        [0.31, 0, 0, 0, 1.03],
        [0.41, 0, 0, 0, 0.93],
        [0.52, 0, 0, 0, 0.9],
        [0.67, 0, 0, 4, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1, 2],
      origin: [12, 20],
      run: [
        [0],
        [0.2, 0, 0, 3],
        [0.31, 0, 0, -2],
        [0.52, 0, 0, 0, 0.92, 1],
        [0.68, 0, 0, -4],
        [0.85, 0, 0, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Lightbulb as LightbulbIcon };
