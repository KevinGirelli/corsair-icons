"use client";
// Generated from icons/motion/ticket-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TicketCheck as TicketCheckStatic } from "@/registry/default/components/icons/ticket-check";

export const TicketCheck = /* @__PURE__ */ createAnimatedIcon(TicketCheckStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.15, 0, 0, 0, 1, 1.1],
        [0.3, 0, 0, 0, 0.85],
        [0.45, 0, 0, 0, 1, 1.12],
        [0.59, 0, 0, 0, 0.75],
        [0.75, 0, 0, 0, 1.1],
        [0.89, 0, 0, 0, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 19],
      run: [
        [0],
        [0.15, 0, 0, 0, 0.98, 1.05],
        [0.3, 0, 0, 0, 1.02, 0.95],
        [0.45, 0, 0, 0, 0.97, 1.08],
        [0.59, 0, 0, 0, 1.03, 0.93],
        [0.75],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      origin: [12, 19],
      run: [
        [0],
        [0.59],
        [0.75, 0, -1.4, -4],
        [0.89, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { TicketCheck as TicketCheckIcon };
