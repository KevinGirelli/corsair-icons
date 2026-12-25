"use client";
// Generated from icons/motion/webcam-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { WebcamOff as WebcamOffStatic } from "@/registry/default/components/icons/webcam-off";

export const WebcamOff = /* @__PURE__ */ createAnimatedIcon(WebcamOffStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [4],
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
      parts: [1, 2, 3, 6],
      run: [
        [0],
        [0.12, 0, -0.8],
        [0.24],
        [0.42, 0, 1.2],
        [0.62, 0, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1.18],
        [0.24],
        [0.42, 0, 0, 0, 1, 0.7],
        [0.62, 0, 0, 0, 1, 0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { WebcamOff as WebcamOffIcon };
