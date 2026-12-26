"use client";
// Generated from icons/motion/robot-arm.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { RobotArm as RobotArmStatic } from "@/registry/default/components/icons/robot-arm";

export const RobotArm = /* @__PURE__ */ createAnimatedIcon(RobotArmStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [6, 7],
      run: [
        [0],
        [0.24, 0, 0, 14],
        [0.36, 0, 0, 14],
        [0.6, 0, 0, -13],
        [0.72, 0, 0, -11],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [14, 7],
      run: [
        [0],
        [0.24, -0.238, 1.935, 2],
        [0.36, -0.238, 1.935, 22],
        [0.6, -0.205, -1.8, -5],
        [0.72, -0.147, -1.526, -23],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.5],
    },
  ],
});
export { RobotArm as RobotArmIcon };
