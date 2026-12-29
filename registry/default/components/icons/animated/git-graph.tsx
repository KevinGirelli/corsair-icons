"use client";
// Generated from icons/motion/git-graph.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GitGraph as GitGraphStatic } from "@/registry/default/components/icons/git-graph";

export const GitGraph = /* @__PURE__ */ createAnimatedIcon(GitGraphStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.12, 0, 0.4],
        [0.25, 0, -1.16],
        [0.36, 0, 0.3],
        [0.48, 0, -1.25],
        [0.62, 0, 0.9],
        [0.76, 0, 0.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1],
      origin: [5, 15],
      run: [
        [0],
        [0.12, 0, 0.4, 0, 1, 0.88],
        [0.25, 0, -1.3, 0, 1, 1.14],
        [0.36, 0, 0.3, 0, 1, 0.92],
        [0.48, 0, -1.4, 0, 1, 1.15],
        [0.62, 0, 0.9, 0, 1, 0.82],
        [0.76, 0, 0, 0, 1, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.12, 0, 1.12],
        [0.25, 0, -2.28],
        [0.36, 0, 0.78],
        [0.48, 0, -2.45],
        [0.62, 0, 1.98],
        [0.76, 0, -0.28],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [4, 5],
      origin: [19, 9],
      run: [
        [0],
        [0.36],
        [0.47, 0, 1.2, 4],
        [0.61, 0, -2.2, -6],
        [0.76, 0, 0.3, 4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { GitGraph as GitGraphIcon };
