"use client";
// Generated from icons/motion/antenna.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Antenna as AntennaStatic } from "@/registry/default/components/icons/antenna";

export const Antenna = /* @__PURE__ */ createAnimatedIcon(AntennaStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: "center",
      run: [
        [0],
        [0.192, 0, 0, -14],
        [0.3968, 0, 0, 9],
        [0.64],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: "center",
      run: [
        [0],
        [0.12],
        [0.312, 0, 0, -14],
        [0.5168, 0, 0, 9],
        [0.76],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: "center",
      run: [
        [0],
        [0.24],
        [0.432, 0, 0, -14],
        [0.6368, 0, 0, 9],
        [0.88],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: "center",
      run: [
        [0],
        [0.36],
        [0.552, 0, 0, -14],
        [0.7568, 0, 0, 9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [5],
      origin: [12, 22],
      run: [
        [0],
        [0.56],
        [0.72, 0, 0, 0, 1, 0.55],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Antenna as AntennaIcon };
