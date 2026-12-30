"use client";
// Generated from icons/motion/cylinder.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Cylinder as CylinderStatic } from "@/registry/default/components/icons/cylinder";

export const Cylinder = /* @__PURE__ */ createAnimatedIcon(CylinderStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 5],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.99, 1.06],
        [0.26, 0, 0, 0, 1, 0.88],
        [0.39, 0, 0, 0, 0.99, 1.06],
        [0.52, 0, 0, 0, 1, 0.84],
        [0.71, 0, 0, 0, 1, 1.12],
        [0.88, 0, 0, 0, 1, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.13, 0, 0, 3],
        [0.26, 0, 0, -3],
        [0.39, 0, 0, 5],
        [0.52, 0, 0, -5],
        [0.71, 0, -1.3, 3],
        [0.88, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Cylinder as CylinderIcon };
