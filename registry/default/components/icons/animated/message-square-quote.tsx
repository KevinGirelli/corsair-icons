"use client";
// Generated from icons/motion/message-square-quote.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MessageSquareQuote as MessageSquareQuoteStatic } from "@/registry/default/components/icons/message-square-quote";

export const MessageSquareQuote = /* @__PURE__ */ createAnimatedIcon(MessageSquareQuoteStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [2, 0],
      origin: "center",
      run: [
        [0],
        [0.16, 0, 0.8, -16],
        [0.32],
        [0.48, 0, 0.5, -16],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [2, 22],
      run: [
        [0],
        [0.14],
        [0.34, 0, 0, 3],
        [0.56, 0, 0, -6],
        [0.76, 0, 0, 2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { MessageSquareQuote as MessageSquareQuoteIcon };
