"use client";
// Generated from icons/motion/clock-11.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Clock11 as Clock11Static } from "@/registry/default/components/icons/clock-11";

export const Clock11 = /* @__PURE__ */ createAnimatedIcon(Clock11Static, {
  duration: 1100,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3300,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.07, 0, 0, 0, 1.05, 0.95],
        [0.15, 0, 0, 0, 0.95, 1.05],
        [0.24],
        [0.4],
        [0.48, 0, 0, 0, 1.1, 0.9],
        [0.58, 0, 0, 0, 0.92, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.08, 0, 0, 0, 0.94],
        [0.24],
        [0.4],
        [0.52, 0, 0, -14, 0.8],
        [0.74, 0, 0, -14, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Clock11 as Clock11Icon };
