"use client";
// Generated from icons/motion/scan.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Scan as ScanStatic } from "@/registry/default/components/icons/scan";

export const Scan = /* @__PURE__ */ createAnimatedIcon(ScanStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.18, 1.3, 1.3],
        [0.7, 1.3, 1.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.18, -1.3, 1.3],
        [0.7, -1.3, 1.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.18, -1.3, -1.3],
        [0.7, -1.3, -1.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.18, 1.3, -1.3],
        [0.7, 1.3, -1.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [4],
      origin: [12, 12],
      run: [
        [0, 0, -4.4, 0, 0.4, 1, 0],
        [0.12, 0, -4.4, 0, 0.4, 1, 0],
        [0.22, 0, -4.4],
        [0.46, 0, 4.4],
        [0.7, 0, -4.4],
        [0.8, 0, -4.4, 0, 0.4, 1, 0],
        [1, 0, -4.4, 0, 0.4, 1, 0],
      ],
      easing: ["steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
  add: [
    [
      "path",
      { d: "M7.5 12h9", opacity: "0" },
    ],
  ],
});
export { Scan as ScanIcon };
