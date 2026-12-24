"use client";
// Generated from icons/motion/smartphone.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Smartphone as SmartphoneStatic } from "@/registry/default/components/icons/smartphone";

export const Smartphone = /* @__PURE__ */ createAnimatedIcon(SmartphoneStatic, {
  duration: 800,
  easing: "linear",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.07, 0, 0, -6],
        [0.16, 0, 0, 6],
        [0.25, 0, 0, -5],
        [0.34],
        [0.5, 0, 0, 6],
        [0.6, 0, 0, -5],
        [1],
      ],
    },
    {
      parts: [2],
      origin: "center",
      run: [
        [0, 0, 0, 0, 1, 0.4, 0],
        [0.12],
        [0.34, -0.4, 0, 0, 1, 0.4, 0],
        [0.44, 0, 0, 0, 1, 0.4, 0],
        [0.56],
        [0.8, -0.4, 0, 0, 1, 0.4, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [3],
      origin: "center",
      run: [
        [0, 0, 0, 0, 1, 0.4, 0],
        [0.12],
        [0.34, 0.4, 0, 0, 1, 0.4, 0],
        [0.44, 0, 0, 0, 1, 0.4, 0],
        [0.56],
        [0.8, 0.4, 0, 0, 1, 0.4, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
  add: [
    [
      "path",
      { d: "M1.6 9.5v5", opacity: "0" },
    ],
    [
      "path",
      { d: "M22.4 9.5v5", opacity: "0" },
    ],
  ],
  apart: 2,
  map: { filled: [0, 1, 1, 2] },
});
export { Smartphone as SmartphoneIcon };
