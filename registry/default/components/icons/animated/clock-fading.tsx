"use client";
// Generated from icons/motion/clock-fading.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ClockFading as ClockFadingStatic } from "@/registry/default/components/icons/clock-fading";

export const ClockFading = /* @__PURE__ */ createAnimatedIcon(ClockFadingStatic, {
  duration: 1200,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: "center",
      run: [
        [0],
        [0.16, -1.2, -1.2, -20],
        [0.5, -1.4, -0.8, 12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: "center",
      run: [
        [0],
        [0.08],
        [0.24, -1.5, 0, -14],
        [0.56, -1.7, -0.5, 10],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3],
      origin: "center",
      run: [
        [0],
        [0.16],
        [0.32, -1.4, 1, -12],
        [0.62, -1.3, 0.5, 8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [5],
      origin: "center",
      run: [
        [0],
        [0.24],
        [0.4, 0, 1.4, -6],
        [0.68, 0.3, 1.2, 5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1, 0],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, -9],
        [0.5, 0, 0, -6],
        [0.68, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { ClockFading as ClockFadingIcon };
