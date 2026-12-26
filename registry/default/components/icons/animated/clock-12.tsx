"use client";
// Generated from icons/motion/clock-12.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Clock12 as Clock12Static } from "@/registry/default/components/icons/clock-12";

export const Clock12 = /* @__PURE__ */ createAnimatedIcon(Clock12Static, {
  duration: 1000,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.08, 0, 0, -8],
        [0.15, 0, 0, 6],
        [0.22],
        [0.44],
        [0.51, 0.7, 0, -90],
        [0.7, 0.4, 0, -86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.46],
        [0.54, 1.3],
        [0.68, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Clock12 as Clock12Icon };
