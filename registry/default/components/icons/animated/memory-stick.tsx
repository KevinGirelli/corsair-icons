"use client";
// Generated from icons/motion/memory-stick.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MemoryStick as MemoryStickStatic } from "@/registry/default/components/icons/memory-stick";

export const MemoryStick = /* @__PURE__ */ createAnimatedIcon(MemoryStickStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [8],
      origin: "center",
      run: [
        [0],
        [0.06, 0, 0, 0, 0.25, 1.05],
        [0.12, 0, 0, 0, 1.3, 1.15],
        [0.3, 0, 0, 0, 1.3, 1.15],
        [0.38],
        [0.5, 0, 0, 0, 1.3, 1.15],
        [0.78, 0, 0, 0, 1.3, 1.15],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: "center",
      run: [
        [0],
        [0.13],
        [0.18, 0, 0, 0, 0.25, 1.05],
        [0.24, 0, 0, 0, 1.3, 1.15],
        [0.3, 0, 0, 0, 1.3, 1.15],
        [0.38],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: "center",
      run: [
        [0],
        [0.54],
        [0.6, 0, 0, 0, 0.25, 1.05],
        [0.66, 0, 0, 0, 1.3, 1.15],
        [0.8, 0, 0, 0, 1.3, 1.15],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      origin: [12, 18],
      run: [
        [0],
        [0.24],
        [0.31, -1],
        [0.38, 0.8],
        [0.62],
        [0.72, 0, -2],
        [1],
      ],
      easing: ["linear", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { MemoryStick as MemoryStickIcon };
