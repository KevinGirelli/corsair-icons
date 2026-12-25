"use client";
// Generated from icons/motion/printer-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PrinterX as PrinterXStatic } from "@/registry/default/components/icons/printer-x";

export const PrinterX = /* @__PURE__ */ createAnimatedIcon(PrinterXStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.12, 0, 1.2],
        [0.32, 0, 1.1],
        [0.44, 0, 2],
        [0.62, 0, 1.9],
        [0.76, 0, -0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [1, 2],
      origin: [19, 19],
      run: [
        [0],
        [0.12],
        [0.2, 0.6, 0, -13],
        [0.29, 0.6, 0, 13],
        [0.4],
        [0.5, 0.8, 0.4, -14, 1.08],
        [0.6, 0.8, 0.4, 14, 1.08],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.44],
        [0.54, -1, 0, -4],
        [0.64, 1, 0, 4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { PrinterX as PrinterXIcon };
