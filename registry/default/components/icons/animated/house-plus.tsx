"use client";
// Generated from icons/motion/house-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { HousePlus as HousePlusStatic } from "@/registry/default/components/icons/house-plus";

export const HousePlus = /* @__PURE__ */ createAnimatedIcon(HousePlusStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      origin: [18, 18],
      run: [
        [0],
        [0.2, 1.7, 1.7, 0, 0.8],
        [0.42, -0.8, -0.8, 0, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0, 1],
      origin: [3, 21],
      run: [
        [0],
        [0.26],
        [0.46, -0.8, 0, -6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { HousePlus as HousePlusIcon };
