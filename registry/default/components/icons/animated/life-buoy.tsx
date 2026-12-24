"use client";
// Generated from icons/motion/life-buoy.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LifeBuoy as LifeBuoyStatic } from "@/registry/default/components/icons/life-buoy";

export const LifeBuoy = /* @__PURE__ */ createAnimatedIcon(LifeBuoyStatic, {
  duration: 600,
  easing: "ease-in-out",
  cycle: 1600,
  tracks: [
    {
      run: [
        [0],
        [0.3, 0, -1, 12],
        [0.65, 0, 0, -12],
        [1],
      ],
    },
  ],
});
export { LifeBuoy as LifeBuoyIcon };
