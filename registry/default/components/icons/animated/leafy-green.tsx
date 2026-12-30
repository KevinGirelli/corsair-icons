"use client";
// Generated from icons/motion/leafy-green.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LeafyGreen as LeafyGreenStatic } from "@/registry/default/components/icons/leafy-green";

export const LeafyGreen = /* @__PURE__ */ createAnimatedIcon(LeafyGreenStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [2, 22],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.02],
        [0.24, 0, 0, 0, 0.97],
        [0.36, 0, 0, 0, 1.01],
        [0.48, 0, 0, 0, 0.95],
        [0.61, 0, 0, 0, 0.9],
        [0.77, 0, 0, 0, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [2, 22],
      run: [
        [0],
        [0.24, 0, 0, 0, 0.96],
        [0.36],
        [0.48, 0, 0, 0, 0.93],
        [0.61, 0, 0, 0, 0.86],
        [0.77, 0, 0, 0, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [2, 22],
      run: [
        [0],
        [0.12, 0, 0, -1.5],
        [0.24, 0, 0, 1.5],
        [0.36, 0, 0, -1],
        [0.48, 0, 0, 3],
        [0.61, 0, 0, 6],
        [0.77, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { LeafyGreen as LeafyGreenIcon };
