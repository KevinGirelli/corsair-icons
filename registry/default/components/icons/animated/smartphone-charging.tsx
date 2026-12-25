"use client";
// Generated from icons/motion/smartphone-charging.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SmartphoneCharging as SmartphoneChargingStatic } from "@/registry/default/components/icons/smartphone-charging";

export const SmartphoneCharging = /* @__PURE__ */ createAnimatedIcon(SmartphoneChargingStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.2, 0, 0, 0, 0.82],
        [0.34, 0, 0, 0, 0.82],
        [0.42, 0, 0, 0, 1.2],
        [0.52, 0, -1.2],
        [0.62, 0, 0, 0, 0.88],
        [0.72, 0, 0, 0, 1.14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.34],
        [0.44, 0, 0, 0, 1.05, 0.95],
        [0.56, 0, -2, 5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { SmartphoneCharging as SmartphoneChargingIcon };
