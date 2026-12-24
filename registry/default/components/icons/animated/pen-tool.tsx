"use client";
// Generated from icons/motion/pen-tool.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PenTool as PenToolStatic } from "@/registry/default/components/icons/pen-tool";

export const PenTool = /* @__PURE__ */ createAnimatedIcon(PenToolStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      origin: [2, 2],
      run: [
        [0],
        [0.2, 1.8, 1.8],
        [0.34, -0.3, -0.3],
        [0.62, 0, 0, -8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [11, 11],
      run: [
        [0],
        [0.3],
        [0.398, 0, 0, 0, 0.75],
        [0.594, 0, 0, 0, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { PenTool as PenToolIcon };
