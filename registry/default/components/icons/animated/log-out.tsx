"use client";
// Generated from icons/motion/log-out.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LogOut as LogOutStatic } from "@/registry/default/components/icons/log-out";

export const LogOut = /* @__PURE__ */ createAnimatedIcon(LogOutStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [9, 12],
      run: [
        [0],
        [0.22, -0.6, 0, 0, 0.717, 1],
        [0.46, 5, 0, 0, 0.8, 1],
        [0.54, 4, 0, 0, 0.867, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
    {
      parts: [0],
      origin: [21, 12],
      run: [
        [0],
        [0.22, -4, 0, 0, 1, 1.1],
        [0.46, 2.6, 0, 0, 1, 0.86],
        [0.54, 2.4, 0, 0, 1, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
    {
      parts: [2],
      origin: [3, 12],
      run: [
        [0],
        [0.24],
        [0.4224, -1.2, 0, 0, 1.08, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { LogOut as LogOutIcon };
