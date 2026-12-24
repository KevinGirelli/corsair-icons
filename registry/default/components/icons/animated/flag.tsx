"use client";
// Generated from icons/motion/flag.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Flag as FlagStatic } from "@/registry/default/components/icons/flag";

export const Flag = /* @__PURE__ */ createAnimatedIcon(FlagStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      origin: [4, 22],
      run: [
        [0],
        [0.16, 0, 0, -3.5, 1.06, 1],
        [0.34, 0, 0, 6, 0.86, 1.01],
        [0.52, 0, 0, -3, 1.05, 1],
        [0.7, 0, 0, 3, 0.93, 1],
        [0.86, 0, 0, -1, 1.02, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Flag as FlagIcon };
