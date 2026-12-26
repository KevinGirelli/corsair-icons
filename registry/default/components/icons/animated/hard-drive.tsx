"use client";
// Generated from icons/motion/hard-drive.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { HardDrive as HardDriveStatic } from "@/registry/default/components/icons/hard-drive";

export const HardDrive = /* @__PURE__ */ createAnimatedIcon(HardDriveStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      origin: [12, 20],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.05, 0.9],
        [0.24, 0, 0, 0, 1.01, 0.97],
        [0.36, 0, 0, 0, 1.04, 0.92],
        [0.66, 0, 0, 0, 1.04, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [3, 0],
      run: [
        [0],
        [0.12],
        [0.22, 1.8],
        [0.34, -0.8],
        [0.45, 1.8],
        [0.56, -0.6],
        [0.7, 0.8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { HardDrive as HardDriveIcon };
