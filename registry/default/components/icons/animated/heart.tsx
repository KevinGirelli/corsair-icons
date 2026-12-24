"use client";
// Generated from icons/motion/heart.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Heart as HeartStatic } from "@/registry/default/components/icons/heart";

export const Heart = /* @__PURE__ */ createAnimatedIcon(HeartStatic, {
  duration: 350,
  easing: "ease-in-out",
  cycle: 1050,
  tracks: [
    {
      run: [
        [0],
        [0.4, 0, 0, 0, 1.15],
        [1],
      ],
    },
  ],
});
export { Heart as HeartIcon };
