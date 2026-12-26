"use client";
// Generated from icons/motion/printer-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PrinterCheck as PrinterCheckStatic } from "@/registry/default/components/icons/printer-check";

export const PrinterCheck = /* @__PURE__ */ createAnimatedIcon(PrinterCheckStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 2, 3],
      run: [
        [0],
        [0.08, -1],
        [0.17, 0.8],
        [0.26, -1],
        [0.35, 0.8],
        [0.44],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [19, 17],
      run: [
        [0],
        [0.08, 0, 0, 0, 0.85],
        [0.46, 0, 0, 0, 0.8],
        [0.58, 0, 0, 0, 1.15],
        [0.68, 0, 0, 0, 0.92],
        [0.78, 0, 0, 0, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.44],
        [0.52, 0, 0, 0, 1.04, 0.94],
        [0.64, 0, -2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { PrinterCheck as PrinterCheckIcon };
