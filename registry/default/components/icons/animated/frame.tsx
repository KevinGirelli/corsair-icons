"use client";
// Generated from icons/motion/frame.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Frame as FrameStatic } from "@/registry/default/components/icons/frame";

export const Frame = /* @__PURE__ */ createAnimatedIcon(FrameStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      origin: "center",
      run: [
        [0],
        [0.18, 0, 0, 12],
        [0.42, 0, 0, -10],
        [0.64, 0, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.18, 1.3],
        [0.42, -1.1],
        [0.64, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.18, -1.3],
        [0.42, 1.1],
        [0.64, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { Frame as FrameIcon };
