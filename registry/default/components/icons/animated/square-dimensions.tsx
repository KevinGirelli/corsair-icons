"use client";
// Generated from icons/motion/square-dimensions.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareDimensions as SquareDimensionsStatic } from "@/registry/default/components/icons/square-dimensions";

export const SquareDimensions = /* @__PURE__ */ createAnimatedIcon(SquareDimensionsStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [7, 7],
      run: [
        [0],
        [0.14, 0.8, 0.8],
        [0.28, -0.2, -0.2],
        [0.42, 0.9, 0.9],
        [0.56, -0.2, -0.2],
        [0.75, 0, 0, 0, 1.15],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [2],
      origin: [17, 17],
      run: [
        [0],
        [0.14, -0.8, -0.8],
        [0.28, 0.2, 0.2],
        [0.42, -0.9, -0.9],
        [0.56, 0.2, 0.2],
        [0.75, 0, 0, 0, 1.15],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.98],
        [0.28, 0, 0, 0, 1.03],
        [0.42, 0, 0, -7, 0.98],
        [0.56, 0, 0, 3],
        [0.75, 0, 0, 0, 1.05],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { SquareDimensions as SquareDimensionsIcon };
