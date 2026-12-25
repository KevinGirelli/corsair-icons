"use client";
// Generated from icons/motion/list-video.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ListVideo as ListVideoStatic } from "@/registry/default/components/icons/list-video";

export const ListVideo = /* @__PURE__ */ createAnimatedIcon(ListVideoStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [18, 15],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.84],
        [0.28, 0, 0, 0, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0],
      origin: [3, 5],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.1, 1],
        [0.2, 0, 0, 0, 0.1, 1],
        [0.66, 0, 0, 0, 1.04, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.6],
        [0.72, 0, -1.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.66],
        [0.78, 0, -1.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { ListVideo as ListVideoIcon };
