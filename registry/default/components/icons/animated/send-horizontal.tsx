"use client";
// Generated from icons/motion/send-horizontal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SendHorizontal as SendHorizontalStatic } from "@/registry/default/components/icons/send-horizontal";

export const SendHorizontal = /* @__PURE__ */ createAnimatedIcon(SendHorizontalStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      origin: [3, 12],
      run: [
        [0],
        [0.26, -1.6, 0, 0, 0.9, 1.05],
        [0.5, 1.1, 0, 0, 1.06, 0.93],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { SendHorizontal as SendHorizontalIcon };
