"use client";
// Generated from icons/motion/cast.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Cast as CastStatic } from "@/registry/default/components/icons/cast";

export const Cast = /* @__PURE__ */ createAnimatedIcon(CastStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [2, 20],
      run: [
        [0],
        [0.076, 0, 0, 0, 1, 1, 0.15],
        [0.1976, 0, 0, 0, 0.9, 0.9, 0.15],
        [0.3496, 0, 0, 0, 1.05],
        [0.456],
        [0.76],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [2, 20],
      run: [
        [0],
        [0.12],
        [0.196, 0, 0, 0, 1, 1, 0.15],
        [0.3176, 0, 0, 0, 0.9, 0.9, 0.15],
        [0.4696, 0, 0, 0, 1.05],
        [0.576],
        [0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [2, 20],
      run: [
        [0],
        [0.24],
        [0.316, 0, 0, 0, 1, 1, 0.15],
        [0.4376, 0, 0, 0, 0.9, 0.9, 0.15],
        [0.5896, 0, 0, 0, 1.05],
        [0.696],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [22, 4],
      run: [
        [0],
        [0.5],
        [0.64, 0.9, -0.9, 0, 1.02],
        [0.78, -0.3, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Cast as CastIcon };
