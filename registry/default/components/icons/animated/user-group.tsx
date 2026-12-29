"use client";
// Generated from icons/motion/user-group.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UserGroup as UserGroupStatic } from "@/registry/default/components/icons/user-group";

export const UserGroup = /* @__PURE__ */ createAnimatedIcon(UserGroupStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [5],
      origin: [6, 13],
      run: [
        [0],
        [0.1, 0, 0.6],
        [0.26, 0, -1.8],
        [0.42, 0, -1.2],
        [0.58, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [3, 13],
      run: [
        [0],
        [0.1, 0, 0, 0, 1, 0.88],
        [0.26, 0, -1.3],
        [0.4, 0, -0.9],
        [0.56, 0, 0, 0, 1, 0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [12, 14],
      run: [
        [0],
        [0.14],
        [0.23, 0, 0.7],
        [0.42, 0, -1.1],
        [0.54, 0, -0.8],
        [0.68, 0, 0.7],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.14],
        [0.23, 0, 0, 0, 1, 0.82],
        [0.42, 0, -1.1],
        [0.54, 0, -0.8],
        [0.68, 0, 0, 0, 1, 0.84],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", "", "", 0.5],
    },
    {
      parts: [4],
      origin: [18, 13],
      run: [
        [0],
        [0.28],
        [0.38, 0, 0.2],
        [0.56, 0, -1.8],
        [0.66, 0, -1.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [21, 13],
      run: [
        [0],
        [0.28],
        [0.38, 0, 0, 0, 1, 0.88],
        [0.56, 0, -1.3],
        [0.66, 0, -1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", "", 0.5],
    },
  ],
});
export { UserGroup as UserGroupIcon };
