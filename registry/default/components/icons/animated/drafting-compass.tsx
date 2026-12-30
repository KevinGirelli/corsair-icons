"use client";
// Generated from icons/motion/drafting-compass.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { DraftingCompass as DraftingCompassStatic } from "@/registry/default/components/icons/drafting-compass";

export const DraftingCompass = /* @__PURE__ */ createAnimatedIcon(DraftingCompassStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: [12, 5],
      run: [
        [0],
        [0.12, 0, 0, -4],
        [0.24, 0, 0, 1],
        [0.37, 0, 0, -6],
        [0.49, 0, 0, 2],
        [0.65, 0, 0, 2],
        [0.83, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3],
      origin: [12, 5],
      run: [
        [0],
        [0.12, 0, 0, 1],
        [0.24, 0, 0, -3],
        [0.37, 0, 0, 2],
        [0.49, 0, 0, -7],
        [0.65, 0, 0, 2],
        [0.83, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 5],
      run: [
        [0],
        [0.12, 0, 0, 3],
        [0.24, 0, 0, -3],
        [0.37, 0, 0, 5],
        [0.49, 0, 0, -6],
        [0.65, 0, 0, 9],
        [0.83, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [3, 21],
      run: [
        [0],
        [0.49],
        [0.65, 0, -1, 2.5],
        [0.83, 0, 0, -0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { DraftingCompass as DraftingCompassIcon };
