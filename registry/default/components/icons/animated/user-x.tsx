"use client";
// Generated from icons/motion/user-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UserX as UserXStatic } from "@/registry/default/components/icons/user-x";

export const UserX = /* @__PURE__ */ createAnimatedIcon(UserXStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.12, 0.3, -1.8],
        [0.21, 0.4, -1.8],
        [0.36, 0.5, 1.2],
        [0.46, 0.6, 1.2],
        [0.62, -0.8, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [9, 21],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1.12],
        [0.21, 0, 0, 0, 1, 1.14],
        [0.36, 0, 0, 0, 1, 0.82],
        [0.46, 0, 0, 0, 1, 0.82],
        [0.62, 0, 0, 0, 1, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [2, 3],
      origin: [19.5, 10.5],
      run: [
        [0],
        [0.04],
        [0.16, 0, -1.9],
        [0.26, 0, -1.9],
        [0.41, 0.5, 1.6],
        [0.5, 0.5, 1.6],
        [0.64, 0.5, 0, 10, 1.1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { UserX as UserXIcon };
