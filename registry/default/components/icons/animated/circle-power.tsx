"use client";
// Generated from icons/motion/circle-power.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CirclePower as CirclePowerStatic } from "@/registry/default/components/icons/circle-power";

export const CirclePower = /* @__PURE__ */ createAnimatedIcon(CirclePowerStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.22, 0, 0, -28],
        [0.46, 0, 0, 22],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.34],
        [0.48, 0, 0, 0, 0.92],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { CirclePower as CirclePowerIcon };
