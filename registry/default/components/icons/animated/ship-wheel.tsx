"use client";
// Generated from icons/motion/ship-wheel.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ShipWheel as ShipWheelStatic } from "@/registry/default/components/icons/ship-wheel";

export const ShipWheel = /* @__PURE__ */ createAnimatedIcon(ShipWheelStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.09, 0, 0, -8],
        [0.19, 0, 0, 4],
        [0.34, 0, 0, -40],
        [0.44, 0, 0, -36],
        [0.65, 0, 0, 38],
        [0.82, 0, 0, -7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.7],
    },
  ],
});
export { ShipWheel as ShipWheelIcon };
