"use client";
// Generated from icons/motion/door-open.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { DoorOpen as DoorOpenStatic } from "@/registry/default/components/icons/door-open";

export const DoorOpen = /* @__PURE__ */ createAnimatedIcon(DoorOpenStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      origin: [10.5, 12],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.94, 1],
        [0.23, 0, 0, 0, 1.01, 1],
        [0.35, 0, 0, 0, 0.91, 1],
        [0.48, 0, 0, 0, 1.03, 1],
        [0.61, 0, 0, 0, 0.88, 1],
        [0.79, 0, 0, 0, 0.97, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [4],
      origin: [22, 21],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.08, 1],
        [0.23],
        [0.35, 0, 0, 0, 1.12, 1],
        [0.48],
        [0.61, 0, 0, 0, 1.14, 1],
        [0.79, 0, 0, 0, 1.04, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      origin: [5, 21],
      run: [
        [0],
        [0.48, 0, 0, 0.5],
        [0.62, -1, 0, -1.5],
        [0.8, 0.3, 0, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { DoorOpen as DoorOpenIcon };
