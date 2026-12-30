"use client";
// Generated from icons/motion/door-closed-cog.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { DoorClosedCog as DoorClosedCogStatic } from "@/registry/default/components/icons/door-closed-cog";

export const DoorClosedCog = /* @__PURE__ */ createAnimatedIcon(DoorClosedCogStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3, 5, 6, 8, 9, 11],
      origin: [18, 18],
      run: [
        [0],
        [0.11, 0, 0, 9],
        [0.21, 0, 0, 4],
        [0.33, 0, 0, 14],
        [0.47, 0, 0, -6],
        [0.63, 0, 0, 25],
        [0.82, 0, 0, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [4, 10],
      origin: [5, 21],
      run: [
        [0],
        [0.11, 0, 0, 0, 0.98, 1],
        [0.21],
        [0.33, 0, 0, 0, 0.97, 1],
        [0.48, 0, 0, 0, 1.01, 1],
        [0.65, 0, 0, 0, 0.89, 1],
        [0.83, 0, 0, 0, 1.01, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { DoorClosedCog as DoorClosedCogIcon };
