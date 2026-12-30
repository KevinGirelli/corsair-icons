"use client";
// Generated from icons/motion/ice-cream-cone.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { IceCreamCone as IceCreamConeStatic } from "@/registry/default/components/icons/ice-cream-cone";

export const IceCreamCone = /* @__PURE__ */ createAnimatedIcon(IceCreamConeStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 7],
      run: [
        [0],
        [0.11, 0, 0, -4, 1, 0.95],
        [0.22, 0, 0, 2],
        [0.33, 0, 0, 5, 1, 0.93],
        [0.44, 0, 0, -2],
        [0.57, 0, 0, 0, 1, 0.88],
        [0.73, 0, 0, 0, 1, 1.09],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 11],
      run: [
        [0],
        [0.22, 0, 0, 0, 0.97, 1],
        [0.44, 0, 0, 0, 0.96, 1],
        [0.57, 0, 0, 0, 1, 0.91],
        [0.73, 0, 0, 0, 1, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.11, 0, 0, 5],
        [0.22, 0, 0, 2],
        [0.33, 0, 0, -6.5],
        [0.44, 0, 0, -2],
        [0.57, 0, 0.3],
        [0.73, 0, -0.6, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { IceCreamCone as IceCreamConeIcon };
