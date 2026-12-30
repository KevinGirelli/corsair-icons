"use client";
// Generated from icons/motion/toolbox.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Toolbox as ToolboxStatic } from "@/registry/default/components/icons/toolbox";

export const Toolbox = /* @__PURE__ */ createAnimatedIcon(ToolboxStatic, {
  duration: 675,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2025,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 6],
      run: [
        [0],
        [0.11, 0, 0, 0, 1, 0.88],
        [0.22, 0, 0, 0, 1, 1.05],
        [0.34, 0, 0, 0, 1, 0.85],
        [0.45, 0, 0, 0, 1, 1.06],
        [0.55, 0, 0, 0, 1, 0.82],
        [0.69, 0, 0, 0, 1, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [4],
      origin: [8, 14],
      run: [
        [0],
        [0.11, 0, 0, -8],
        [0.22],
        [0.34, 0, 0, -10],
        [0.45],
        [0.55, 0, 0, 0, 0.85],
        [0.69, 0, 0, 12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [16, 14],
      run: [
        [0],
        [0.22],
        [0.34, 0, 0, 8],
        [0.45, 0, 0, -6],
        [0.55, 0, 0, 0, 0.85],
        [0.69, 0, 0, 12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.11, 0, 0, 2],
        [0.22, 0, 0, -1],
        [0.34, 0, 0, -3],
        [0.45, 0, 0, 1],
        [0.55, 0, 0.4],
        [0.69, 0, -1, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Toolbox as ToolboxIcon };
