"use client";
// Generated from icons/motion/siren.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Siren as SirenStatic } from "@/registry/default/components/icons/siren";

export const Siren = /* @__PURE__ */ createAnimatedIcon(SirenStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [7],
      run: [
        [0],
        [0.12, -2],
        [0.6, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [4],
      origin: [12, 12],
      run: [
        [0],
        [0.072, 0, 0, 0, 0.94, 0.94, 0.1],
        [0.264, 0, 0, 0, 1.08],
        [0.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [6],
      origin: [12, 12],
      run: [
        [0],
        [0.09],
        [0.162, 0, 0, 0, 0.94, 0.94, 0.1],
        [0.354, 0, 0, 0, 1.08],
        [0.69],
        [1],
      ],
      easing: ["linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [5],
      origin: [12, 12],
      run: [
        [0],
        [0.18],
        [0.252, 0, 0, 0, 0.94, 0.94, 0.1],
        [0.444, 0, 0, 0, 1.08],
        [0.78],
        [1],
      ],
      easing: ["linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [12, 12],
      run: [
        [0],
        [0.27],
        [0.342, 0, 0, 0, 0.94, 0.94, 0.1],
        [0.534, 0, 0, 0, 1.08],
        [0.87],
        [1],
      ],
      easing: ["linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.36],
        [0.432, 0, 0, 0, 0.94, 0.94, 0.1],
        [0.624, 0, 0, 0, 1.08],
        [0.96],
        [1],
      ],
      easing: ["linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Siren as SirenIcon };
