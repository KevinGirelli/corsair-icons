"use client";
// Generated from icons/motion/layers-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Layers2 as Layers2Static } from "@/registry/default/components/icons/layers-2";

export const Layers2 = /* @__PURE__ */ createAnimatedIcon(Layers2Static, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.2, 2.6, -1.5],
        [0.46, 2.6, -1.5],
        [0.64, -0.8, -0.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.1],
        [0.32, -2.4, 1.4],
        [0.5, -2.4, 1.4],
        [0.68, 0.8, 0.1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { Layers2 as Layers2Icon };
