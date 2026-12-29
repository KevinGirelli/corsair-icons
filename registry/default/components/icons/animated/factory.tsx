"use client";
// Generated from icons/motion/factory.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Factory as FactoryStatic } from "@/registry/default/components/icons/factory";

export const Factory = /* @__PURE__ */ createAnimatedIcon(FactoryStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [8, 16],
      run: [
        [0],
        [0.1, 0, -1],
        [0.22, 0, 0.4],
        [0.5],
        [0.64, 0, -0.9],
        [0.8, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 16],
      run: [
        [0],
        [0.1],
        [0.21, 0, -1.2],
        [0.33, 0, 0.4],
        [0.54],
        [0.67, 0, -1.1],
        [0.82, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [16, 16],
      run: [
        [0],
        [0.21],
        [0.32, 0, -1.4],
        [0.44, 0, 0.4],
        [0.57],
        [0.7, 0, -1.1],
        [0.84, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.01, 0.98],
        [0.24, 0, 0, 0, 1.02, 0.96],
        [0.45, 0, 0, 0, 1.04, 0.91],
        [0.62, 0, 0, 0, 0.97, 1.07],
        [0.8, 0, 0, 0, 1.01, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Factory as FactoryIcon };
