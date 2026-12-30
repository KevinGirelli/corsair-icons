"use client";
// Generated from icons/motion/door-stairwell.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { DoorStairwell as DoorStairwellStatic } from "@/registry/default/components/icons/door-stairwell";

export const DoorStairwell = /* @__PURE__ */ createAnimatedIcon(DoorStairwellStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [19, 21],
      run: [
        [0],
        [0.09, 0, 0, 0, 1.04, 1.09],
        [0.19],
        [0.48, 0, 0, 0, 1, 0.96],
        [0.78, 0, 0, 0, 1.04, 1.09],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [19, 17],
      run: [
        [0],
        [0.09],
        [0.19, 0, 0, 0, 1.05, 1.09],
        [0.29],
        [0.48, 0, 0, 0, 1, 0.96],
        [0.68, 0, 0, 0, 1.05, 1.09],
        [0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3],
      origin: [19, 13],
      run: [
        [0],
        [0.19],
        [0.3, 0, 0, 0, 1.08, 1.09],
        [0.4],
        [0.49, 0, 0, 0, 1, 0.96],
        [0.59, 0, 0, 0, 1.08, 1.09],
        [0.71],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.09, 0, -0.4],
        [0.19, 0, -0.7],
        [0.3, 0, -1.2],
        [0.48, 0, -0.9],
        [0.64, 0, 0.4],
        [0.8, 0, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { DoorStairwell as DoorStairwellIcon };
