"use client";
// Generated from icons/motion/clock-8.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Clock8 as Clock8Static } from "@/registry/default/components/icons/clock-8";

export const Clock8 = /* @__PURE__ */ createAnimatedIcon(Clock8Static, {
  duration: 1100,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3300,
  rests: true,
  tracks: [
    {
      run: [
        [0],
        [0.12, 1.3],
        [0.28, -1.3],
        [0.44, 1],
        [0.6, -0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 6],
      run: [
        [0],
        [0.06],
        [0.18, 0, 0, 19],
        [0.34, 0, 0, -19],
        [0.5, 0, 0, 14],
        [0.66, 0, 0, -8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Clock8 as Clock8Icon };
