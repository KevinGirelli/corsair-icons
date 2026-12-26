"use client";
// Generated from icons/motion/chart-candlestick.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ChartCandlestick as ChartCandlestickStatic } from "@/registry/default/components/icons/chart-candlestick";

export const ChartCandlestick = /* @__PURE__ */ createAnimatedIcon(ChartCandlestickStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      run: [
        [0],
        [0.14, 0, -2.4],
        [0.22, 0, -1.8],
        [0.32, 0, -2.4],
        [0.44, 0, 0.6],
        [0.68, 0, 0.45],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [3, 4, 5],
      run: [
        [0],
        [0.14, 0, 1.6],
        [0.22, 0, 1.1],
        [0.32, 0, 1.6],
        [0.46, 0, -2.3],
        [0.56, 0, -1.6],
        [0.68, 0, -2.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { ChartCandlestick as ChartCandlestickIcon };
