"use client";
// Generated from icons/motion/clock-10.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Clock10 as Clock10Static } from "@/registry/default/components/icons/clock-10";

export const Clock10 = /* @__PURE__ */ createAnimatedIcon(Clock10Static, {
  duration: 1200,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.09, 0, 0, -34],
        [0.27, 0, 0, -34],
        [0.36, 0, 0, 38],
        [0.56, 0, 0, 38],
        [0.66, 0, 0, -8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.12],
        [0.18, 0, 0, 0, 1.08],
        [0.28],
        [0.4],
        [0.46, 0, 0, 0, 1.08],
        [0.56],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Clock10 as Clock10Icon };
