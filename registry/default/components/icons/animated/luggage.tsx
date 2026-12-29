"use client";
// Generated from icons/motion/luggage.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Luggage as LuggageStatic } from "@/registry/default/components/icons/luggage";

export const Luggage = /* @__PURE__ */ createAnimatedIcon(LuggageStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [12, 22],
      run: [
        [0],
        [0.11, -0.8, 0, -3],
        [0.23, 0.8, 0, 3],
        [0.36, -0.5, 0, -6],
        [0.47, -0.3, 0, -7],
        [0.62, 1.5, 0, 4],
        [0.81, -0.4, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1],
      origin: [12, 18],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1.05],
        [0.24, 0, 0, 0, 1, 0.97],
        [0.37, 0, 0, 0, 1, 1.03],
        [0.48, 0, 0, 0, 1, 0.97],
        [0.61, 0, 0, 0, 1, 1.08],
        [0.8, 0, 0, 0, 1, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [3],
      origin: [16, 20],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.9],
        [0.25],
        [0.38, 0, 0, 0, 0.92],
        [0.52],
        [0.66, 0, 0, 0, 0.93],
        [0.84],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [4],
      origin: [8, 20],
      run: [
        [0],
        [0.16],
        [0.27, 0, 0, 0, 0.9],
        [0.4, 0, 0, 0, 0.97],
        [0.54, 0, 0, 0, 0.92],
        [0.7, 0, 0, 0, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { Luggage as LuggageIcon };
