"use client";
// Generated from icons/motion/printer.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Printer as PrinterStatic } from "@/registry/default/components/icons/printer";

export const Printer = /* @__PURE__ */ createAnimatedIcon(PrinterStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 9],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1.12],
        [0.32, 0, 0, 0, 1, 0.8],
        [0.6, 0, 0, 0, 1, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      origin: [12, 20],
      run: [
        [0],
        [0.18],
        [0.28, 0, 0, -6],
        [0.38, 0, 0, 6],
        [0.48, 0, 0, -6],
        [0.58, 0, 0, 4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 14],
      run: [
        [0],
        [0.3],
        [0.62, 0, 0, 0, 1, 1.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
  ],
});
export { Printer as PrinterIcon };
