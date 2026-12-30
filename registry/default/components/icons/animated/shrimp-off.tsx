"use client";
// Generated from icons/motion/shrimp-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ShrimpOff as ShrimpOffStatic } from "@/registry/default/components/icons/shrimp-off";

export const ShrimpOff = /* @__PURE__ */ createAnimatedIcon(ShrimpOffStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.98],
        [0.24, 0, 0, 0, 1.01],
        [0.36, 0, 0, 0, 0.96],
        [0.48, 0, 0, 0, 1.01],
        [0.61, 0, 0, 0, 0.91],
        [0.77, 0, 0, 0, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.36, 0.3, -0.3],
        [0.48],
        [0.61, -0.15, 0.15],
        [0.77, 0.73, -0.73],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1, 2, 5, 6],
      origin: [12, 12],
      run: [
        [0],
        [0.36, -0.25, 0.25],
        [0.48],
        [0.61, 0.15, -0.15],
        [0.77, -0.72, 0.72],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, 2.5],
        [0.24, 0, 0, -1.5],
        [0.36, 0, 0, 4],
        [0.48, 0, 0, -2],
        [0.61, 0, 0, -1],
        [0.77, 0, 0, 6.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { ShrimpOff as ShrimpOffIcon };
