"use client";
// Generated from icons/motion/columns-3-cog.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Columns3Cog as Columns3CogStatic } from "@/registry/default/components/icons/columns-3-cog";

export const Columns3Cog = /* @__PURE__ */ createAnimatedIcon(Columns3CogStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1, 3, 4, 5, 6, 7, 8, 9],
      origin: [18, 18],
      run: [
        [0, 0, 0, -90],
        [0.22, 0, 0, -45],
        [0.44, 0, 0, -45],
        [0.66, 0, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [10],
      run: [
        [0],
        [0.1],
        [0.3, -2.6],
        [0.5, -2.6],
        [0.72, 0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.1],
        [0.3, 2.6],
        [0.5, 2.6],
        [0.72, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { Columns3Cog as Columns3CogIcon };
