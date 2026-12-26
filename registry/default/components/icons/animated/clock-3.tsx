"use client";
// Generated from icons/motion/clock-3.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Clock3 as Clock3Static } from "@/registry/default/components/icons/clock-3";

export const Clock3 = /* @__PURE__ */ createAnimatedIcon(Clock3Static, {
  duration: 1100,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3300,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [12, 12],
      run: [
        [0],
        [0.16, 0, 0, -32],
        [0.26, 0, 0, -32],
        [0.36, 0, 0, -10],
        [0.48, 0, 0, -46],
        [0.62, 0, 0, -46],
        [0.74, 0, 0, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.18, 0, 0, -9],
        [0.26, 0, 0, -9],
        [0.36],
        [0.5, 0, 0, -24],
        [0.62, 0, 0, -24],
        [0.74, 0, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.62],
        [0.72, 0, 0, 0, 1.08],
        [0.8, 0, 0, 0, 0.99],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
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
      { d: "M12 12h4", opacity: "0" },
    ],
  ],
});
export { Clock3 as Clock3Icon };
