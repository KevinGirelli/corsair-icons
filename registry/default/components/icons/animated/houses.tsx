"use client";
// Generated from icons/motion/houses.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Houses as HousesStatic } from "@/registry/default/components/icons/houses";

export const Houses = /* @__PURE__ */ createAnimatedIcon(HousesStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [20, 17],
      run: [
        [0],
        [0.2, 0, -1.4, 0, 1, 1.08],
        [0.5, 0, -1.4, 0, 1, 1.08],
        [0.68, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
    {
      parts: [1, 2],
      origin: [9, 21],
      run: [
        [0],
        [0.3],
        [0.5, 0, 0, 0, 0.98, 1.09],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Houses as HousesIcon };
