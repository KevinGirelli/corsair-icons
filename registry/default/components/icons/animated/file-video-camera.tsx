"use client";
// Generated from icons/motion/file-video-camera.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileVideoCamera as FileVideoCameraStatic } from "@/registry/default/components/icons/file-video-camera";

export const FileVideoCamera = /* @__PURE__ */ createAnimatedIcon(FileVideoCameraStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      origin: [3, 22],
      run: [
        [0],
        [0.22, -1.2],
        [0.44, 0.3, 0, -6],
        [0.58, 0.3, 0, -5.5],
        [0.76, 0, 0, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [0, 1],
      run: [
        [0],
        [0.22, 1.2],
        [0.46, 0.3, 0.4],
        [0.58, 0.3, 0.4],
        [0.78, 0, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { FileVideoCamera as FileVideoCameraIcon };
