"use client";
// Generated from icons/motion/shelving-unit.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ShelvingUnit as ShelvingUnitStatic } from "@/registry/default/components/icons/shelving-unit";

export const ShelvingUnit = /* @__PURE__ */ createAnimatedIcon(ShelvingUnitStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [10, 12],
      run: [
        [0],
        [0.12, 1.6],
        [0.22, 1.4],
        [0.34, 3],
        [0.49, 2.9],
        [0.64, -0.6],
        [0.82, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [14, 20],
      run: [
        [0],
        [0.09],
        [0.2, -1.6],
        [0.3, -1.4],
        [0.42, -3],
        [0.51, -2.9],
        [0.66, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.12, 0, 0, 0.8],
        [0.24, 0, 0, -0.8],
        [0.5],
        [0.64, 0, -1, -2.5],
        [0.82, 0, 0, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { ShelvingUnit as ShelvingUnitIcon };
