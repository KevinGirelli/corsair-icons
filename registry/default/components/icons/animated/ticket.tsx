"use client";
// Generated from icons/motion/ticket.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Ticket as TicketStatic } from "@/registry/default/components/icons/ticket";

export const Ticket = /* @__PURE__ */ createAnimatedIcon(TicketStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [13, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 1.06],
        [0.29, 0, 0, 0, 1, 0.8],
        [0.44, 0, 0, 0, 1, 1.06],
        [0.58, 0, 0, 0, 1, 0.72],
        [0.77, 0, 0, 0, 1, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0, 1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 0.95],
        [0.29, 0, 0, 0, 0.98, 1.03],
        [0.44, 0, 0, 0, 1, 0.92],
        [0.58, 0, 0, 0, 0.98, 1.04],
        [0.77, 0, 0, 0, 0.97, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      origin: [12, 19],
      run: [
        [0],
        [0.14, 0, -1, -3],
        [0.29, 0, 0.2],
        [0.44, 0, -1.4, 4],
        [0.58, 0, 0.3],
        [0.77, 0, -1.7, -7],
        [0.9, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Ticket as TicketIcon };
