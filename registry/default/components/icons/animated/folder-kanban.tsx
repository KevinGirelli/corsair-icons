"use client";
// Generated from icons/motion/folder-kanban.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FolderKanban as FolderKanbanStatic } from "@/registry/default/components/icons/folder-kanban";

export const FolderKanban = /* @__PURE__ */ createAnimatedIcon(FolderKanbanStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.18, 1.4],
        [0.36, 1.4],
        [0.6, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.03],
        [0.22, 1.7],
        [0.42, 1.7],
        [0.64, -0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.05],
        [0.3, 2.2],
        [0.48, 2.2],
        [0.68, -0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.24],
        [0.4, 1.4],
        [0.66, -0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { FolderKanban as FolderKanbanIcon };
