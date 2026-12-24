"use client";
// Generated from icons/motion/badge-alert.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BadgeAlert as BadgeAlertStatic } from "@/registry/default/components/icons/badge-alert";

export const BadgeAlert = /* @__PURE__ */ createAnimatedIcon(BadgeAlertStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 8],
      run: [
        [0],
        [0.14, 0, -1.3],
        [0.26, 0, 1],
        [0.42, 0, -1.1],
        [0.54, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 17],
      run: [
        [0],
        [0.24],
        [0.3, 0, 0, 0, 1.25, 0.78],
        [0.42],
        [0.52],
        [0.58, 0, 0, 0, 1.25, 0.78],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 20],
      run: [
        [0],
        [0.24],
        [0.32, 0, 0.6, 0, 1.03, 0.92],
        [0.44],
        [0.52],
        [0.6, 0, 0.6, 0, 1.03, 0.92],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { BadgeAlert as BadgeAlertIcon };
