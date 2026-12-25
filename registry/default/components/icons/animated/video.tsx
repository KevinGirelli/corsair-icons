"use client";
// Generated from icons/motion/video.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Video as VideoStatic } from "@/registry/default/components/icons/video";

export const Video = /* @__PURE__ */ createAnimatedIcon(VideoStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [16, 12],
      run: [
        [0],
        [0.18, 0, 0, 0, 0.8, 0.94],
        [0.4, 0, 0, 0, 1.16, 1.06],
        [0.56, 0, 0, 0, 1.1, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.26],
        [0.44, -1.2],
        [0.62, -1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: "center",
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.16, 0, 0, 0, 1, 1, 0],
        [0.17],
        [0.36, 0, 0, 0, 1, 1, 0],
        [0.52],
        [0.76, 0, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["", "steps(1, end)", "steps(1, end)", "steps(1, end)", "steps(1, end)", ""],
    },
  ],
  add: [
    [
      "path",
      { d: "M6.2 10.2h.01", opacity: "0" },
    ],
  ],
});
export { Video as VideoIcon };
