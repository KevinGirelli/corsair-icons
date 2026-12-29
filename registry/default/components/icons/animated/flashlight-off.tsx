"use client";
// Generated from icons/motion/flashlight-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FlashlightOff as FlashlightOffStatic } from "@/registry/default/components/icons/flashlight-off";

export const FlashlightOff = /* @__PURE__ */ createAnimatedIcon(FlashlightOffStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      origin: [12, 20],
      run: [
        [0],
        [0.09, 1, 0, 2.5],
        [0.18],
        [0.28, -1.2, 0, -3.5],
        [0.38],
        [0.5, 0, 0.6],
        [0.66, 0, -1, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 4],
      origin: [17, 8],
      run: [
        [0],
        [0.28, 0, 0, 0, 0.98],
        [0.5, 0, 0, 0, 0.92],
        [0.66, 0, 0, -2, 1.02],
        [0.84],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3],
      origin: [12, 12],
      run: [
        [0],
        [0.5, 0, 0, 0, 0.92],
        [0.66, 0, 0, 0, 1.04],
        [0.84, 0, 0, 0, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { FlashlightOff as FlashlightOffIcon };
