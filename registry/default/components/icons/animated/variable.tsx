"use client";
// Generated from icons/motion/variable.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Variable as VariableStatic } from "@/registry/default/components/icons/variable";

export const Variable = /* @__PURE__ */ createAnimatedIcon(VariableStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [8, 12],
      run: [
        [0],
        [0.14, -0.4],
        [0.34, -1.3, 0, 0, 1.06, 0.98],
        [0.47, -0.2],
        [0.62, -1.8, 0, 0, 1.08, 0.97],
        [0.79, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1],
      origin: [16, 12],
      run: [
        [0],
        [0.14, 0.4],
        [0.34, 1.3, 0, 0, 1.06, 0.98],
        [0.47, 0.2],
        [0.62, 1.8, 0, 0, 1.08, 0.97],
        [0.79, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.11, 0.9, -1, 8, 0.8, 1],
        [0.22, -0.5, -1.7, 0, 1.12, 1],
        [0.34, -1.3, 0.2, -10, 0.8, 1],
        [0.47, 0.3, 1.5, 0, 1.12, 1],
        [0.62, 1.4, -1.6, 14, 0.82, 1],
        [0.78, -0.2, -0.3, 0, 1.06, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { Variable as VariableIcon };
