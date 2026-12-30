"use client";
// Generated from icons/motion/euro.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Euro as EuroStatic } from "@/registry/default/components/icons/euro";

export const Euro = /* @__PURE__ */ createAnimatedIcon(EuroStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [6.5, 10],
      run: [
        [0],
        [0.12, -1.1],
        [0.24, 0.3],
        [0.36, -1.2],
        [0.48, 0.3],
        [0.64, 0, 0, 0, 1.12, 1],
        [0.82, 0, 0, 0, 0.95, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [6.5, 14],
      run: [
        [0],
        [0.15, 0.6],
        [0.27, -0.3],
        [0.39, 1],
        [0.51, -0.3],
        [0.67, 0, 0, 0, 1.15, 1],
        [0.84, 0, 0, 0, 0.95, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 20],
      run: [
        [0],
        [0.12, 0, 0, -3],
        [0.24, 0, 0, 1],
        [0.36, 0, 0, -4],
        [0.48, 0, 0, 1],
        [0.64, 0, -0.6, 6],
        [0.82, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Euro as EuroIcon };
