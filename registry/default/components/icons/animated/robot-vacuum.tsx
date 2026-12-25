"use client";
// Generated from icons/motion/robot-vacuum.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { RobotVacuum as RobotVacuumStatic } from "@/registry/default/components/icons/robot-vacuum";

export const RobotVacuum = /* @__PURE__ */ createAnimatedIcon(RobotVacuumStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.1, 2],
        [0.2, -0.8, 0, -5],
        [0.46, -0.8, 0, -5],
        [0.56, 2],
        [0.68, -1, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 1.2],
        [0.24, -1, 0, -14],
        [0.36, 1, 0, 14],
        [0.46],
        [0.58, 1.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [3, 5],
      origin: [19, 5],
      run: [
        [0],
        [0.1, 0, 0, -14],
        [0.22, 0, 0, 8],
        [0.46],
        [0.56, 0, 0, -14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [4, 6],
      origin: [5, 5],
      run: [
        [0],
        [0.1, 0, 0, 10],
        [0.22, 0, 0, -10],
        [0.46],
        [0.56, 0, 0, 10],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { RobotVacuum as RobotVacuumIcon };
