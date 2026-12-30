"use client";
// Generated from icons/motion/beaker.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Beaker as BeakerStatic } from "@/registry/default/components/icons/beaker";

export const Beaker = /* @__PURE__ */ createAnimatedIcon(BeakerStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 14],
      run: [
        [0],
        [0.12, 0, -1, 3],
        [0.26, 0, 0.4, -3],
        [0.4, 0, -1.4, 5],
        [0.53, 0, 0.5, -4],
        [0.72, 0, -3, -7],
        [0.87, 0, 0.7, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.4, 0, 0, 2],
        [0.53, 0, 0, -1.5],
        [0.72, 0, -1, 3],
        [0.87, 0, 0.2, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Beaker as BeakerIcon };
