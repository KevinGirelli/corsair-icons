"use client";
// Generated from icons/motion/flashlight.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Flashlight as FlashlightStatic } from "@/registry/default/components/icons/flashlight";

export const Flashlight = /* @__PURE__ */ createAnimatedIcon(FlashlightStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      origin: [12, 16],
      run: [
        [0],
        [0.09, 0, 0, 3],
        [0.18, 0, 0, -3.5],
        [0.28, 0, 0, 4.5],
        [0.37, 0, 0, -4],
        [0.49, 0, 0.8],
        [0.65, 0, -1.5, 7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 13.5],
      run: [
        [0],
        [0.28, 0, -0.4],
        [0.37, 0, 0.4],
        [0.49, 0, 1, 0, 0.9],
        [0.65, 0, -1.2],
        [0.83, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Flashlight as FlashlightIcon };
