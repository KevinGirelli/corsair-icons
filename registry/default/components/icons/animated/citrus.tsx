"use client";
// Generated from icons/motion/citrus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Citrus as CitrusStatic } from "@/registry/default/components/icons/citrus";

export const Citrus = /* @__PURE__ */ createAnimatedIcon(CitrusStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3],
      origin: [14, 10],
      run: [
        [0],
        [0.11, 0, 0, 0, 0.96],
        [0.22, 0, 0, 0, 1.01],
        [0.33, 0, 0, 0, 0.93],
        [0.44, 0, 0, 0, 1.01],
        [0.57, 0, 0, 0, 0.85],
        [0.73, 0, 0, 0, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [14, 10],
      run: [
        [0],
        [0.11, 0, 0, 0, 0.98],
        [0.33, 0, 0, 0, 0.97],
        [0.57, 0, 0, 0, 0.92],
        [0.73, 0, 0, 0, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [14, 10],
      run: [
        [0],
        [0.11, 0, 0, -2],
        [0.22, 0, 0, 1],
        [0.33, 0, 0, -3.5],
        [0.44, 0, 0, 1.5],
        [0.57, 0, 0, -6.5],
        [0.73, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Citrus as CitrusIcon };
