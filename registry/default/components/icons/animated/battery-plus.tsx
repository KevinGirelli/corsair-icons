"use client";
// Generated from icons/motion/battery-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BatteryPlus as BatteryPlusStatic } from "@/registry/default/components/icons/battery-plus";

export const BatteryPlus = /* @__PURE__ */ createAnimatedIcon(BatteryPlusStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0, 3],
      origin: [10, 12],
      run: [
        [0, 0, 0, -90],
        [0.18, 0, 0, -103],
        [0.46, 0, 0, 11],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1, 2],
      run: [
        [0],
        [0.26, 1.3],
        [0.54, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [4],
      run: [
        [0],
        [0.26, -1.3],
        [0.54, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { BatteryPlus as BatteryPlusIcon };
