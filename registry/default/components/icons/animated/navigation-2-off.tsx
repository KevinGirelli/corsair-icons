"use client";
// Generated from icons/motion/navigation-2-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Navigation2Off as Navigation2OffStatic } from "@/registry/default/components/icons/navigation-2-off";

export const Navigation2Off = /* @__PURE__ */ createAnimatedIcon(Navigation2OffStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      run: [
        [0],
        [0.12, 0, 1.1],
        [0.24, 0, -1.9],
        [0.36, 0, 0.7],
        [0.48, 0, -1.9],
        [0.6, 0, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.18],
        [0.24, 0.75, -0.75],
        [0.34],
        [0.4],
        [0.48, 0.75, -0.75],
        [0.58],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Navigation2Off as Navigation2OffIcon };
