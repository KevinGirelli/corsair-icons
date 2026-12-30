"use client";
// Generated from icons/motion/vector-polygon.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { VectorPolygon as VectorPolygonStatic } from "@/registry/default/components/icons/vector-polygon";

export const VectorPolygon = /* @__PURE__ */ createAnimatedIcon(VectorPolygonStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3, 4, 5, 6, 7],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 12],
        [0.28, 0, 0, -10, 0.96, 1.02],
        [0.42, 0, 0, 20, 0.95],
        [0.56, 0, 0, -16],
        [0.75, 0, 0, 30, 0.88],
        [0.9, 0, 0, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, -0.6],
        [0.28, 0.6],
        [0.42, -0.8],
        [0.56, 0.8],
        [0.75, 0, -1],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { VectorPolygon as VectorPolygonIcon };
