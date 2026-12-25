"use client";
// Generated from icons/motion/theater.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Theater as TheaterStatic } from "@/registry/default/components/icons/theater";

export const Theater = /* @__PURE__ */ createAnimatedIcon(TheaterStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 2, 4],
      origin: [2, 10],
      run: [
        [0],
        [0.18, 0, 0, 0, 1.07, 1],
        [0.4, 0, 0, 0, 0.82, 1.02],
        [0.6, 0, 0, 0, 0.88, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [1, 3, 5],
      origin: [22, 10],
      run: [
        [0],
        [0.18, 0, 0, 0, 1.07, 1],
        [0.4, 0, 0, 0, 0.82, 1.02],
        [0.6, 0, 0, 0, 0.88, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [7],
      run: [
        [0],
        [0.32],
        [0.46, 0, -1.1],
        [0.58, 0, 0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [8],
      run: [
        [0],
        [0.42],
        [0.56, 0, -1.1],
        [0.68, 0, 0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [6],
      origin: [12, 15],
      run: [
        [0],
        [0.24],
        [0.44, 0, 0, 0, 1.15, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Theater as TheaterIcon };
