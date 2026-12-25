"use client";
// Generated from icons/motion/radio-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { RadioOff as RadioOffStatic } from "@/registry/default/components/icons/radio-off";

export const RadioOff = /* @__PURE__ */ createAnimatedIcon(RadioOffStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [2, 2],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.1, 0, 0, 0, 0.15, 0.15, 0],
        [0.12, 0, 0, 0, 0.2],
        [0.32],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [2, 4],
      origin: [12, 12],
      run: [
        [0],
        [0.18],
        [0.34, 0, 0, 0, 0.9, 0.9, 0.2],
        [0.68, 0, 0, 0, 0.9, 0.9, 0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1, 5],
      origin: [12, 12],
      run: [
        [0],
        [0.26],
        [0.42, 0, 0, 0, 0.86, 0.86, 0.2],
        [0.62, 0, 0, 0, 0.86, 0.86, 0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.34],
        [0.5, 0, 0, 0, 0.7, 0.7, 0.3],
        [0.58, 0, 0, 0, 0.7, 0.7, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { RadioOff as RadioOffIcon };
