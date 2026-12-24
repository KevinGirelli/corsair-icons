"use client";
// Generated from icons/motion/dock.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Dock as DockStatic } from "@/registry/default/components/icons/dock";

export const Dock = /* @__PURE__ */ createAnimatedIcon(DockStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 16],
      run: [
        [0],
        [0.16, 0, 1.1, 0, 0.8, 1, 0],
        [0.26, 0, 1.1, 0, 0.6, 1, 0],
        [0.3, 0, 0.8, 0, 0.68, 1],
        [0.52, 0, -1.6, 0, 1.14, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.42],
        [0.58, 0, -1.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Dock as DockIcon };
