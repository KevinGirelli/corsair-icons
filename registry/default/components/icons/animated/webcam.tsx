"use client";
// Generated from icons/motion/webcam.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Webcam as WebcamStatic } from "@/registry/default/components/icons/webcam";

export const Webcam = /* @__PURE__ */ createAnimatedIcon(WebcamStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.16, -2],
        [0.3, -2],
        [0.48, 2.2],
        [0.62, 2.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.08],
        [0.26, -1.1],
        [0.36, -1.1],
        [0.56, 1.1],
        [0.68, 1.1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Webcam as WebcamIcon };
