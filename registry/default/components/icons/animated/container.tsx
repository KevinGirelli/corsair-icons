"use client";
// Generated from icons/motion/container.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Container as ContainerStatic } from "@/registry/default/components/icons/container";

export const Container = /* @__PURE__ */ createAnimatedIcon(ContainerStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, -1.4],
        [0.26, -0.872, -1.538, 5],
        [0.39, 0.872, -1.538, -5],
        [0.52, 0, -1.5],
        [0.65, 0, 1.6, 0, 1.03, 0.93],
        [0.8, 0, -0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.7],
    },
    {
      parts: [3],
      origin: [14, 15.75],
      run: [
        [0],
        [0.13, 0, -1.4],
        [0.26, -0.578, -1.672, 5],
        [0.39, 0.623, -1.328, -5],
        [0.52, 0, -1.5],
        [0.65, 0.678, 1.014, 0, 1.03, 0.93],
        [0.8, -0.4, -0.268],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.7],
    },
    {
      parts: [4],
      origin: [18, 13.45],
      run: [
        [0],
        [0.13, 0, -1.4],
        [0.26, -0.518, -1.256, 5],
        [0.39, 0.521, -1.747, -5],
        [0.52, 0, -1.5],
        [0.65, 0.674, 1.24, 0, 1.03, 0.93],
        [0.8, -0.32, -0.314],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.7],
    },
  ],
});
export { Container as ContainerIcon };
