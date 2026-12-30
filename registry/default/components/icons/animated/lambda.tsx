"use client";
// Generated from icons/motion/lambda.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Lambda as LambdaStatic } from "@/registry/default/components/icons/lambda";

export const Lambda = /* @__PURE__ */ createAnimatedIcon(LambdaStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [11.38, 10],
      run: [
        [0],
        [0.14, 0, 0, 16],
        [0.29, 0, 0, -10],
        [0.44, 0, 0, 20],
        [0.58, 0, 0, -12],
        [0.76, 0, 0, 26],
        [0.9, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.14, 0.8, 0, 2],
        [0.29, -0.2, 0, -2],
        [0.44, 1.1, 0, 3],
        [0.58, -0.2, 0, -3],
        [0.76, 0, -1, -5],
        [0.9, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Lambda as LambdaIcon };
