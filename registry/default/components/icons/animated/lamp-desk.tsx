"use client";
// Generated from icons/motion/lamp-desk.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LampDesk as LampDeskStatic } from "@/registry/default/components/icons/lamp-desk";

export const LampDesk = /* @__PURE__ */ createAnimatedIcon(LampDeskStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [9.09, 6.5],
      run: [
        [0],
        [0.12, 0.08, -0.5, 2.5],
        [0.23],
        [0.36, 0.17, -0.92, 4],
        [0.49, 0.17, -0.92, 4],
        [0.63, 0, 0, -9],
        [0.81],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [7, 22],
      run: [
        [0],
        [0.13, 0, 0, 2],
        [0.24],
        [0.37, 0, 0, 4],
        [0.49, 0, 0, 4],
        [0.63, -1, 0, -3.5],
        [0.81, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3],
      origin: [7, 18],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.04],
        [0.23],
        [0.36, 0, 0, 0, 1.08],
        [0.49, 0, 0, 0, 1.08],
        [0.63],
        [0.81],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { LampDesk as LampDeskIcon };
