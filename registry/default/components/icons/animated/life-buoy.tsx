"use client";
// Generated from icons/motion/life-buoy.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LifeBuoy as LifeBuoyStatic } from "@/registry/default/components/icons/life-buoy";

export const LifeBuoy = /* @__PURE__ */ createAnimatedIcon(LifeBuoyStatic, {
  archetype: "custom",
  duration: 600,
  easing: "ease-in-out",
  cycle: 1600,
  tracks: [
    {
      run: [
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0%, -4.1667%) rotate(12deg) scale(1)", opacity: 1, offset: 0.3 },
        { transform: "translate(0%, 0%) rotate(-12deg) scale(1)", opacity: 1, offset: 0.65 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { LifeBuoy as LifeBuoyIcon };
