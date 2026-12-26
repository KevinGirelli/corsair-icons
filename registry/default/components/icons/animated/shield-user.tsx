"use client";
// Generated from icons/motion/shield-user.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ShieldUser as ShieldUserStatic } from "@/registry/default/components/icons/shield-user";

export const ShieldUser = /* @__PURE__ */ createAnimatedIcon(ShieldUserStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 15],
      run: [
        [0],
        [0.12, -0.9],
        [0.24, 0.9],
        [0.36],
        [0.46, 0, -0.7],
        [0.55, 0, 0, 0, 1, 0.9],
        [0.63, 0, -0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.36],
        [0.47, 0, 0, -8],
        [0.55, 0, 0.6, -4],
        [0.63, 0, 0, -8],
        [0.71, 0, 0.6, -4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.7],
    },
  ],
});
export { ShieldUser as ShieldUserIcon };
