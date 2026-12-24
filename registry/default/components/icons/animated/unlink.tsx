"use client";
// Generated from icons/motion/unlink.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Unlink as UnlinkStatic } from "@/registry/default/components/icons/unlink";

export const Unlink = /* @__PURE__ */ createAnimatedIcon(UnlinkStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.24, -0.6, 0.6],
        [0.42, 1.6, -1.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.24, 0.6, -0.6],
        [0.42, -1.6, 1.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [8, 5],
      run: [
        [0],
        [0.24, 0, 0, 0, 1, 0.35],
        [0.46, 0, -0.8, 0, 1, 1.25],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [5, 8],
      run: [
        [0],
        [0.24, 0, 0, 0, 0.35, 1],
        [0.46, -0.8, 0, 0, 1.25, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [4],
      origin: [16, 19],
      run: [
        [0],
        [0.24, 0, 0, 0, 1, 0.35],
        [0.46, 0, 0.8, 0, 1, 1.25],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [5],
      origin: [19, 16],
      run: [
        [0],
        [0.24, 0, 0, 0, 0.35, 1],
        [0.46, 0.8, 0, 0, 1.25, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Unlink as UnlinkIcon };
