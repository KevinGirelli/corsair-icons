"use client";
// Generated from icons/motion/lamp-floor.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LampFloor as LampFloorStatic } from "@/registry/default/components/icons/lamp-floor";

export const LampFloor = /* @__PURE__ */ createAnimatedIcon(LampFloorStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 9.5],
      run: [
        [0],
        [0.14, 0, 0, 6],
        [0.26, 0, 0, -9],
        [0.38, 0, 0, 9],
        [0.5, 0, 0, -6],
        [0.66, 0, 0, 16],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.14, 0, 0, -3],
        [0.26, 0, 0, 4],
        [0.38, 0, 0, -4.5],
        [0.5, 0, 0, 3],
        [0.66, 0, 0, -6],
        [0.84, 0, 0, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { LampFloor as LampFloorIcon };
