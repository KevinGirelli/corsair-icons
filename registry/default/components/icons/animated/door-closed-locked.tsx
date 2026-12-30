"use client";
// Generated from icons/motion/door-closed-locked.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { DoorClosedLocked as DoorClosedLockedStatic } from "@/registry/default/components/icons/door-closed-locked";

export const DoorClosedLocked = /* @__PURE__ */ createAnimatedIcon(DoorClosedLockedStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [20, 16],
      run: [
        [0],
        [0.11, 0, 0, 9],
        [0.21],
        [0.33, 0, 0, 11],
        [0.45, 0, 0, 12],
        [0.58],
        [0.78, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [4],
      origin: [18, 21],
      run: [
        [0],
        [0.45, 0, 0, 0, 1.01, 0.98],
        [0.59, 0, 0, 0, 1.03, 0.9],
        [0.78, 0, 0, 0, 0.99, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3],
      origin: [9, 12],
      run: [
        [0],
        [0.11, 0, 1],
        [0.21],
        [0.33, 0, 1.4],
        [0.45, 0, 1.2],
        [0.6, 0, -0.8],
        [0.79, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.45],
        [0.59, 0, 0.4],
        [0.7, -1, 0, -1],
        [0.82, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { DoorClosedLocked as DoorClosedLockedIcon };
