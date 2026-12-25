"use client";
// Generated from icons/motion/switch-camera.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SwitchCamera as SwitchCameraStatic } from "@/registry/default/components/icons/switch-camera";

export const SwitchCamera = /* @__PURE__ */ createAnimatedIcon(SwitchCameraStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 3, 4],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, -5],
        [0.4, 0, 0, 18],
        [0.54, 0, 0, 16],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.12],
        [0.3, 0, 0, 0, 0.74],
        [0.52, 0, 0, 0, 1.16],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { SwitchCamera as SwitchCameraIcon };
