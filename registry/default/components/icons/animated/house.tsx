"use client";
// Generated from icons/motion/house.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { House as HouseStatic } from "@/registry/default/components/icons/house";

export const House = /* @__PURE__ */ createAnimatedIcon(HouseStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.1, 1.5],
        [0.22, -0.3],
        [0.32, 1.5],
        [0.44, -0.3],
        [0.64, 0, 0, 0, 1.02, 1.16],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 21],
      run: [
        [0],
        [0.42, 0, 0, 0, 1.02, 0.96],
        [0.64, 0, 0, 0, 0.98, 1.09],
        [1],
      ],
      easing: ["", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
  still: ["filled"],
  tone: [1],
});
export { House as HouseIcon };
