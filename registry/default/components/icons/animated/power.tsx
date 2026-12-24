"use client";
// Generated from icons/motion/power.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Power as PowerStatic } from "@/registry/default/components/icons/power";

export const Power = /* @__PURE__ */ createAnimatedIcon(PowerStatic, {
  duration: 600,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1800,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.22, 0, 1.9],
        [0.44, 0, -1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 13],
      run: [
        [0],
        [0.22, 0, 0, 0, 0.9],
        [0.46, 0, 0, 0, 1.07],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Power as PowerIcon };
