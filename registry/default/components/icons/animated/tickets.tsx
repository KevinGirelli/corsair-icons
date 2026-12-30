"use client";
// Generated from icons/motion/tickets.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Tickets as TicketsStatic } from "@/registry/default/components/icons/tickets";

export const Tickets = /* @__PURE__ */ createAnimatedIcon(TicketsStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [11, 8.1],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 1.1],
        [0.28, 0, 0, 0, 1, 0.95],
        [0.43, 0, 0, 0, 1, 1.1],
        [0.57, 0, 0, 0, 1, 0.94],
        [0.75, 0, 0, 0, 1, 1.1],
        [0.89, 0, 0, 0, 1, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [6, 14.5],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 1.2],
        [0.28, 0, 0, 0, 1, 0.8],
        [0.43, 0, 0, 0, 1, 1.2],
        [0.57, 0, 0, 0, 1, 0.8],
        [0.75, 0, 0, 0, 1, 1.2],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.14, -0.6, 0, -1],
        [0.28],
        [0.43, -0.8, 0, -2],
        [0.57, 0.3],
        [0.75, 0, -1.2, 3],
        [0.89, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Tickets as TicketsIcon };
