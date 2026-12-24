"use client";
// Generated from icons/motion/upload.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Upload as UploadStatic } from "@/registry/default/components/icons/upload";

export const Upload = /* @__PURE__ */ createAnimatedIcon(UploadStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 15],
      run: [
        [0],
        [0.22, 0, 2, 0, 1, 0.833],
        [0.4, 0, -2, 0, 1, 1.117],
        [0.52, 0, -4.4, 0, 1, 0.933],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
    {
      parts: [1],
      origin: [12, 3],
      run: [
        [0],
        [0.22, 0, 4, 0, 1.12, 1],
        [0.4, 0, -3.4, 0, 0.84, 1],
        [0.52, 0, -3.6, 0, 0.9, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
    {
      parts: [2],
      origin: [12, 21],
      run: [
        [0],
        [0.22, 0, 1.3, 0, 1.03, 0.9],
        [0.4, 0, -1.2, 0, 0.98, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Upload as UploadIcon };
