"use client";
// Generated from icons/motion/highlighter.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Highlighter as HighlighterStatic } from "@/registry/default/components/icons/highlighter";

export const Highlighter = /* @__PURE__ */ createAnimatedIcon(HighlighterStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [3, 20],
      run: [
        [0],
        [0.14, -2, -0.8],
        [0.24, -2, 0.1, 0, 0.93],
        [0.54, 2.6, 0.1, 0, 0.93],
        [0.68, 2.2, -1.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.14, -2, -0.8],
        [0.24, -2.53, 0.63],
        [0.54, 2.07, 0.63],
        [0.68, 2.2, -1.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [2],
      origin: [3, 22],
      run: [
        [0, 0, 0, 0, 0.1, 1, 0],
        [0.24, 0, 0, 0, 0.1, 1],
        [0.54],
        [0.64],
        [0.86, 11.2, 0, 0, 0.06, 1],
        [0.87, 11.2, 0, 0, 0.06, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["steps(1, end)", "cubic-bezier(0.45, 0, 0.55, 1)", "steps(1, end)", "cubic-bezier(0.45, 0, 0.55, 1)", "steps(1, end)"],
    },
  ],
  add: [
    [
      "path",
      { d: "M3 22h12", opacity: "0" },
    ],
  ],
});
export { Highlighter as HighlighterIcon };
