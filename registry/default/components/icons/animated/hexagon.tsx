"use client";
// Generated from icons/motion/hexagon.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Hexagon as HexagonStatic } from "@/registry/default/components/icons/hexagon";

export const Hexagon = /* @__PURE__ */ createAnimatedIcon(HexagonStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, 14],
        [0.25, 0, 0, 3],
        [0.38, 0, 0, 20],
        [0.5, 0, 0, -6],
        [0.69, 0, 0, 42, 0.93],
        [0.86, 0, 0, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0.4],
        [0.25],
        [0.38, 0, 0.5],
        [0.5],
        [0.69, 0, -1.2],
        [0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Hexagon as HexagonIcon };
