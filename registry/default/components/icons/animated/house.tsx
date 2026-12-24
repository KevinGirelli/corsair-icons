"use client";
// Generated from icons/motion/house.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { House as HouseStatic } from "@/registry/default/components/icons/house";

export const House = /* @__PURE__ */ createAnimatedIcon(HouseStatic, {
  duration: 450,
  easing: "ease-in-out",
  cycle: 1350,
  tracks: [
    {
      parts: [0],
      origin: [9, 16],
      run: [
        [0],
        [0.45, 0, 0, 0, 0.4, 1],
        [1],
      ],
    },
  ],
  still: ["filled"],
});
export { House as HouseIcon };
