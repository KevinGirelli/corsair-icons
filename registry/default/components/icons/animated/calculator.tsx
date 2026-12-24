"use client";
// Generated from icons/motion/calculator.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Calculator as CalculatorStatic } from "@/registry/default/components/icons/calculator";

export const Calculator = /* @__PURE__ */ createAnimatedIcon(CalculatorStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [16, 6],
      run: [
        [0],
        [0.08, 0, 0, 0, 1, 1, 0],
        [0.18, 0, 0, 0, 0.25, 1, 0],
        [0.21, 0, 0, 0, 0.25, 1],
        [0.4, 0, 0, 0, 0.5, 1],
        [0.57, 0, 0, 0, 0.75, 1],
        [0.76],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.8, 0, 0.2, 1)", "cubic-bezier(0.8, 0, 0.2, 1)", "cubic-bezier(0.8, 0, 0.2, 1)", ""],
    },
    {
      parts: [5],
      origin: "center",
      run: [
        [0],
        [0.06],
        [0.198, 0, 0, 0, 0.62],
        [0.3636, 0, 0, 0, 1.5],
        [0.52],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [6],
      origin: "center",
      run: [
        [0],
        [0.22],
        [0.358, 0, 0, 0, 0.62],
        [0.5236, 0, 0, 0, 1.5],
        [0.68],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [3],
      origin: "center",
      run: [
        [0],
        [0.38],
        [0.518, 0, 0, 0, 0.62],
        [0.6836, 0, 0, 0, 1.5],
        [0.84],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [16, 16],
      run: [
        [0],
        [0.54],
        [0.678, 0, 0, 0, 0.85, 0.6],
        [0.8252, 0, 0, 0, 1.15, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
  still: ["filled"],
});
export { Calculator as CalculatorIcon };
