"use client";
// Generated from icons/motion/clock-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Clock2 as Clock2Static } from "@/registry/default/components/icons/clock-2";

export const Clock2 = /* @__PURE__ */ createAnimatedIcon(Clock2Static, {
  duration: 1100,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3300,
  rests: true,
  tracks: [
    {
      origin: [8, 21.5],
      run: [
        [0],
        [0.16, 0, 0, -9],
        [0.28, 0, 0, -8],
        [0.42, 0, 0, -15],
        [0.52, 0, 0, -12],
        [0.62, 0, 0, -15],
        [0.76, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.34],
        [0.44, 0, 0, 48],
        [0.52, 0, 0, -22],
        [0.6, 0, 0, 40],
        [0.72, 0, 0, -14],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Clock2 as Clock2Icon };
