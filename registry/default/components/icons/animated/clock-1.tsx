"use client";
// Generated from icons/motion/clock-1.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Clock1 as Clock1Static } from "@/registry/default/components/icons/clock-1";

export const Clock1 = /* @__PURE__ */ createAnimatedIcon(Clock1Static, {
  duration: 1200,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.16, 0, 0, 0, 1.05, 1.02],
        [0.3, 0, 0, 0, 1.02, 1],
        [0.48, 0, 0, 0, 1.11, 1.03],
        [0.72, 0, 0, 0, 1.1, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.16, 0, -0.4],
        [0.3, 0, 0.3],
        [0.48, 0, 0.9, 12],
        [0.62, 0, 1.4, 34],
        [0.74, 0, 1.4, 34],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { Clock1 as Clock1Icon };
