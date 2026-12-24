"use client";
// Generated from icons/motion/construction.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Construction as ConstructionStatic } from "@/registry/default/components/icons/construction";

export const Construction = /* @__PURE__ */ createAnimatedIcon(ConstructionStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0, 5, 6, 7],
      run: [
        [0],
        [0.18, 0, -1.2],
        [0.32, 0, 0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [1, 2],
      origin: [12, 21],
      run: [
        [0],
        [0.18, 0, 0, 0, 1, 1.171],
        [0.32, 0, 0, 0, 1, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [4],
      origin: [7, 6],
      run: [
        [0],
        [0.18, 0, -1.2],
        [0.32, 0, 0.7, 0, 1, 0.4],
        [0.46, 0, 0, 0, 1, 1.25],
        [0.6, 0, 0, 0, 1, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [17, 6],
      run: [
        [0],
        [0.18, 0, -1.2],
        [0.32, 0, 0.7],
        [0.46, 0, 0, 0, 1, 0.4],
        [0.6, 0, 0, 0, 1, 1.25],
        [0.74, 0, 0, 0, 1, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "", "", 0.5],
    },
  ],
});
export { Construction as ConstructionIcon };
