"use client";
// Generated from icons/motion/workflow.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Workflow as WorkflowStatic } from "@/registry/default/components/icons/workflow";

export const Workflow = /* @__PURE__ */ createAnimatedIcon(WorkflowStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [7, 7],
      run: [
        [0],
        [0.13, 0.3, 0, -2],
        [0.25],
        [0.38, 0.8, 0, -4],
        [0.5, 0.7, 0, 4],
        [0.65, 2.3, -0.6, 6],
        [0.79, -0.4, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1],
      origin: [7, 11],
      run: [
        [0],
        [0.13, 0.44, -0.002, 0, 1.092, 0.977],
        [0.25, 0, 0, 0, 0.917, 1],
        [0.38, 1.079, 0.007, 0, 1.073, 1.014],
        [0.5, 0.421, 0.035, 0, 1.122, 1.037],
        [0.65, 1.882, -0.495, 0, 0.97, 1.106],
        [0.79, -0.191, -0.004, 0, 0.965, 1.001],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [2],
      origin: [17, 17],
      run: [
        [0],
        [0.13, 1.1, 0, 2],
        [0.25, -0.5],
        [0.38, 1.6, 0.3, 3],
        [0.5, 1.3, 0.4, 2],
        [0.65, 1.7, 0, -2],
        [0.79, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { Workflow as WorkflowIcon };
