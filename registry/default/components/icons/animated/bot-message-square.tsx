"use client";
// Generated from icons/motion/bot-message-square.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BotMessageSquare as BotMessageSquareStatic } from "@/registry/default/components/icons/bot-message-square";

export const BotMessageSquare = /* @__PURE__ */ createAnimatedIcon(BotMessageSquareStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [5, 1],
      origin: "center",
      run: [
        [0],
        [0.14, -1.7],
        [0.3, -1.7],
        [0.46, 1.7],
        [0.62, 1.7],
        [0.76, 0, 0, 0, 1, 0.25],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 6],
      run: [
        [0],
        [0.2, 0, 0, 12],
        [0.52, 0, 0, -12],
        [0.78, 0, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [5, 12],
      run: [
        [0],
        [0.16, 0, 0, 0, 1.5, 1],
        [0.32],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3],
      origin: [19, 12],
      run: [
        [0],
        [0.34],
        [0.5, 0, 0, 0, 1.5, 1],
        [0.66],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { BotMessageSquare as BotMessageSquareIcon };
