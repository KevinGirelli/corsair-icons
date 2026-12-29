"use client";
// Generated from icons/motion/hand-grab.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { HandGrab as HandGrabStatic } from "@/registry/default/components/icons/hand-grab";

export const HandGrab = /* @__PURE__ */ createAnimatedIcon(HandGrabStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.12, 0, 1.3],
        [0.24, 0, 1.5],
        [0.36, 0, 1.9],
        [0.5, 0, 2],
        [0.66, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.12, 0, 0.3],
        [0.24, 0, 1.7],
        [0.36, 0, 1.9],
        [0.5, 0, 2],
        [0.66, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.12, 0, 0.3],
        [0.24, 0, 0.7],
        [0.36, 0, 2],
        [0.5, 0, 2],
        [0.66, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3, 4],
      run: [
        [0],
        [0.12, 0, 0.3],
        [0.24, 0, 0.7],
        [0.36, 0, 1.1],
        [0.5, 0, 1.2],
        [0.66, 0, -1.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { HandGrab as HandGrabIcon };
