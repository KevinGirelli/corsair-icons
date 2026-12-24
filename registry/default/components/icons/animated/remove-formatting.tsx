"use client";
// Generated from icons/motion/remove-formatting.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { RemoveFormatting as RemoveFormattingStatic } from "@/registry/default/components/icons/remove-formatting";

export const RemoveFormatting = /* @__PURE__ */ createAnimatedIcon(RemoveFormattingStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [15, 15],
      run: [
        [0],
        [0.08, 0, 0, 0, 1, 1, 0],
        [0.14, 0, 0, 0, 0.15, 0.15, 0],
        [0.16, 0, 0, 0, 0.2],
        [0.3, 0, 0, 0, 1.14],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [4],
      origin: [20, 15],
      run: [
        [0],
        [0.08, 0, 0, 0, 1, 1, 0],
        [0.32, 0, 0, 0, 0.15, 0.15, 0],
        [0.34, 0, 0, 0, 0.2],
        [0.5, 0, 0, 0, 1.14],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 1, 2],
      origin: [10.5, 20],
      run: [
        [0],
        [0.3, 0, 0, 0, 0.96, 0.96, 0.8],
        [0.54, 0, 0, 0, 0.92, 0.92, 0.3],
        [0.68, 0, 0, 0, 0.92, 0.92, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { RemoveFormatting as RemoveFormattingIcon };
