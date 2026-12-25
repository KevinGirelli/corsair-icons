"use client";
// Generated from icons/motion/summary.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Summary as SummaryStatic } from "@/registry/default/components/icons/summary";

export const Summary = /* @__PURE__ */ createAnimatedIcon(SummaryStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.2, 0, 2.2],
        [0.56, 0, 2.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [4],
      run: [
        [0],
        [0.05],
        [0.3, 0, 1.5],
        [0.56, 0, 1.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.2],
        [0.4, 0, 1],
        [0.56, 0, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [3, 19],
      run: [
        [0],
        [0.28],
        [0.56, 0, 0, 0, 1.12, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.28],
        [0.56, 2.16],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Summary as SummaryIcon };
