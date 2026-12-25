"use client";
// Generated from icons/motion/navigation-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { NavigationOff as NavigationOffStatic } from "@/registry/default/components/icons/navigation-off";

export const NavigationOff = /* @__PURE__ */ createAnimatedIcon(NavigationOffStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [2, 2],
      run: [
        [0],
        [0.06, 0, 0, 0, 1, 1, 0],
        [0.1, 0, 0, 0, 0.15, 0.15, 0],
        [0.12, 0, 0, 0, 0.2],
        [0.28],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [1],
      origin: [18, 6],
      run: [
        [0],
        [0.22],
        [0.38, 1.1, -0.9, 11],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [7, 14],
      run: [
        [0],
        [0.24],
        [0.42, -1, 0.9, -10],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { NavigationOff as NavigationOffIcon };
