"use client";
// Generated from icons/motion/ticket-slash.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TicketSlash as TicketSlashStatic } from "@/registry/default/components/icons/ticket-slash";

export const TicketSlash = /* @__PURE__ */ createAnimatedIcon(TicketSlashStatic, {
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
        [0.13, 0, 0, 0, 1.15],
        [0.26, 0, 0, -8, 0.75],
        [0.39],
        [0.52, 0, 0, 0, 1.15],
        [0.66, 0, 0, -14, 0.7],
        [0.84, 0, 0, 3, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.26, 0, 0, 2],
        [0.39],
        [0.66, 0, 0, 5, 0.97, 1.08],
        [0.84, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0.5],
        [0.26, 0, -0.6],
        [0.52, 0, 0.8],
        [0.66, 0, -1.1, 3],
        [0.84, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { TicketSlash as TicketSlashIcon };
