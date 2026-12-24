"use client";
// Generated from icons/motion/funnel.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Funnel as FunnelStatic } from "@/registry/default/components/icons/funnel";

export const Funnel = /* @__PURE__ */ createAnimatedIcon(FunnelStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: "center",
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.1],
        [0.26, 0, 1.6],
        [0.38, -0.24, 0.6],
        [0.5, -0.24, 1.6],
        [0.64, -0.24, 1.6, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", ""],
    },
    {
      parts: [5],
      origin: "center",
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.1],
        [0.26, 0, 1.6],
        [0.38, 0.24, 0.6],
        [0.5, 0.24, 1.6],
        [0.64, 0.24, 1.6, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", ""],
    },
    {
      parts: [4],
      origin: "center",
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.1],
        [0.4, 0, 5],
        [0.44, 0, 5.2, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", ""],
    },
    {
      parts: [2],
      origin: [12, 14],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1.04],
        [0.28, 0, 0, 0, 1.05, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 14],
      run: [
        [0],
        [0.4],
        [0.556, 0, 0, 0, 1.06, 1.22],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
    },
  ],
  add: [
    [
      "path",
      { d: "M10 14v6a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7", opacity: "0" },
    ],
    [
      "path",
      { d: "M14 14a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14", opacity: "0" },
    ],
    [
      "path",
      { d: "M9 6.2h.01", opacity: "0" },
    ],
    [
      "path",
      { d: "M12 6.2h.01", opacity: "0" },
    ],
    [
      "path",
      { d: "M15 6.2h.01", opacity: "0" },
    ],
  ],
});
export { Funnel as FunnelIcon };
