"use client";
// Generated from icons/motion/ticket-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TicketMinus as TicketMinusStatic } from "@/registry/default/components/icons/ticket-minus";

export const TicketMinus = /* @__PURE__ */ createAnimatedIcon(TicketMinusStatic, {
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
        [0.15, -1, 0, 0, 0.6, 1],
        [0.31, 1, 0, 0, 0.6, 1],
        [0.47, -1.2, 0, 0, 0.5, 1],
        [0.62, 1.2, 0, 0, 0.5, 1],
        [0.8, 0, 0, 0, 1.12, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.47],
        [0.62],
        [0.8, 0, 0, 0, 1.03, 0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.15, 0, 0, -3],
        [0.31, 0, 0, 3],
        [0.47, 0, 0, -4],
        [0.62, 0, 0, 5],
        [0.8, 0, -1],
        [0.91, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { TicketMinus as TicketMinusIcon };
