"use client";
// Generated from icons/motion/test-tubes.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TestTubes as TestTubesStatic } from "@/registry/default/components/icons/test-tubes";

export const TestTubes = /* @__PURE__ */ createAnimatedIcon(TestTubesStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: [6.5, 12],
      run: [
        [0],
        [0.13, 0, -1.2],
        [0.27, 0, 0.4],
        [0.42, 0, -1.5],
        [0.56, 0, 0.3],
        [0.77, 0, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [4],
      origin: [6.5, 16],
      run: [
        [0],
        [0.13, 0, -0.3],
        [0.27, 0, 0.3],
        [0.42, 0, -0.5],
        [0.56, 0, 1.1],
        [0.77, 0, 1.9],
        [0.9, 0, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1, 3],
      origin: [17.5, 12],
      run: [
        [0],
        [0.13, 0, 0.3],
        [0.27, 0, -1.3],
        [0.42, 0, 0.4],
        [0.56, 0, -1.5],
        [0.77, 0, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [5],
      origin: [17.5, 16],
      run: [
        [0],
        [0.13, 0, 0.3],
        [0.27, 0, -0.3],
        [0.42, 0, 0.6],
        [0.56, 0, -0.5],
        [0.77, 0, 1.9],
        [0.9, 0, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { TestTubes as TestTubesIcon };
