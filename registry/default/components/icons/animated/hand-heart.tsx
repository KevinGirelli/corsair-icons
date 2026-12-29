"use client";
// Generated from icons/motion/hand-heart.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { HandHeart as HandHeartStatic } from "@/registry/default/components/icons/hand-heart";

export const HandHeart = /* @__PURE__ */ createAnimatedIcon(HandHeartStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [17, 12.7],
      run: [
        [0],
        [0.1, 0, -0.3, 0, 1.08, 0.94],
        [0.21, 0, -0.6, 0, 0.92, 1.05],
        [0.32, 0, -0.6, 0, 1.08, 0.94],
        [0.43, 0, -1.1, 0, 0.92, 1.05],
        [0.55, 0, -1.1, 0, 1.08, 0.95],
        [0.69, 0, 1, 0, 1.03, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0, 2, 3],
      run: [
        [0],
        [0.55],
        [0.69, 0, 1.1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
  ],
});
export { HandHeart as HandHeartIcon };
