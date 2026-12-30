"use client";
// Generated from icons/motion/ticket-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TicketPlus as TicketPlusStatic } from "@/registry/default/components/icons/ticket-plus";

export const TicketPlus = /* @__PURE__ */ createAnimatedIcon(TicketPlusStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, -7, 0.75],
        [0.24, 0, 0, 0, 1.08],
        [0.37, 0, 0, 7, 0.7],
        [0.49, 0, 0, 0, 1.1],
        [0.65, 0, 0, -9, 0.65],
        [0.82, 0, 0, 0, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.12, -0.6, 0, -1],
        [0.24, 0, -0.7],
        [0.37, 0.6, 0, 1],
        [0.49, 0, -0.9],
        [0.65, 0, 0, -2],
        [0.82, 0, -1.3, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { TicketPlus as TicketPlusIcon };
