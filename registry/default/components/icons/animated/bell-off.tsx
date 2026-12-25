"use client";
// Generated from icons/motion/bell-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BellOff as BellOffStatic } from "@/registry/default/components/icons/bell-off";

export const BellOff = /* @__PURE__ */ createAnimatedIcon(BellOffStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 2],
      run: [
        [0],
        [0.13, 0, 0, -11],
        [0.28, 0, 0, 8],
        [0.4],
        [0.52, -0.75, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [12, 2],
      run: [
        [0],
        [0.13, 0, 0, -11],
        [0.28, 0, 0, 8],
        [0.4],
        [0.52, 0.75, -0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 3],
      run: [
        [0],
        [0.18, 0, 0, -15],
        [0.34, 0, 0, 13],
        [0.5, 0, 0, -7],
        [0.66, 0, 0, 5],
        [0.82, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [2, 2],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.3, 0, 0, 0, 0.15, 0.15, 0],
        [0.32, 0, 0, 0, 0.2],
        [0.44],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
  ],
});
export { BellOff as BellOffIcon };
