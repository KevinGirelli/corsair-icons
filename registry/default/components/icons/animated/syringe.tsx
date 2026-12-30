"use client";
// Generated from icons/motion/syringe.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Syringe as SyringeStatic } from "@/registry/default/components/icons/syringe";

export const Syringe = /* @__PURE__ */ createAnimatedIcon(SyringeStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [17, 7],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.92],
        [0.28],
        [0.43, 0, 0, 0, 0.9],
        [0.58, 0, 0, 0, 0.98],
        [0.73, 0, 0, 0, 0.81],
        [0.87, 0, 0, 0, 0.93],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [2, 22],
      run: [
        [0],
        [0.13, 0.5, -0.5],
        [0.28],
        [0.43, 0.8, -0.8, 1.5],
        [0.58, 0.7, -0.7],
        [0.73, -0.7, 0.7],
        [0.87, 0.3, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Syringe as SyringeIcon };
