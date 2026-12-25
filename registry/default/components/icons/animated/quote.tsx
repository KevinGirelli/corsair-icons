"use client";
// Generated from icons/motion/quote.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Quote as QuoteStatic } from "@/registry/default/components/icons/quote";

export const Quote = /* @__PURE__ */ createAnimatedIcon(QuoteStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [17, 21],
      run: [
        [0],
        [0.16, -0.8, 0, -7],
        [0.26, -0.8, 0, -4],
        [0.36, -0.8, 0, -7],
        [0.46, -0.8, 0, -4],
        [0.62, 1, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [1],
      origin: [6, 21],
      run: [
        [0],
        [0.16, -1, 0, -6],
        [0.46, -1, 0, -6],
        [0.6, -0.6, -1.9, 0, 0.95, 1.08],
        [0.74, 0, 0, 0, 1.05, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
  ],
});
export { Quote as QuoteIcon };
