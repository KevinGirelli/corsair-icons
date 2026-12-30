"use client";
// Generated from icons/motion/lightbulb-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LightbulbOff as LightbulbOffStatic } from "@/registry/default/components/icons/lightbulb-off";

export const LightbulbOff = /* @__PURE__ */ createAnimatedIcon(LightbulbOffStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.08, 0, 0, 0, 1, 1, 0.4],
        [0.16],
        [0.26, 0, 0, 0, 1, 1, 0.35],
        [0.36, 0, 0, 0, 1, 1, 0.9],
        [0.51, 0, 0, 0, 1.01, 1.01, 0.35],
        [0.7, 0, 0, 0, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.26, 0, 0, 0, 1.01],
        [0.51, 0, 0, 0, 0.92],
        [0.68, 0, 0, 0, 1.03],
        [0.85],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3, 4],
      origin: [15, 20],
      run: [
        [0],
        [0.16, 0, 0, 0, 0.97, 1],
        [0.36, 0, 0, 0, 0.96, 1],
        [0.51, 0, 0, 0, 0.9, 1],
        [0.7, 0, 0, 0, 1.01, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { LightbulbOff as LightbulbOffIcon };
