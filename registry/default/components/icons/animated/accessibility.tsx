"use client";
// Generated from icons/motion/accessibility.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Accessibility as AccessibilityStatic } from "@/registry/default/components/icons/accessibility";

export const Accessibility = /* @__PURE__ */ createAnimatedIcon(AccessibilityStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: [11.14, 11.5],
      run: [
        [0],
        [0.11, -1, 0, -6],
        [0.23, 0.2, 0, 5],
        [0.34, -0.2, 0, -5],
        [0.48, 1, 0, 6],
        [0.66, 1.9, 0, 4],
        [0.76, 1.6, 0, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [3, 4],
      origin: [9, 16],
      run: [
        [0],
        [0.11, -1, 0, -10],
        [0.23, 0.2, 0, 2],
        [0.34, -0.2],
        [0.48, 1, 0, 12],
        [0.66, 1.9, 0, 28],
        [0.76, 1.6, 0, 24],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.11, -1],
        [0.23, 0.2],
        [0.34, -0.2],
        [0.48, 1],
        [0.66, 1.9],
        [0.76, 1.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Accessibility as AccessibilityIcon };
