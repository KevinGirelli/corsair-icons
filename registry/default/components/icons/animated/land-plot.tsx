"use client";
// Generated from icons/motion/land-plot.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LandPlot as LandPlotStatic } from "@/registry/default/components/icons/land-plot";

export const LandPlot = /* @__PURE__ */ createAnimatedIcon(LandPlotStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.11, 0, 0, 12],
        [0.22, 0, 0, 3],
        [0.34, 0, 0, -12],
        [0.46, 0, -1.3],
        [0.6],
        [0.8, 0, -0.4, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [1, 2, 3],
      origin: [12, 16],
      run: [
        [0],
        [0.46, 0, 0, 0, 1, 1.01],
        [0.61, 0, 0, 0, 1.03, 0.9],
        [0.8, 0, 0, 0, 0.99, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.22, 0, 0, -0.5],
        [0.34, 0, 0, 1],
        [0.47],
        [0.61, 0, 1],
        [0.82, 0, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { LandPlot as LandPlotIcon };
