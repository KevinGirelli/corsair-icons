"use client";
// Generated from icons/motion/navigation-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Navigation2 as Navigation2Static } from "@/registry/default/components/icons/navigation-2";

export const Navigation2 = /* @__PURE__ */ createAnimatedIcon(Navigation2Static, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 15],
      run: [
        [0],
        [0.2, -1.8, 0, -14],
        [0.46, 1.8, 0, 14],
        [0.68, 0, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { Navigation2 as Navigation2Icon };
