"use client";
// Generated from icons/motion/test-tube.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TestTube as TestTubeStatic } from "@/registry/default/components/icons/test-tube";

export const TestTube = /* @__PURE__ */ createAnimatedIcon(TestTubeStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 16],
      run: [
        [0],
        [0.13, 0, 1.6],
        [0.28, 0, 0.5],
        [0.43, 0, -0.8],
        [0.57, 0, -1.4],
        [0.75, 0, -3],
        [0.89, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.13, 0, 0.3],
        [0.28, -0.7],
        [0.37, 0.7],
        [0.57, -0.9],
        [0.66, 0.9],
        [0.78, 0, -1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { TestTube as TestTubeIcon };
