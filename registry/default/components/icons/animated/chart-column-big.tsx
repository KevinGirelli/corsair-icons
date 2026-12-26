"use client";
// Generated from icons/motion/chart-column-big.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChartColumnBig as ChartColumnBigStatic } from "@/registry/default/components/icons/chart-column-big";

export const ChartColumnBig = /* @__PURE__ */ createAnimatedIcon(ChartColumnBigStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [9, 17],
      run: [
        [0],
        [0.1, 0, 0, 0, 0.96, 1.18],
        [0.18, 0, 0, 0, 1.07, 0.87],
        [0.28],
        [0.48, 0, 0, 0, 1.06, 0.87],
        [0.62, 0, 0, 0, 1.06, 0.87],
        [0.74, 0, 0, 0, 0.98, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [17, 17],
      run: [
        [0],
        [0.2],
        [0.3, 0, 0, 0, 0.96, 1.18],
        [0.38, 0, 0, 0, 1.06, 0.87],
        [0.62, 0, 0, 0, 1.06, 0.87],
        [0.74, 0, 0, 0, 0.98, 1.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { ChartColumnBig as ChartColumnBigIcon };
