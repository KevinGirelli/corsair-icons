"use client";
// Generated from icons/motion/nut-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { NutOff as NutOffStatic } from "@/registry/default/components/icons/nut-off";

export const NutOff = /* @__PURE__ */ createAnimatedIcon(NutOffStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.95],
        [0.24],
        [0.36, 0, 0, 0, 0.92],
        [0.49, 0, 0, 0, 0.88],
        [0.65, 0, 0, 0, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1, 4],
      origin: [12, 12],
      run: [
        [0],
        [0.24, 0, 0, 0, 0.95],
        [0.36],
        [0.49, 0, 0, 0, 0.88],
        [0.65, 0, 0, 0, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.36],
        [0.49, 0, 0, 0, 0.84],
        [0.63, 0, 0, 0, 1.05],
        [0.82, 0, 0, 0, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, 3],
        [0.24, 0, 0, -3],
        [0.36, 0, 0, 4],
        [0.49, 0, 0, -1.5],
        [0.65, 0, 0, -6.5],
        [0.83, 0, 0, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { NutOff as NutOffIcon };
