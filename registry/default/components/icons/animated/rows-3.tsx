"use client";
// Generated from icons/motion/rows-3.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Rows3 as Rows3Static } from "@/registry/default/components/icons/rows-3";

export const Rows3 = /* @__PURE__ */ createAnimatedIcon(Rows3Static, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [7, 6],
      run: [
        [0, 0, 0, 0, 0.8, 0.8, 0],
        [0.06, 0, 0, 0, 0.8],
        [0.18, 0, 0, 0, 0.8],
        [0.32, 0, 6, 0, 0.8],
        [0.52, 10, 6, 0, 0.8],
        [0.66, 10, 12, 0, 0.8],
        [0.88, 5, 12, 0, 0.8],
        [1, 3, 12, 0, 0.8, 0.8, 0],
      ],
      easing: ["linear", "steps(1, end)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.45, 0, 0.55, 1)", "linear"],
    },
    {
      parts: [1],
      origin: [21, 9],
      run: [
        [0],
        [0.16, 0, 0, 0, 0.3, 1],
        [0.3, 0, 0, 0, 0.3, 1],
        [0.46],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      origin: [3, 15],
      run: [
        [0],
        [0.34],
        [0.5, 0, 0, 0, 0.3, 1],
        [0.64, 0, 0, 0, 0.3, 1],
        [0.8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
  add: [
    [
      "path",
      { d: "M7 6h.01", opacity: "0" },
    ],
  ],
});
export { Rows3 as Rows3Icon };
