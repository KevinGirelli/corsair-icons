"use client";
// Generated from icons/motion/turtle.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Turtle as TurtleStatic } from "@/registry/default/components/icons/turtle";

export const Turtle = /* @__PURE__ */ createAnimatedIcon(TurtleStatic, {
  duration: 1500,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [12, 14],
      run: [
        [0],
        [0.14, 0.6],
        [0.28, 0.1],
        [0.43, 0.9],
        [0.58, 0.2],
        [0.74, 1.1],
        [0.88, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0, 1, 2],
      origin: [17, 10],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 0.97],
        [0.28],
        [0.43, 0, 0, 0, 1, 0.96],
        [0.58],
        [0.74, 0, 0, 0, 1, 0.91],
        [0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 18],
      run: [
        [0],
        [0.14, 0.3, -0.3],
        [0.28, 0.4],
        [0.43, 0.9, -0.4],
        [0.58, 1.05],
        [0.74, 1.05, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Turtle as TurtleIcon };
