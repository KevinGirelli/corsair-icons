"use client";
// Generated from icons/motion/captions.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Captions as CaptionsStatic } from "@/registry/default/components/icons/captions";

export const Captions = /* @__PURE__ */ createAnimatedIcon(CaptionsStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [7, 11],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.1, 0, 0, 0, 0.3, 1, 0],
        [0.12, 0, 0, 0, 0.3, 1],
        [0.24, 0, 0, 0, 1.15, 1],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [13, 11],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.24, 0, 0, 0, 0.3, 1, 0],
        [0.26, 0, 0, 0, 0.3, 1],
        [0.38, 0, 0, 0, 1.15, 1],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [4],
      origin: [7, 15],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.42, 0, 0, 0, 0.3, 1, 0],
        [0.44, 0, 0, 0, 0.3, 1],
        [0.56, 0, 0, 0, 1.15, 1],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [5],
      origin: [15, 15],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.58, 0, 0, 0, 0.3, 1, 0],
        [0.6, 0, 0, 0, 0.3, 1],
        [0.72, 0, 0, 0, 1.15, 1],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.24],
        [0.36, 0, -1],
        [0.5],
        [0.7, 0, -1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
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
      { d: "M7 11h2", opacity: "0" },
    ],
    [
      "path",
      { d: "M13 11h4", opacity: "0" },
    ],
    [
      "path",
      { d: "M7 15h4", opacity: "0" },
    ],
    [
      "path",
      { d: "M15 15h2", opacity: "0" },
    ],
  ],
});
export { Captions as CaptionsIcon };
