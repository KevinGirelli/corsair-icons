"use client";
// Generated from icons/motion/watch.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Watch as WatchStatic } from "@/registry/default/components/icons/watch";

export const Watch = /* @__PURE__ */ createAnimatedIcon(WatchStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      origin: [12, 21],
      run: [
        [0],
        [0.08, 0, 0, -6],
        [0.2],
        [0.28],
        [0.36, 0, 0, -7],
        [0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0, 0, 0, -360],
        [0.07, 0, 0, -360],
        [0.14, 0, 0, -346],
        [0.24, 0, 0, -366],
        [0.34, 0, 0, -360],
        [0.78, 0, 0, 14],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.5, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Watch as WatchIcon };
