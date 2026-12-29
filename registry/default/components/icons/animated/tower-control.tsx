"use client";
// Generated from icons/motion/tower-control.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TowerControl as TowerControlStatic } from "@/registry/default/components/icons/tower-control";

export const TowerControl = /* @__PURE__ */ createAnimatedIcon(TowerControlStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0, 3, 4],
      origin: [12, 13],
      run: [
        [0],
        [0.36],
        [0.49, 0, 0, 0, 1, 0.94],
        [0.63, 0, 0, 0, 1, 1.08],
        [0.8, 0, 0, 0, 1, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [5, 6],
      origin: [12, 6],
      run: [
        [0],
        [0.12, 0, 0, 6],
        [0.25, 0, 0, -7],
        [0.37, 0, 0, 7],
        [0.49, 0, 0.36, -6],
        [0.63, 0, -0.56, 5],
        [0.8, 0, 0.14, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.13, 0.6, 0, 5],
        [0.26, -0.6, 0, -6],
        [0.38, 0, 0, 3],
        [0.5, 0, 0, -3],
        [0.66, 0, -0.8, 1.5],
        [0.83, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { TowerControl as TowerControlIcon };
