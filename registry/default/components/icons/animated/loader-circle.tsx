"use client";
// Generated from icons/motion/loader-circle.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LoaderCircle as LoaderCircleStatic } from "@/registry/default/components/icons/loader-circle";

export const LoaderCircle = /* @__PURE__ */ createAnimatedIcon(LoaderCircleStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1300,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [1, 0, 0, 216],
      ],
      easing: ["linear"],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.5, 0, 0, 144],
        [1, 0, 0, 144],
      ],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.5, 0, 0, 96],
        [1, 0, 0, 144],
      ],
    },
    {
      parts: [3],
      origin: [12, 12],
      run: [
        [0],
        [0.5, 0, 0, 48],
        [1, 0, 0, 144],
      ],
    },
    {
      parts: [4],
      origin: [12, 12],
      run: [
        [0],
        [0.5],
        [1, 0, 0, 144],
      ],
    },
    {
      parts: [0],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
    },
  ],
  add: [
    [
      "path",
      { d: "M21 12a9 9 0 0 1-6.219 8.56", opacity: "0" },
    ],
    [
      "path",
      { d: "M14.781 20.56a9 9 0 0 1-10.062-3.27", opacity: "0" },
    ],
    [
      "path",
      { d: "M4.719 17.29a9 9 0 0 1 0-10.58", opacity: "0" },
    ],
    [
      "path",
      { d: "M4.719 6.71a9 9 0 0 1 10.062-3.27", opacity: "0" },
    ],
  ],
});
export { LoaderCircle as LoaderCircleIcon };
