"use client";
// Generated from icons/motion/kanban.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Kanban as KanbanStatic } from "@/registry/default/components/icons/kanban";

export const Kanban = /* @__PURE__ */ createAnimatedIcon(KanbanStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [5, 3],
      run: [
        [0],
        [0.16, 0, 0, 0, 1, 0.7],
        [0.6, 0, 0, 0, 1, 0.7],
        [0.8, 0, 0, 0, 1, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [1],
      origin: [12, 3],
      run: [
        [0],
        [0.1],
        [0.28, 0, 0, 0, 1, 1.5],
        [0.4, 0, 0, 0, 1, 1.5],
        [0.54, 0, 0, 0, 1, 0.85],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      origin: [19, 3],
      run: [
        [0],
        [0.4],
        [0.54, 0, 0, 0, 1, 1.12],
        [0.66, 0, 0, 0, 1, 1.12],
        [0.82, 0, 0, 0, 1, 0.97],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { Kanban as KanbanIcon };
