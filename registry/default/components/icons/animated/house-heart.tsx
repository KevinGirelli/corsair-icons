"use client";
// Generated from icons/motion/house-heart.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { HouseHeart as HouseHeartStatic } from "@/registry/default/components/icons/house-heart";

export const HouseHeart = /* @__PURE__ */ createAnimatedIcon(HouseHeartStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 16.9],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.12],
        [0.26, 0, 0, 0, 0.92],
        [0.44, 0, 0, 0, 1.26],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 21],
      run: [
        [0],
        [0.32],
        [0.5, 0, 0, 0, 1.03, 1.09],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { HouseHeart as HouseHeartIcon };
