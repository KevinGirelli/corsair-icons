"use client";
// Generated from icons/motion/road.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Road as RoadStatic } from "@/registry/default/components/icons/road";

export const Road = /* @__PURE__ */ createAnimatedIcon(RoadStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 3],
      run: [
        [0],
        [0.08, 0, 0, 0, 1, 1.1],
        [0.17, 0, 0, 0, 1, 0.9],
        [0.29, 0, 0, 0, 1, 1.1],
        [0.4, 0, 0, 0, 1, 0.9],
        [0.55, 0, 0, 0, 1, 1.1],
        [0.74, 0, 0, 0, 1, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [2],
      origin: [12, 10.5],
      run: [
        [0],
        [0.13, 0, 1.3],
        [0.21, 0, -0.6],
        [0.34, 0, 1.4],
        [0.44, 0, -0.6],
        [0.6, 0, 1.5],
        [0.8, 0, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.17, 0, 0, 0, 1, 0.9],
        [0.26, 0, 0, 0, 1, 1.1],
        [0.38, 0, 0, 0, 1, 0.9],
        [0.49, 0, 0, 0, 1, 1.1],
        [0.65, 0, 0, 0, 1, 0.9],
        [0.83, 0, 0, 0, 1, 1.03],
        [1],
      ],
      easing: ["", "", "", "", "", "", 0.7],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.47, 0, 0.4, 0, 1.01, 0.99],
        [0.6, 0, -1.1, 0, 0.99, 1.03],
        [0.78, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { Road as RoadIcon };
