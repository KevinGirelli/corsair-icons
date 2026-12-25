"use client";
// Generated from icons/motion/list-clock.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ListClock as ListClockStatic } from "@/registry/default/components/icons/list-clock";

export const ListClock = /* @__PURE__ */ createAnimatedIcon(ListClockStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [16, 15.2],
      run: [
        [0, 0, 0, -360],
        [0.06, 0, 0, -360],
        [0.2, 0, 0, -240],
        [0.32, 0, 0, -240],
        [0.46, 0, 0, -120],
        [0.58, 0, 0, -120],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.7],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.12],
        [0.24, 1.7],
        [0.36, 1.4],
        [0.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.38],
        [0.5, -1.4],
        [0.62, -1.2],
        [0.76],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.62],
        [0.74, -1.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { ListClock as ListClockIcon };
