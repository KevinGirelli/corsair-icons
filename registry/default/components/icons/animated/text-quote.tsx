"use client";
// Generated from icons/motion/text-quote.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TextQuote as TextQuoteStatic } from "@/registry/default/components/icons/text-quote";

export const TextQuote = /* @__PURE__ */ createAnimatedIcon(TextQuoteStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [3, 5],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.6, 1],
        [0.3, 0, 0, 0, 1.1, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [3],
      origin: [3, 19],
      run: [
        [0],
        [0.12],
        [0.24, 0, 0, 0, 1, 0.6],
        [0.4, 0, 0, 0, 1, 1.1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1],
      origin: [8, 12],
      run: [
        [0],
        [0.22],
        [0.36, 0, 0, 0, 0.72, 1],
        [0.52, 0, 0, 0, 1.08, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [2],
      origin: [8, 19],
      run: [
        [0],
        [0.38],
        [0.52, 0, 0, 0, 0.84, 1],
        [0.68, 0, 0, 0, 1.05, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { TextQuote as TextQuoteIcon };
