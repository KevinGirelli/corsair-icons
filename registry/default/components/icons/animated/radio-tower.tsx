"use client";
// Generated from icons/motion/radio-tower.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { RadioTower as RadioTowerStatic } from "@/registry/default/components/icons/radio-tower";

export const RadioTower = /* @__PURE__ */ createAnimatedIcon(RadioTowerStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [5],
      origin: [12, 18],
      run: [
        [0],
        [0.24, 0, -3.6, 0, 0.49, 1],
        [0.5, 0, -3.6, 0, 0.49, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 9],
      run: [
        [0],
        [0.18],
        [0.34, 0, 0, 0, 1.2],
        [0.5, 0, 0, 0, 0.94],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1, 3],
      origin: [12, 9],
      run: [
        [0],
        [0.24],
        [0.42, 0, 0, 0, 1.14],
        [0.6, 0, 0, 0, 0.96],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0, 4],
      origin: [12, 9],
      run: [
        [0],
        [0.34],
        [0.52, 0, 0, 0, 1.1],
        [0.7, 0, 0, 0, 0.97],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { RadioTower as RadioTowerIcon };
