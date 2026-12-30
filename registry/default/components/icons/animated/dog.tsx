"use client";
// Generated from icons/motion/dog.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Dog as DogStatic } from "@/registry/default/components/icons/dog";

export const Dog = /* @__PURE__ */ createAnimatedIcon(DogStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      origin: [12, 19],
      run: [
        [0],
        [0.14, 0, 0, -6],
        [0.3, 0, 0, -5.5],
        [0.46, 0, 0, 6.5],
        [0.6, 0, 0, 6],
        [0.78, 0, 0.3, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [4],
      origin: [12, 11],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 1.02],
        [0.3, 0, 0, 0, 1, 0.97],
        [0.46, 0, 0, 0, 1, 1.02],
        [0.6, 0, 0, 0, 1, 1.03],
        [0.78, 0, 0, 0, 1, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1, 3],
      origin: [12, 14.2],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 0.94],
        [0.3],
        [0.46, 0, 0, 0, 1, 0.9],
        [0.6],
        [0.78, 0, 0, 0, 1, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Dog as DogIcon };
