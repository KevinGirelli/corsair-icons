"use client";
// Generated from icons/motion/spell-check-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SpellCheck2 as SpellCheck2Static } from "@/registry/default/components/icons/spell-check-2";

export const SpellCheck2 = /* @__PURE__ */ createAnimatedIcon(SpellCheck2Static, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.2, 1.8],
        [0.44, -2],
        [0.68, 1.4],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
    {
      parts: [0, 1],
      origin: [12, 16],
      run: [
        [0],
        [0.2, 0.6, -1.5, 7],
        [0.32, 0, -0.6],
        [0.44, -0.8, -1.5, -8],
        [0.56, 0, -0.6],
        [0.68, 0.5, -1.1, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
  ],
});
export { SpellCheck2 as SpellCheck2Icon };
