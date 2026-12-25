"use client";
// Generated from icons/motion/camera-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CameraOff as CameraOffStatic } from "@/registry/default/components/icons/camera-off";

export const CameraOff = /* @__PURE__ */ createAnimatedIcon(CameraOffStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [2, 2],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.08, 0, 0, 0, 0.15, 0.15, 0],
        [0.1, 0, 0, 0, 0.2],
        [0.28],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [0],
      origin: [12, 13],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.1],
        [0.34, 0, 0, 0, 0.72],
        [0.56, 0, 0, 0, 0.72],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2, 3],
      run: [
        [0],
        [0.2],
        [0.32, -1.3],
        [0.46, 1.1],
        [0.6, -0.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { CameraOff as CameraOffIcon };
