"use client";
// Generated from icons/motion/video-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { VideoOff as VideoOffStatic } from "@/registry/default/components/icons/video-off";

export const VideoOff = /* @__PURE__ */ createAnimatedIcon(VideoOffStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [2],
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
      parts: [0, 1],
      origin: [2, 18],
      run: [
        [0],
        [0.12, 0, 0, -3],
        [0.24],
        [0.42, 0.2, -0.2, 6],
        [0.62, 0.2, -0.2, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { VideoOff as VideoOffIcon };
