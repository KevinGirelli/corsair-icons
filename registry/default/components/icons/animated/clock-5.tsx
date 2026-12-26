"use client";
// Generated from icons/motion/clock-5.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Clock5 as Clock5Static } from "@/registry/default/components/icons/clock-5";

export const Clock5 = /* @__PURE__ */ createAnimatedIcon(Clock5Static, {
  duration: 1200,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [12, 22],
      run: [
        [0],
        [0.1, 0.6, -1, 6],
        [0.18, 1.1],
        [0.32, 1.1],
        [0.42, 1.5, -1, 5],
        [0.5, 2.2],
        [0.72, 2.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.18, 0, 0, 10],
        [0.5, 0, 0, 10],
        [0.58, 0, 0, -42],
        [0.72, 0, 0, -42],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Clock5 as Clock5Icon };
