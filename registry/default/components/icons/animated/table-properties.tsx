"use client";
// Generated from icons/motion/table-properties.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TableProperties as TablePropertiesStatic } from "@/registry/default/components/icons/table-properties";

export const TableProperties = /* @__PURE__ */ createAnimatedIcon(TablePropertiesStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.2, -3.4],
        [0.58, -3.4],
        [0.78, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.18],
        [0.36, 0, -2.2],
        [0.52, 0, -2.2],
        [0.7, 0, 0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.18],
        [0.36, 0, 2.2],
        [0.52, 0, 2.2],
        [0.7, 0, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { TableProperties as TablePropertiesIcon };
