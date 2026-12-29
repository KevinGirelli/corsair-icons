"use client";
// Generated from icons/motion/database.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Database as DatabaseStatic } from "@/registry/default/components/icons/database";

export const Database = /* @__PURE__ */ createAnimatedIcon(DatabaseStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 22],
      run: [
        [0],
        [0.1, 0, 0, 0, 1, 0.93],
        [0.2, 0, 0, 0, 1, 1.03],
        [0.31, 0, 0, 0, 1, 0.9],
        [0.45, 0, 0, 6],
        [0.59, 0, 0, -6],
        [0.73, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [0],
      origin: [12, 5],
      run: [
        [0],
        [0.1, 0, 1.19, 0, 1, 0.93],
        [0.2, 0, -0.51, 0, 1, 1.03],
        [0.31, 0, 1.7, 0, 1, 0.9],
        [0.45, 1.777, 0.093, 9.5],
        [0.59, -1.777, 0.093, -9.5],
        [0.73, 0.89, 0.023, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.1, 0, 0.7, 0, 1, 0.93],
        [0.2, 0, -0.3, 0, 1, 1.03],
        [0.31, 0, 1, 0, 1, 0.9],
        [0.45, 1.045, 0.055, 8],
        [0.59, -1.045, 0.055, -8],
        [0.73, 0.523, 0.014, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
  ],
});
export { Database as DatabaseIcon };
