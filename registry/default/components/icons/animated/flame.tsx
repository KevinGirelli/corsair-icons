"use client";
// Generated from icons/motion/flame.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Flame as FlameStatic } from "@/registry/default/components/icons/flame";

export const Flame = /* @__PURE__ */ createAnimatedIcon(FlameStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 21.5],
      run: [
        [0],
        [0.1, 0, 0, 2, 0.97, 1.04],
        [0.21, 0, 0, -3, 1.03, 0.95],
        [0.34, 0, 0, 3, 0.94, 1.08],
        [0.49, 0, 0, -1, 1.02, 0.96],
        [0.64, 0, 0, -4, 0.93, 1.1],
        [0.79, 0, 0, 5, 1.05, 0.87],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.49],
        [0.64, 0, -0.4],
        [0.79, 1.2, 0.3],
        [0.9, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Flame as FlameIcon };
