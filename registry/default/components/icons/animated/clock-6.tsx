"use client";
// Generated from icons/motion/clock-6.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Clock6 as Clock6Static } from "@/registry/default/components/icons/clock-6";

export const Clock6 = /* @__PURE__ */ createAnimatedIcon(Clock6Static, {
  duration: 1200,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.24, 0, 0, -48],
        [0.32, 0, 0, -50],
        [0.62, 0, 0, 48],
        [0.72, 0, 0, 50],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.7],
    },
    {
      parts: [3],
      origin: [12, 12],
      run: [
        [0],
        [0.24, 0, 0, 48],
        [0.32, 0, 0, 50],
        [0.62, 0, 0, -48],
        [0.72, 0, 0, -50],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.7],
    },
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.24, -1.1, 0, 0, 1.03, 0.95],
        [0.32, -1.1, 0, 0, 1.03, 0.95],
        [0.47],
        [0.62, 1.1, 0, 0, 1.03, 0.95],
        [0.72, 1.1, 0, 0, 1.03, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
    },
  ],
  add: [
    [
      "path",
      { d: "M12 6v6", opacity: "0" },
    ],
    [
      "path",
      { d: "M12 12v4", opacity: "0" },
    ],
  ],
});
export { Clock6 as Clock6Icon };
