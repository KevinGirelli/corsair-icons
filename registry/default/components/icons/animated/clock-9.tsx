"use client";
// Generated from icons/motion/clock-9.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Clock9 as Clock9Static } from "@/registry/default/components/icons/clock-9";

export const Clock9 = /* @__PURE__ */ createAnimatedIcon(Clock9Static, {
  duration: 1000,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.1, 0, -0.7],
        [0.18, 0, 0.8],
        [0.32, 0, -0.7],
        [0.4, 0, -0.7],
        [0.5, 0, 1.8],
        [0.68, 0, 1.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.14],
        [0.2, 0, 0, 0, 1.01, 0.98],
        [0.3],
        [0.5],
        [0.58, 0, 0, 0, 1.06, 0.88],
        [0.68, 0, 0, 0, 1.05, 0.89],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Clock9 as Clock9Icon };
