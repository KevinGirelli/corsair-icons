"use client";
// Generated from icons/motion/id-card.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { IdCard as IdCardStatic } from "@/registry/default/components/icons/id-card";

export const IdCard = /* @__PURE__ */ createAnimatedIcon(IdCardStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3],
      run: [
        [0],
        [0.2, 0, -1],
        [0.44, 0, -1],
        [0.6, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [9, 19],
      run: [
        [0],
        [0.2, 0, -0.2, 0, 1, 1.18],
        [0.44, 0, -0.2, 0, 1, 1.18],
        [0.6, 0, 0, 0, 1, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [16, 10],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.24, 0, 0, 0, 0.3, 0.3, 0],
        [0.26, 0, 0, 0, 0.4],
        [0.42, 0, 0, 0, 1.25, 1],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [16, 14],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.42, 0, 0, 0, 0.3, 0.3, 0],
        [0.44, 0, 0, 0, 0.4],
        [0.6, 0, 0, 0, 1.25, 1],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { IdCard as IdCardIcon };
