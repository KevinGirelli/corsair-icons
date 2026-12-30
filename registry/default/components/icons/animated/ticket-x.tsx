"use client";
// Generated from icons/motion/ticket-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TicketX as TicketXStatic } from "@/registry/default/components/icons/ticket-x";

export const TicketX = /* @__PURE__ */ createAnimatedIcon(TicketXStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, -8, 1.1],
        [0.28, 0, 0, 0, 0.8],
        [0.43, 0, 0, 9, 1.12],
        [0.57, 0, 0, 0, 0.75],
        [0.75, 0, 0, -6, 1.1],
        [0.89, 0, 0, 0, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 5],
      run: [
        [0],
        [0.14, 0, 0, 4],
        [0.28, 0, 0, -2],
        [0.43, 0, 0, -5],
        [0.57, 0, 0, 2],
        [0.75, 0, 0, 6.5],
        [0.89, 0, 0, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { TicketX as TicketXIcon };
