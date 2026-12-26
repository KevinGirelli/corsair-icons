"use client";
// Generated from icons/motion/shield-alert.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ShieldAlert as ShieldAlertStatic } from "@/registry/default/components/icons/shield-alert";

export const ShieldAlert = /* @__PURE__ */ createAnimatedIcon(ShieldAlertStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.09, 0, 0, 0, 1, 0.7],
        [0.19, 0, 0, 0, 1, 1.25],
        [0.27, 0, 0, 0, 1, 0.7],
        [0.38, 0, 0, 0, 1, 1.44],
        [0.52, 0, 0, 0, 1, 1.44],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
    {
      run: [
        [0],
        [0.4],
        [0.5, 0, -1.8, 6],
        [0.6, 0, 0.8, -6],
        [0.7, 0, -0.6, 4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
  ],
});
export { ShieldAlert as ShieldAlertIcon };
