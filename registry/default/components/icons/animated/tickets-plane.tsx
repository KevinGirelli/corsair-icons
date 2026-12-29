"use client";
// Generated from icons/motion/tickets-plane.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TicketsPlane as TicketsPlaneStatic } from "@/registry/default/components/icons/tickets-plane";

export const TicketsPlane = /* @__PURE__ */ createAnimatedIcon(TicketsPlaneStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [14, 16],
      run: [
        [0],
        [0.11, 0.7, 0, -3],
        [0.21, -0.3, 0, 3],
        [0.33, 0.7, 0, -4],
        [0.45, -0.6, 0, 3],
        [0.66, 0.5, -0.1, -6],
        [0.83, -0.2, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [2],
      origin: [12, 8],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.05],
        [0.25, 0, 0, 0, 0.98],
        [0.36, 0, 0, 0, 1.05],
        [0.48, 0, 0, 0, 0.96],
        [0.69, 0, 0, 0, 1.08],
        [0.85, 0, 0, 0, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.2, 0, 0, 1],
        [0.33, 0, 0, -1.5],
        [0.5, 0, 0.3, 1.5],
        [0.67, 0, -1.2, -2.5],
        [0.84, 0, 0.2, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { TicketsPlane as TicketsPlaneIcon };
