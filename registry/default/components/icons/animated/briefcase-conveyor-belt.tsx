"use client";
// Generated from icons/motion/briefcase-conveyor-belt.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BriefcaseConveyorBelt as BriefcaseConveyorBeltStatic } from "@/registry/default/components/icons/briefcase-conveyor-belt";

export const BriefcaseConveyorBelt = /* @__PURE__ */ createAnimatedIcon(BriefcaseConveyorBeltStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [5, 6],
      origin: [12, 16],
      run: [
        [0],
        [0.24, 2.4, 0, -4],
        [0.48, -1.8, 0, 4],
        [0.66, 0.5, 0, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [4],
      run: [
        [0],
        [0.216, 0, 1],
        [0.42, 0, -0.3],
        [0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.1],
        [0.316, 0, 1],
        [0.52, 0, -0.3],
        [0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.2],
        [0.416, 0, 1],
        [0.62, 0, -0.3],
        [0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.3],
        [0.516, 0, 1],
        [0.72, 0, -0.3],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { BriefcaseConveyorBelt as BriefcaseConveyorBeltIcon };
