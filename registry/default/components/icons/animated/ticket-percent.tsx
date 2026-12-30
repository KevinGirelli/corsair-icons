"use client";
// Generated from icons/motion/ticket-percent.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TicketPercent as TicketPercentStatic } from "@/registry/default/components/icons/ticket-percent";

export const TicketPercent = /* @__PURE__ */ createAnimatedIcon(TicketPercentStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, -9],
        [0.27, 0, 0, 9],
        [0.41, 0, 0, -11],
        [0.55, 0, 0, 11],
        [0.73, 0, 0, 0, 0.8],
        [0.89, 0, 0, 0, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [9, 9],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.7],
        [0.27],
        [0.41, 0, 0, 0, 0.65],
        [0.55],
        [0.73, 0, 0, 0, 1.2],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [15, 15],
      run: [
        [0],
        [0.13],
        [0.27, 0, 0, 0, 0.7],
        [0.41],
        [0.55, 0, 0, 0, 0.65],
        [0.73, 0, 0, 0, 1.2],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.13, -0.7],
        [0.27, 0.7],
        [0.41, -0.9],
        [0.55, 0.9],
        [0.73, 0, -1.2, -3],
        [0.89, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { TicketPercent as TicketPercentIcon };
