"use client";
// Generated from icons/motion/house-plug.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { HousePlug as HousePlugStatic } from "@/registry/default/components/icons/house-plug";

export const HousePlug = /* @__PURE__ */ createAnimatedIcon(HousePlugStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.2, 0, 1.5],
        [0.36, 0, -0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0, 1],
      origin: [12, 12],
      run: [
        [0],
        [0.2, 0, 1.5],
        [0.34, 0, -0.6],
        [0.42, 0, -0.6, 0, 1, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [12, 21],
      run: [
        [0],
        [0.36],
        [0.52, 0, 0, 0, 0.98, 1.09],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { HousePlug as HousePlugIcon };
