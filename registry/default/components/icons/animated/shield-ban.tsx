"use client";
// Generated from icons/motion/shield-ban.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ShieldBan as ShieldBanStatic } from "@/registry/default/components/icons/shield-ban";

export const ShieldBan = /* @__PURE__ */ createAnimatedIcon(ShieldBanStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.9],
        [0.24],
        [0.4, -1.1, 1.3, 0, 0.89],
        [0.48, 0.8, -0.9, 0, 0.88],
        [0.58, -0.6, 0.7, 0, 0.92],
        [0.66, 0.3, -0.4, 0, 0.94],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      run: [
        [0],
        [0.4],
        [0.5, 1.1, -1.2],
        [0.6, -0.5, 0.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { ShieldBan as ShieldBanIcon };
