"use client";
// Generated from icons/motion/towel-rack.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TowelRack as TowelRackStatic } from "@/registry/default/components/icons/towel-rack";

export const TowelRack = /* @__PURE__ */ createAnimatedIcon(TowelRackStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [14, 3],
      run: [
        [0],
        [0.13, 0, 0, 1, 1, 1.04],
        [0.24, 0, 0, 0, 1, 0.98],
        [0.37, 0, 0, -1.5, 1, 1.07],
        [0.49, 0, 0, 0, 1, 0.95],
        [0.64, 0, 0, 1.5, 1, 1.1],
        [0.82, 0, 0, 0, 1, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0, 2],
      origin: [12, 7],
      run: [
        [0],
        [0.13, 0, 0.3],
        [0.24, 0, -0.2],
        [0.37, 0, 0.5],
        [0.49, 0, -0.4],
        [0.64, 0, 1],
        [0.82, 0, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      origin: [12, 7],
      run: [
        [0],
        [0.24, 0, 0, -0.6],
        [0.49, 0, -1, -1.2],
        [0.64, 0, 0.4, 1],
        [0.82],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { TowelRack as TowelRackIcon };
