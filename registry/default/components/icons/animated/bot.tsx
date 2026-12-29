"use client";
// Generated from icons/motion/bot.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Bot as BotStatic } from "@/registry/default/components/icons/bot";

export const Bot = /* @__PURE__ */ createAnimatedIcon(BotStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3],
      origin: [12, 20],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.05],
        [0.25, 0, 0, 0, 1.05],
        [0.38, 0, 0, 0, 1.1],
        [0.51, 0, 0, 0, 1.1],
        [0.65, 0, 0, 0, 0.97, 0.95],
        [0.8, 0, 0, 0, 1.01],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0],
      origin: [12, 8],
      run: [
        [0],
        [0.13, 0, -0.639, -6],
        [0.25, 0, -0.6],
        [0.38, 0, -1.298, -10],
        [0.51, 0, -1.2],
        [0.65, 0, 0.34, 24],
        [0.8, 0, -0.272, -14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [4, 5],
      origin: [12, 14],
      run: [
        [0],
        [0.13, 0, -0.3, 0, 1.05],
        [0.25, 0, -0.3, 0, 1.05, 0.8],
        [0.38, 0, -0.6, 0, 1.1],
        [0.51, 0, -0.6, 0, 1.1, 0.8],
        [0.65, 0, 0.3, 0, 0.97, 1.15],
        [0.8, 0, -0.06, 0, 1.01, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { Bot as BotIcon };
