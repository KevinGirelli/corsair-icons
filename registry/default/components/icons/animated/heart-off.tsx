"use client";
// Generated from icons/motion/heart-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { HeartOff as HeartOffStatic } from "@/registry/default/components/icons/heart-off";

export const HeartOff = /* @__PURE__ */ createAnimatedIcon(HeartOffStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, -4],
        [0.27, 0, 0, 2],
        [0.41, 0, 0, -6, 0.97],
        [0.56, 0, 0, -5],
        [0.76, 0, 0, 5, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [17, 8],
      run: [
        [0],
        [0.14, 0.3, -0.3],
        [0.27],
        [0.41, 0.5, -0.5],
        [0.56, 0.4, -0.4],
        [0.76, 0.8, -0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [9, 14],
      run: [
        [0],
        [0.14, 0, 0, 1.5],
        [0.27],
        [0.41, 0, 0, 2],
        [0.56, 0, 0, 0, 0.96],
        [0.76, 0, 0, 0, 0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { HeartOff as HeartOffIcon };
