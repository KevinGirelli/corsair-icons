"use client";
// Generated from icons/motion/square-kanban.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareKanban as SquareKanbanStatic } from "@/registry/default/components/icons/square-kanban";

export const SquareKanban = /* @__PURE__ */ createAnimatedIcon(SquareKanbanStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [8, 7],
      run: [
        [0],
        [0.14, 0, 0, -9],
        [0.36, 0, 0, 8],
        [0.56, 0, 0, -6],
        [0.72, 0, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 7],
      run: [
        [0],
        [0.06],
        [0.18, 0, 0, -11],
        [0.38, 0, 0, 9],
        [0.56, 0, 0, -7],
        [0.71, 0, 0, 5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [16, 7],
      run: [
        [0],
        [0.08],
        [0.24, 0, 0, -9],
        [0.44, 0, 0, 7],
        [0.64, 0, 0, -5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", "", 0.5],
    },
  ],
});
export { SquareKanban as SquareKanbanIcon };
