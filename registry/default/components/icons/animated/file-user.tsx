"use client";
// Generated from icons/motion/file-user.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileUser as FileUserStatic } from "@/registry/default/components/icons/file-user";

export const FileUser = /* @__PURE__ */ createAnimatedIcon(FileUserStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [3],
      run: [
        [0],
        [0.14, -1.4],
        [0.32, -1.4],
        [0.48, 1.4],
        [0.66, 1.4],
        [0.82, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 22],
      run: [
        [0],
        [0.14, 0.4, 0, 0, 0.84, 1],
        [0.32, 0.4, 0, 0, 0.84, 1],
        [0.4],
        [0.48, -0.4, 0, 0, 0.84, 1],
        [0.66, -0.4, 0, 0, 0.84, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0, 1],
      origin: [12, 22],
      run: [
        [0],
        [0.16],
        [0.23, 0, 0, 0, 1.02, 0.92],
        [0.34],
        [0.5],
        [0.57, 0, 0, 0, 1.02, 0.92],
        [0.7, 0, 0, 0, 1, 1.01],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { FileUser as FileUserIcon };
