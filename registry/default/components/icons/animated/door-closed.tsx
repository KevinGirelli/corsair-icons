"use client";
// Generated from icons/motion/door-closed.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { DoorClosed as DoorClosedStatic } from "@/registry/default/components/icons/door-closed";

export const DoorClosed = /* @__PURE__ */ createAnimatedIcon(DoorClosedStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [9, 12],
      run: [
        [0],
        [0.09, 0, 1.2],
        [0.18],
        [0.28, 0, 1.6],
        [0.38],
        [0.5, 0, 0.3],
        [0.7, 0, -0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.48],
        [0.57, -1.1, 0, -1],
        [0.65, 0.4],
        [0.73, -1.2, 0, -1],
        [0.82, 0.4],
        [0.91, -0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { DoorClosed as DoorClosedIcon };
