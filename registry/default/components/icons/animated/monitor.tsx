"use client";
// Generated from icons/motion/monitor.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Monitor as MonitorStatic } from "@/registry/default/components/icons/monitor";

export const Monitor = /* @__PURE__ */ createAnimatedIcon(MonitorStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 17],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.97, 0.9],
        [0.32, 0, 0, 0, 1.02, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [6.5, 10],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.2, 0, 0, 0, 0.1, 1, 0],
        [0.22, 0, 0, 0, 0.15, 1],
        [0.42],
        [0.74],
        [0.94, 0, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", ""],
    },
    {
      parts: [4],
      origin: [6.5, 10],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.34, 0, 0, 0, 0.1, 1, 0],
        [0.36, 0, 0, 0, 0.15, 1],
        [0.56],
        [0.74],
        [0.94, 0, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", ""],
    },
  ],
  tone: [0],
  add: [
    [
      "path",
      { d: "M6.5 8h6", opacity: "0" },
    ],
    [
      "path",
      { d: "M6.5 12h11", opacity: "0" },
    ],
  ],
});
export { Monitor as MonitorIcon };
