"use client";
// Generated from icons/motion/concierge-bell.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ConciergeBell as ConciergeBellStatic } from "@/registry/default/components/icons/concierge-bell";

export const ConciergeBell = /* @__PURE__ */ createAnimatedIcon(ConciergeBellStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 16],
      run: [
        [0],
        [0.16, 0, 0, 0, 1.03, 0.9],
        [0.34, 0, 0, 0, 0.98, 1.06],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 8],
      run: [
        [0],
        [0.16, 0, 0.8, 0, 1, 0.72],
        [0.34, 0, -0.48, 0, 1, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.16, 0, 1.92],
        [0.34, 0, -0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [4, 5],
      origin: [12, 16],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.18, 0, 0, 0, 0.92, 0.92, 0],
        [0.34, 0, 0, 0, 1.08],
        [0.5, 0, 0, 0, 1.08],
        [0.68, 0, 0, 0, 1.14, 1.14, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["", "cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
  add: [
    [
      "path",
      { d: "M4.2 8.2 2.8 6.8", opacity: "0" },
    ],
    [
      "path",
      { d: "M19.8 8.2l1.4-1.4", opacity: "0" },
    ],
  ],
});
export { ConciergeBell as ConciergeBellIcon };
