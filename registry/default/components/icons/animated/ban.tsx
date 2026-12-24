"use client";
// Generated from icons/motion/ban.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Ban as BanStatic } from "@/registry/default/components/icons/ban";

export const Ban = /* @__PURE__ */ createAnimatedIcon(BanStatic, {
  duration: 600,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1800,
  rests: true,
  tracks: [
    {
      run: [
        [0],
        [0.24],
        [0.3616, 1.6],
        [0.4984, -1.5],
        [0.6352, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [4.929, 4.929],
      run: [
        [0],
        [0.08, 0, 0, 0, 1, 1, 0],
        [0.12, 0, 0, 0, 0.12, 0.12, 0],
        [0.14, 0, 0, 0, 0.16],
        [0.34],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.3, 0, 0.2, 1)", ""],
    },
  ],
});
export { Ban as BanIcon };
