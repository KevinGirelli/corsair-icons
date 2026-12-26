"use client";
// Generated from icons/motion/shield.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Shield as ShieldStatic } from "@/registry/default/components/icons/shield";

export const Shield = /* @__PURE__ */ createAnimatedIcon(ShieldStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.1, 1.4, 0, 9],
        [0.2],
        [0.3, -1.4, 0, -9],
        [0.4],
        [0.5, 0, 0, 0, 0.86],
        [0.64, 0, 0, 0, 1.07],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
  ],
});
export { Shield as ShieldIcon };
