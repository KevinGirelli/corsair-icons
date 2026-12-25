"use client";
// Generated from icons/motion/list-checks.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ListChecks as ListChecksStatic } from "@/registry/default/components/icons/list-checks";

export const ListChecks = /* @__PURE__ */ createAnimatedIcon(ListChecksStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [4],
      run: [
        [0],
        [0.2, 0, -1.4],
        [0.3, 0, -1.4],
        [0.44, 0, 2.7],
        [0.52, 0, 2.7],
        [0.7, 0, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.2, 0, 1.4],
        [0.3, 0, 1.4],
        [0.44, 0, -2.7],
        [0.52, 0, -2.7],
        [0.7, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.42],
        [0.52, 1.9],
        [0.64, -0.8],
        [0.76, 0.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.44],
        [0.54, 1, -1.2],
        [0.68, 0, 0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.44],
        [0.54, 1, 1.2],
        [0.68, 0, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { ListChecks as ListChecksIcon };
